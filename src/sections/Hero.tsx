import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { Play } from 'lucide-react'

/* ─── Line Animation ─── */
const lineVertexShader = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uAmplitude;
  uniform float uNoiseAmount;
  uniform vec2 uMouse;
  uniform float uScrollSpeed;
  varying vec2 vUv;
  #define PI 3.141592653

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float scaledTime = uTime * uSpeed;
    vec3 noisePos = vec3(pos.x * 0.05, pos.y * 0.05 - scaledTime * 0.2, scaledTime * 0.1);
    float noiseVal = snoise(noisePos) * uNoiseAmount;
    float scrollOffset = uScrollSpeed * 2.0;
    float y = pos.y + noiseVal + scrollOffset;
    y = mod(y + 15.0, 30.0) - 15.0;
    float dist = distance(uMouse, vec2(pos.x, pos.y));
    float mouseInfluence = smoothstep(5.0, 0.0, dist) * 0.3;
    float finalY = y + sin(scaledTime + pos.x) * uAmplitude - mouseInfluence;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos.x, finalY, pos.z, 1.0);
  }
`

const lineFragmentShader = `
  uniform vec3 uColor;
  uniform float uLineWidth;
  uniform float uHeight;
  varying vec2 vUv;

  float circle(in vec2 _st, in float _radius) {
    vec2 dist = _st - vec2(0.5);
    return 1.0 - smoothstep(_radius-(_radius*0.01), _radius+(_radius*0.01), dot(dist,dist)*4.0);
  }

  void main() {
    float aspect = uHeight / uLineWidth;
    vec2 st = vUv * vec2(20.0 * aspect, 20.0);
    vec2 gridUv = fract(st) - 0.5;
    float circleShape = circle(gridUv, 0.15);
    float alpha = circleShape * 0.8 + 0.2;
    gl_FragColor = vec4(uColor, alpha * 0.6);
  }
