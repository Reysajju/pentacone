import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { useScrollReveal } from '../hooks/useScrollReveal'

const partnerNames = [
  'VERCEL', 'SUPABASE', 'GITHUB', 'NEXT.JS', 'ANTHROPIC',
  'STRIPE', 'META', 'GOOGLE', 'AWS', 'CLOUDFLARE',
  'KDP', 'INGRAMSPARK', 'BOOKBUB', 'GOODREADS', 'DRAFT2DIGITAL',
]

/* ─── Shaders ─── */
const tunnelVertexShader = `
  uniform float uScrollSpeed;
  uniform float uCurveStrength;
  uniform float uCurveFrequency;
  varying vec2 vUv;
  #define PI 3.141592653

  void main() {
    vec3 pos = position;
    vec3 worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    pos.x += uCurveStrength * cos(worldPosition.y * uCurveFrequency);
    vUv = uv;
    vUv.y += uScrollSpeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const tunnelFragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uPlaneSizes;
  uniform vec2 uImageSizes;
  varying vec2 vUv;

  void main() {
    vec2 ratio = vec2(
      min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
      min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
    );
    vec2 uv;
    uv.x = vUv.x * ratio.x + (1.0 - ratio.x) * 0.5;
    uv.y = vUv.y * ratio.y + (1.0 - ratio.y) * 0.5;
    gl_FragColor = texture2D(uTexture, uv);
  }
`

/* ─── Image Tunnel Component ─── */
function ImageTunnel({ position, imageSize, gap }: {
  position: [number, number, number]
  imageSize: [number, number]
  gap: number
}) {
  const imageRefs = useRef<(THREE.Mesh | null)[]>([])
  const groupRef = useRef<THREE.Group>(null)
  const autoScroll = useRef(0)
  const speed = useRef(0.002)
  const totalHeight = useMemo(() => 6 * (imageSize[1] + gap), [imageSize, gap])

  const texture = useLoader(THREE.TextureLoader, '/images/partner-grid.jpg')

  const IMAGE_LIST = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({ id: i, column: i % 3, row: Math.floor(i / 3) }))
  , [])

  const planeGeometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 16, 16), [])

  useEffect(() => {
    if (!groupRef.current) return
    IMAGE_LIST.forEach((img, i) => {
      const material = new THREE.ShaderMaterial({
        vertexShader: tunnelVertexShader,
        fragmentShader: tunnelFragmentShader,
        uniforms: {
          uTexture: { value: texture },
          uScrollSpeed: { value: 0 },
          uPlaneSizes: { value: new THREE.Vector2(imageSize[0], imageSize[1]) },
          uImageSizes: { value: new THREE.Vector2(texture.image?.width || 2048, texture.image?.height || 4096) },
          uCurveStrength: { value: 0.3 },
          uCurveFrequency: { value: 0.4 },
        },
        side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(planeGeometry, material)
      const col = img.column
      const row = img.row
      mesh.position.x = (col - 1) * (imageSize[0] + gap)
      mesh.position.y = -(row * (imageSize[1] + gap))
      mesh.scale.set(imageSize[0], imageSize[1], 1)
      imageRefs.current[i] = mesh
      groupRef.current!.add(mesh)
    })

    return () => {
      IMAGE_LIST.forEach((_, i) => {
        const mesh = imageRefs.current[i]
        if (mesh) {
          (mesh.material as THREE.ShaderMaterial).dispose()
        }
      })
    }
  }, [IMAGE_LIST, texture, imageSize, gap, planeGeometry])

  useFrame(() => {
    autoScroll.current += speed.current
    imageRefs.current.forEach((image) => {
      if (!image) return
      const material = image.material as THREE.ShaderMaterial
      material.uniforms.uScrollSpeed.value = speed.current * 0.5
      const yPos = image.position.y + autoScroll.current
      image.position.y = ((yPos + totalHeight / 2) % totalHeight + totalHeight) % totalHeight - totalHeight / 2
    })
  })

  return <group ref={groupRef} position={position} />
}

function TunnelScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <ImageTunnel
        position={[0, 0, 0]}
        imageSize={[1.8, 1.2]}
        gap={0.3}
      />
    </>
  )
}

/* ─── Marquee ─── */
function Marquee({ items, direction = 1 }: { items: string[]; direction?: number }) {
  const duplicated = [...items, ...items, ...items]
  return (
    <div className="overflow-hidden whitespace-nowrap py-4">
      <div
        className="inline-flex gap-12 animate-marquee"
        style={{
          animationDirection: direction === 1 ? 'normal' : 'reverse',
          animationDuration: '30s',
        }}
      >
        {duplicated.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="font-mono-label text-[14px] tracking-[0.1em] text-cyan inline-block"
            style={{ opacity: 0.4 }}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── Section ─── */
export default function Partners() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="partners"
      className="relative py-[120px]"
      style={{ background: 'linear-gradient(180deg, #080810 0%, #0a0a1a 100%)' }}
    >
      <div className="px-[clamp(20px,5vw,80px)] max-w-[1400px] mx-auto mb-12">
        <div className="section-label mb-4">TRUSTED BY</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-6">
          OUR PARTNERS & COLLABORATORS
        </h2>
        <p className="text-[18px] leading-[1.6] max-w-[600px]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
          We partner with industry leaders across technology, publishing, marketing, and payments to deliver world-class solutions.
        </p>
      </div>

      {/* 3D Tunnel */}
      <div
        ref={canvasContainerRef}
        className="w-full"
        style={{ height: '50vh', minHeight: '350px' }}
      >
        {isVisible && (
          <Canvas
            camera={{ position: [0, 0, 5], fov: 60 }}
            style={{ width: '100%', height: '100%' }}
            gl={{ antialias: true, alpha: true }}
          >
            <TunnelScene />
          </Canvas>
        )}
      </div>

      {/* Marquee rows */}
      <div className="mt-8">
        <Marquee items={partnerNames.slice(0, 8)} direction={1} />
        <Marquee items={partnerNames.slice(7)} direction={-1} />
      </div>
    </section>
  )
}
