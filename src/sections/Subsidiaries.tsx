import { useRef, useMemo, useState, createContext, useContext, useEffect, useCallback } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Environment } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ─── Subsidiary Data ─── */
const subsidiaries = [
  { name: 'Pentacone Publishing', tag: 'PUBLISHING', desc: 'Book publishing, editorial, and global distribution services.' },
  { name: 'Pentacone Marketing', tag: 'MARKETING', desc: 'Digital marketing, brand strategy, and growth acceleration.' },
  { name: 'Pentacone Logistics', tag: 'LOGISTICS', desc: 'Supply chain, last-mile delivery, and operations.' },
  { name: 'Softile', tag: 'TECHNOLOGY', desc: 'Software development, SaaS products, and web solutions.' },
  { name: 'Pentacone Media', tag: 'MEDIA', desc: 'Content creation, video production, and digital media.' },
  { name: 'Pentacone Ventures', tag: 'INVESTMENT', desc: 'Venture building, strategic investments, and partnerships.' },
]

/* ─── Carousel Context ─── */
const CarouselContext = createContext<{ radius: number; cardWidth: number }>({ radius: 6, cardWidth: 3.4 })

/* ─── Card Component ─── */
function Card({ index, children }: { index: number; children: React.ReactNode }) {
  const { radius, cardWidth } = useContext(CarouselContext)
  const angle = useMemo(() => (index * 2 * Math.PI) / 6, [index])
  const rotationY = useMemo(() => Math.PI / 2 - angle, [angle])
  const position = useMemo(() => [Math.cos(angle) * radius, 0, Math.sin(angle) * radius] as [number, number, number], [angle, radius])
  const ref = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y = rotationY
    if (hovered) {
      ref.current.rotation.y += Math.sin(Date.now() * 0.002) * 0.05
    }
  })

  return (
    <group
      position={position}
      rotation-y={rotationY}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      ref={ref}
    >
      <mesh>
        <boxGeometry args={[cardWidth, 4.6, 0.2]} />
        <meshStandardMaterial
          color={hovered ? '#0a0a1a' : '#080810'}
          transparent
          opacity={0.95}
        />
      </mesh>
      {/* Border glow */}
      <mesh scale={[cardWidth + 0.05, 4.65, 0.25]}>
        <boxGeometry />
        <meshBasicMaterial
          color={hovered ? '#00F5FF' : 'rgba(0,245,255,0.15)'}
          transparent
          opacity={hovered ? 0.6 : 0.3}
          wireframe
        />
      </mesh>
      {children}
    </group>
  )
}

/* ─── Carousel Component ─── */
function Carousel({ children, radius = 6 }: { children: React.ReactNode; radius?: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const lastX = useRef(0)

  const contextValue = useMemo(() => ({ radius, cardWidth: 3.4 }), [radius])

  useFrame((_, delta) => {
    if (!isDragging && groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.05
    }
  })

  const onPointerDown = useCallback((e: any) => {
    setIsDragging(true)
    setAutoRotate(false)
    lastX.current = e.pointer.x
  }, [])

  const onPointerMove = useCallback((e: any) => {
    if (!isDragging) return
    const delta = e.pointer.x - lastX.current
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.5
    lastX.current = e.pointer.x
  }, [isDragging])

  const onPointerUp = useCallback(() => {
    setIsDragging(false)
    setTimeout(() => setAutoRotate(true), 5000)
  }, [])

  return (
    <CarouselContext.Provider value={contextValue}>
      <group
        ref={groupRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {children}
      </group>
    </CarouselContext.Provider>
  )
}

/* ─── Scene ─── */
function SubsidiariesScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} />
      <Environment preset="city" environmentIntensity={0.2} />

      {/* Dark background sphere */}
      <mesh>
        <sphereGeometry args={[50, 32, 32]} />
        <meshBasicMaterial color="#080810" side={THREE.BackSide} />
      </mesh>

      <Carousel>
        {subsidiaries.map((sub, i) => (
          <Card key={sub.name} index={i}>
            <Text
              position={[0, 1.2, 0.15]}
              fontSize={0.35}
              color="#F0F0F0"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/sora/v12/xMQOuFFYT72X5SKPV8L8QLs.woff2"
              maxWidth={3}
            >
              {sub.name}
            </Text>
            <Text
              position={[0, 0.5, 0.15]}
              fontSize={0.18}
              color="#00F5FF"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/spacemono/v13/i7dPIFZifjKcF5UAWdDRYEF8RQ.woff2"
              letterSpacing={0.1}
            >
              {sub.tag}
            </Text>
            <Text
              position={[0, -0.3, 0.15]}
              fontSize={0.15}
              color="rgba(240,240,240,0.6)"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/sora/v12/xMQOuFFYT72X5SKPV8L8QLs.woff2"
              maxWidth={2.8}
            >
              {sub.desc}
            </Text>
            <Text
              position={[0, -1.5, 0.15]}
              fontSize={0.16}
              color="#00F5FF"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/sora/v12/xMQOuFFYT72X5SKPV8L8QLs.woff2"
            >
              Visit →
            </Text>
          </Card>
        ))}
      </Carousel>

      {/* Reflective floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#050510"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </>
  )
}

/* ─── Section ─── */
export default function Subsidiaries() {
  const sectionRef = useRef<HTMLElement>(null)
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
      { threshold: 0.1 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="subsidiaries"
      className="relative py-[120px]"
      style={{ background: 'linear-gradient(180deg, #080810 0%, #0a0a18 50%, #080810 100%)' }}
    >
      <div className="px-[clamp(20px,5vw,80px)] max-w-[1400px] mx-auto mb-12">
        <div className="section-label mb-4">THE PENTACONE PORTFOLIO</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-6">
          OUR COMPANIES
        </h2>
        <p className="text-[18px] leading-[1.6] max-w-[600px]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
          Each subsidiary operates with focused expertise while leveraging shared infrastructure and cross-industry intelligence.
        </p>
      </div>

      {/* 3D Carousel */}
      <div
        ref={canvasContainerRef}
        className="w-full"
        style={{ height: '70vh', minHeight: '500px' }}
      >
        {isVisible && (
          <Canvas
            camera={{ position: [0, 4, 12], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
            gl={{ antialias: true, alpha: false }}
          >
            <color attach="background" args={['#080810']} />
            <SubsidiariesScene />
          </Canvas>
        )}
      </div>

      {/* Fallback cards for mobile */}
      <div className="lg:hidden px-[clamp(20px,5vw,80px)] max-w-[1400px] mx-auto mt-8 grid md:grid-cols-2 gap-6">
        {subsidiaries.map((sub) => (
          <div
            key={sub.name}
            className="glass-panel glass-panel-hover p-8 rounded-xl transition-all duration-300"
          >
            <div className="font-mono-label text-[11px] text-cyan mb-3 tracking-[0.1em]">{sub.tag}</div>
            <h3 className="text-[22px] font-semibold text-[#F0F0F0] mb-3">{sub.name}</h3>
            <p className="text-[16px] mb-4" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>{sub.desc}</p>
            <span className="text-cyan text-[14px] font-medium flex items-center gap-1">
              Visit <ArrowRight size={14} />
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
