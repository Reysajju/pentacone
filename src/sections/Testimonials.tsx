import { useRef, useEffect, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const testimonials = [
  {
    quote: "Pentacone Publishing transformed our manuscript into a globally distributed book. Their end-to-end service and attention to detail is unmatched in the industry.",
    name: 'Sarah Mitchell',
    role: 'Author & Educator',
    company: 'Independent Author',
    rating: 5,
    initials: 'SM',
  },
  {
    quote: "The marketing team at Pentacone delivered a 300% ROI on our digital campaigns. Their data-driven approach and strategic thinking completely changed our growth trajectory.",
    name: 'James Chen',
    role: 'CEO',
    company: 'NexaTech Solutions',
    rating: 5,
    initials: 'JC',
  },
  {
    quote: "Softile built our SaaS platform from scratch — on time, on budget, and beyond expectations. The technical expertise and communication throughout the project was exceptional.",
    name: 'Amina Rahman',
    role: 'Founder',
    company: 'EduStream Platform',
    rating: 5,
    initials: 'AR',
  },
  {
    quote: "Working with Pentacone Logistics reduced our delivery times by 40%. Their supply chain optimization expertise is truly world-class.",
    name: 'David Okafor',
    role: 'Operations Director',
    company: 'AfriTrade Commerce',
    rating: 5,
    initials: 'DO',
  },
  {
    quote: "The cross-industry insights we gained from the Pentacone ecosystem gave us a competitive edge we couldn't have achieved alone. Truly a strategic partner.",
    name: 'Lisa Park',
    role: 'Managing Partner',
    company: 'Horizon Ventures',
    rating: 5,
    initials: 'LP',
  },
]

export default function Testimonials() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })
  const [activeIndex, setActiveIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #080810 100%)' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="section-label mb-4">WHAT PEOPLE SAY</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16">
          TESTIMONIALS
        </h2>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-panel p-8 rounded-xl flex-shrink-0 snap-center transition-all duration-500"
                style={{
                  width: 'min(400px, 85vw)',
                  opacity: i === activeIndex ? 1 : 0.5,
                  transform: i === activeIndex ? 'scale(1)' : 'scale(0.95)',
                }}
              >
                {/* Quote icon */}
                <Quote size={32} className="text-cyan/30 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-[16px] leading-[1.6] mb-6" style={{ color: 'rgba(240, 240, 240, 0.8)' }}>
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan/30 to-purple/30 flex items-center justify-center text-[14px] font-semibold text-cyan">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#F0F0F0]">{t.name}</div>
                    <div className="text-[12px]" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:border-cyan transition-colors z-10 hidden md:flex"
          >
            <ChevronLeft size={20} className="text-cyan" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:border-cyan transition-colors z-10 hidden md:flex"
          >
            <ChevronRight size={20} className="text-cyan" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'bg-cyan w-6' : 'bg-[rgba(240,240,240,0.2)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