`

class LineAnimation {
  container: HTMLElement
  config: { lines: number; lineWidth: number; lineHeight: number; noiseAmount: number; speed: number; amplitude: number }
  time: number
  mouse: { x: number; y: number; targetX: number; targetY: number }
  scroll: { y: number; targetY: number }
  width: number
  height: number
  dpr: number
  lines: { mesh: THREE.Mesh; material: THREE.ShaderMaterial; originalX: number; speed: number }[]
  isDisposed: boolean
  scene!: THREE.Scene
  camera!: THREE.PerspectiveCamera
  renderer!: THREE.WebGLRenderer
  private boundOnResize: () => void
  private boundOnMouseMove: (e: MouseEvent) => void
  private boundOnScroll: () => void
  private rafId: number | null = null

  constructor(container: HTMLElement) {
    this.container = container
    this.config = { lines: 120, lineWidth: 0.5, lineHeight: 15, noiseAmount: 2.5, speed: 1.2, amplitude: 0.5 }
    this.time = 0
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }
    this.scroll = { y: 0, targetY: 0 }
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.dpr = Math.min(window.devicePixelRatio, 2)
    this.lines = []
    this.isDisposed = false
    this.boundOnResize = this.onResize.bind(this)
    this.boundOnMouseMove = this.onMouseMove.bind(this)
    this.boundOnScroll = this.onScroll.bind(this)
    this.init()
  }

  init() {
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(75, this.width / this.height, 0.1, 1000)
    this.camera.position.z = 10
    this.camera.lookAt(0, 0, 0)
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(this.width, this.height)
    this.renderer.setPixelRatio(this.dpr)
    this.container.appendChild(this.renderer.domElement)
    this.renderer.domElement.style.position = 'absolute'
    this.renderer.domElement.style.top = '0'
    this.renderer.domElement.style.left = '0'
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.renderer.domElement.style.zIndex = '0'
    this.createLines()
    this.addEvents()
    this.animate()
  }

  createLines() {
    for (let i = 0; i < this.config.lines; i++) {
      const x = (i / this.config.lines - 0.5) * 30
      const geometry = new THREE.PlaneGeometry(this.config.lineWidth, this.config.lineHeight, 1, 64)
      const material = new THREE.ShaderMaterial({
        vertexShader: lineVertexShader,
        fragmentShader: lineFragmentShader,
        side: THREE.DoubleSide,
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: this.config.speed },
          uAmplitude: { value: this.config.amplitude },
          uNoiseAmount: { value: this.config.noiseAmount },
          uColor: { value: new THREE.Color('#00F5FF') },
          uLineWidth: { value: this.config.lineWidth },
          uHeight: { value: this.config.lineHeight },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uScrollSpeed: { value: 0 },
        },
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.x = x
      this.lines.push({ mesh, material, originalX: x, speed: 0.8 + Math.random() * 0.4 })
      this.scene.add(mesh)
    }
  }

  animate() {
    if (this.isDisposed) return
    this.rafId = requestAnimationFrame(() => this.animate())
    this.updateLines()
    this.renderer.render(this.scene, this.camera)
  }

  updateLines() {
    if (
      Math.abs(this.scroll.targetY - this.scroll.y) > 0.01 ||
      Math.abs(this.mouse.targetX - this.mouse.x) > 0.01 ||
      Math.abs(this.mouse.targetY - this.mouse.y) > 0.01
    ) {
      this.time += 0.005
    }
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05
    this.scroll.y += (this.scroll.targetY - this.scroll.y) * 0.05

    const mouseWorld = new THREE.Vector3(this.mouse.x, this.mouse.y, 0).unproject(this.camera)

    for (const line of this.lines) {
      line.material.uniforms.uTime.value = this.time * line.speed
      line.material.uniforms.uScrollSpeed.value = (this.scroll.targetY - this.scroll.y) * 0.001
      line.material.uniforms.uMouse.value.set(mouseWorld.x, mouseWorld.y)
    }
  }

  addEvents() {
    window.addEventListener('resize', this.boundOnResize)
    window.addEventListener('mousemove', this.boundOnMouseMove)
    window.addEventListener('scroll', this.boundOnScroll, { passive: true })
  }

  onResize = () => {
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.dpr = Math.min(window.devicePixelRatio, 2)
    this.camera.aspect = this.width / this.height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.width, this.height)
    this.renderer.setPixelRatio(this.dpr)
  }

  onMouseMove = (e: MouseEvent) => {
    this.mouse.targetX = (e.clientX / this.width) * 2 - 1
    this.mouse.targetY = -(e.clientY / this.height) * 2 + 1
  }

  onScroll = () => {
    this.scroll.targetY = window.scrollY
  }

  dispose() {
    this.isDisposed = true
    if (this.rafId) cancelAnimationFrame(this.rafId)
    window.removeEventListener('resize', this.boundOnResize)
    window.removeEventListener('mousemove', this.boundOnMouseMove)
    window.removeEventListener('scroll', this.boundOnScroll)
    for (const line of this.lines) {
      line.mesh.geometry.dispose()
      line.material.dispose()
    }
    this.renderer.dispose()
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}

/* ─── Dot Grid ─── */
const dotVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const dotFragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseRadius;
  uniform float uPointSize;
  uniform float uPointAlpha;
  uniform vec3 uColor;
  uniform vec3 uColor2;
  uniform mat4 uProjectionMatrixInverse;
  varying vec2 vUv;
  varying vec3 vPosition;

  float circle(in vec2 _st, in float _radius) {
    vec2 dist = _st - vec2(0.5);
    return 1.0 - smoothstep(_radius-(_radius*0.01), _radius+(_radius*0.01), dot(dist,dist)*4.0);
  }

  void main() {
    vec2 st = vUv * 50.0;
    vec2 gridUv = fract(st) - 0.5;
    float circleShape = circle(gridUv, uPointSize);
    vec2 mouseClip = uMouse * 2.0 - 1.0;
    vec4 mouseRay = uProjectionMatrixInverse * vec4(mouseClip, 0.0, 1.0);
    vec2 mousePos = mouseRay.xy / mouseRay.z;
    float dist = distance(vPosition.xy, mousePos);
    float mouseInfluence = smoothstep(uMouseRadius, 0.0, dist);
    float finalAlpha = (circleShape * uPointAlpha) + (mouseInfluence * 0.5);
    float colorMix = smoothstep(0.0, uMouseRadius, dist);
    vec3 finalColor = mix(uColor, uColor2, colorMix);
    gl_FragColor = vec4(finalColor, finalAlpha * 0.85);
  }
`

