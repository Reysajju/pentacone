import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '../hooks/useScrollReveal'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '5+', label: 'Industries' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '3', label: 'Countries' },
  { value: '10+', label: 'Years Experience' },
]

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })
  const statsRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!statsRef.current) return

    const ctx = gsap.context(() => {
      // Animate stat lines
      lineRefs.current.forEach((line) => {
        if (!line) return
        gsap.from(line, {
          width: '0%',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            toggleActions: 'play none none reset',
          },
        })
      })
    }, statsRef.current)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: '#080810' }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section label */}
        <div className="section-label mb-4">WHO WE ARE</div>

        {/* Headline */}
        <h2
          className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16 max-w-[800px]"
        >
          NOT JUST A COMPANY. AN ECOSYSTEM.
        </h2>

        {/* Two-column body */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <p className="text-[20px] leading-[1.6] text-[#F0F0F0] font-medium">
            Founded with a singular vision — to build scalable, category-defining companies under one strategic roof.
          </p>
          <p className="text-[18px] leading-[1.6]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
            Pentacone Technologies serves as the strategic backbone for a growing portfolio of ventures. Our integrated infrastructure shared across all subsidiaries creates compounding advantages — shared technology, consolidated operations, and cross-industry intelligence that makes each company stronger than it could be alone.
          </p>
        </div>

        {/* Illustration */}
        <div className="mb-20 flex justify-center">
          <img
            src="/images/about-illustration.jpg"
            alt="Tech ecosystem illustration"
            className="max-w-full h-auto rounded-lg opacity-80"
            style={{ maxHeight: '400px' }}
          />
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <div key={stat.label} className="relative py-8 px-4 text-center">
              <div
                ref={(el) => { if (el) lineRefs.current[i] = el }}
                className="absolute top-0 left-0 h-px bg-[rgba(0,245,255,0.3)]"
                style={{ width: '100%' }}
              />
              <div className="font-display text-cyan text-[clamp(48px,8vw,80px)] leading-[0.85] mb-2">
                {stat.value}
              </div>
              <div className="font-mono-label text-[12px] uppercase tracking-[0.1em]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