class DotGrid {
  container: HTMLElement
  config: { pointSize: number; pointAlpha: number; pointsCount: number }
  time: number
  mouse: THREE.Vector2
  width: number
  height: number
  dpr: number
  isDisposed: boolean
  scene!: THREE.Scene
  camera!: THREE.PerspectiveCamera
  renderer!: THREE.WebGLRenderer
  dots!: THREE.Mesh
  private boundOnResize: () => void
  private boundOnMouseMove: (e: MouseEvent) => void
  private rafId: number | null = null

  constructor(container: HTMLElement) {
    this.container = container
    this.config = { pointSize: 0.07, pointAlpha: 0.8, pointsCount: 70 }
    this.time = 0
    this.mouse = new THREE.Vector2(-1000, 0)
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.dpr = Math.min(window.devicePixelRatio, 2)
    this.isDisposed = false
    this.boundOnResize = this.onResize.bind(this)
    this.boundOnMouseMove = this.onMouseMove.bind(this)
    this.init()
  }

  init() {
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(75, this.width / this.height, 0.1, 1000)
    this.camera.position.z = 10
    this.camera.lookAt(0, 0, 0)
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(this.width, this.height)
    this.renderer.setPixelRatio(this.dpr)
    this.container.appendChild(this.renderer.domElement)
    this.renderer.domElement.style.position = 'absolute'
    this.renderer.domElement.style.top = '0'
    this.renderer.domElement.style.left = '0'
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.renderer.domElement.style.zIndex = '1'
    this.renderer.domElement.style.pointerEvents = 'none'
    ;(this.camera as any).projectionMatrixInverse = new THREE.Matrix4()
    ;(this.camera as any).projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()
    this.createDots()
    this.addEvents()
    this.animate()
  }

  createDots() {
    const planeGeometry = new THREE.PlaneGeometry(30, 30, this.config.pointsCount, this.config.pointsCount)
    const material = new THREE.ShaderMaterial({
      vertexShader: dotVertexShader,
      fragmentShader: dotFragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(-1000, 0) },
        uMouseRadius: { value: 4.0 },
        uPointSize: { value: this.config.pointSize },
        uPointAlpha: { value: this.config.pointAlpha },
        uColor: { value: new THREE.Color('#00F5FF') },
        uColor2: { value: new THREE.Color('#7B5EA7') },
        uProjectionMatrixInverse: { value: (this.camera as any).projectionMatrixInverse },
      },
    })
    this.dots = new THREE.Mesh(planeGeometry, material)
    this.scene.add(this.dots)
  }

  animate() {
    if (this.isDisposed) return
    this.rafId = requestAnimationFrame(() => this.animate())
    this.updateDots()
    this.renderer.render(this.scene, this.camera)
  }

  updateDots() {
    const material = this.dots.material as THREE.ShaderMaterial
    this.time += 0.01
    material.uniforms.uTime.value = this.time
    material.uniforms.uMouse.value.copy(this.mouse)
  }

  addEvents() {
    window.addEventListener('resize', this.boundOnResize)
    window.addEventListener('mousemove', this.boundOnMouseMove)
  }

  onResize = () => {
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.dpr = Math.min(window.devicePixelRatio, 2)
    this.camera.aspect = this.width / this.height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.width, this.height)
    this.renderer.setPixelRatio(this.dpr)
    ;(this.camera as any).projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()
    const material = this.dots.material as THREE.ShaderMaterial
    material.uniforms.uProjectionMatrixInverse.value = (this.camera as any).projectionMatrixInverse
  }

  onMouseMove = (e: MouseEvent) => {
    this.mouse.x = e.clientX / this.width
    this.mouse.y = 1.0 - e.clientY / this.height
    const material = this.dots.material as THREE.ShaderMaterial
    material.uniforms.uMouse.value.copy(this.mouse)
  }

  dispose() {
    this.isDisposed = true
    if (this.rafId) cancelAnimationFrame(this.rafId)
    window.removeEventListener('resize', this.boundOnResize)
    window.removeEventListener('mousemove', this.boundOnMouseMove)
    this.dots.geometry.dispose()
    ;(this.dots.material as THREE.ShaderMaterial).dispose()
    this.renderer.dispose()
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}

/* ─── Hero Component ─── */
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const lineAnimRef = useRef<LineAnimation | null>(null)
  const dotGridRef = useRef<DotGrid | null>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = canvasContainerRef.current
    if (!container) return

    lineAnimRef.current = new LineAnimation(container)
    dotGridRef.current = new DotGrid(container)

    // Entrance animations
    const tl = gsap.timeline({ delay: 0.3 })

    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.hero-word')
      tl.from(words, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }

    if (subRef.current) {
      tl.from(subRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
      }, '-=0.3')
    }

    if (ctaRef.current) {
      tl.from(ctaRef.current, {
        opacity: 0,
        duration: 0.5,
      }, '-=0.2')
    }

    if (labelsRef.current) {
      const labels = labelsRef.current.querySelectorAll('.corner-label')
      tl.from(labels, {
        opacity: 0,
        duration: 0.4,
        stagger: 0.1,
      }, '-=0.2')
    }

    return () => {
      lineAnimRef.current?.dispose()
      dotGridRef.current?.dispose()
      tl.kill()
    }
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-[100dvh] overflow-hidden"
      style={{ background: '#080810' }}
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none opacity-[0.05]"
        style={{ backgroundImage: 'url(/images/hero-noise-texture.jpg)', backgroundRepeat: 'repeat' }}
      />

      {/* Canvas container */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-0"
      />

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col justify-center min-h-[100dvh] px-[clamp(20px,5vw,80px)] max-w-[1400px] mx-auto">
        {/* Eyebrow */}
        <div className="section-label mb-6">MULTI-INDUSTRY HOLDING COMPANY</div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-8">
          <h1 className="font-display text-cyan leading-[0.85] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(60px, 15vw, 200px)' }}>
            <span className="hero-word inline-block">ONE</span>{' '}
            <span className="hero-word inline-block">COMPANY.</span>
          </h1>
          <h1 className="font-display text-cyan leading-[0.85] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(60px, 15vw, 200px)' }}>
            <span className="hero-word inline-block">INFINITE</span>{' '}
            <span className="hero-word inline-block">SECTORS.</span>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="text-[18px] leading-[1.6] max-w-[560px] mb-10"
          style={{ color: 'rgba(240, 240, 240, 0.6)' }}
        >
          Pentacone Technologies builds scalable ventures across publishing, marketing, logistics, and software — engineered for growth.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4">
          <button
            onClick={() => scrollToSection('#subsidiaries')}
            className="btn-primary"
          >
            Explore Our Companies
          </button>
          <button className="btn-secondary">
            <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center">
              <Play size={14} fill="currentColor" />
            </span>
            Watch Our Story
          </button>
        </div>
      </div>

      {/* Corner labels */}
      <div ref={labelsRef} className="absolute inset-0 z-10 pointer-events-none">
        <span className="corner-label absolute top-[15%] left-[clamp(20px,5vw,80px)] font-mono-label text-[10px] uppercase text-cyan"
          style={{ opacity: 0.5, animation: 'pulse-glow 3s ease-in-out infinite' }}>
          PUBLISHING
        </span>
        <span className="corner-label absolute top-[15%] right-[clamp(20px,5vw,80px)] font-mono-label text-[10px] uppercase text-cyan"
          style={{ opacity: 0.5, animation: 'pulse-glow 3s ease-in-out infinite 0.5s' }}>
          MARKETING
        </span>
        <span className="corner-label absolute bottom-[15%] left-[clamp(20px,5vw,80px)] font-mono-label text-[10px] uppercase text-cyan"
          style={{ opacity: 0.5, animation: 'pulse-glow 3s ease-in-out infinite 1s' }}>
          LOGISTICS
        </span>
        <span className="corner-label absolute bottom-[15%] right-[clamp(20px,5vw,80px)] font-mono-label text-[10px] uppercase text-cyan"
          style={{ opacity: 0.5, animation: 'pulse-glow 3s ease-in-out infinite 1.5s' }}>
          TECHNOLOGY
        </span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-5 h-8 border border-cyan/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-cyan rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
