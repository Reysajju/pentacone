import { useScrollReveal } from '../hooks/useScrollReveal'
import { Link2, Zap, Brain, Globe } from 'lucide-react'

const values = [
  {
    icon: Link2,
    title: 'Integrated Infrastructure',
    desc: 'Shared technology, operations, and finance backbone across all subsidiaries.',
  },
  {
    icon: Zap,
    title: 'Launch-Ready Ventures',
    desc: 'From concept to market faster with proven playbooks and resources.',
  },
  {
    icon: Brain,
    title: 'Cross-Industry Intelligence',
    desc: 'Insights and innovations flow freely between all business sectors.',
  },
  {
    icon: Globe,
    title: 'Global-Ready',
    desc: 'Built to scale internationally from day one with multi-market experience.',
  },
]

export default function WhyPentacone() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })

  return (
    <section
      ref={sectionRef}
      className="relative py-[120px] px-[clamp(20px,5vw,80px)] overflow-hidden"
      style={{ background: '#080810' }}
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(123, 94, 167, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16 text-center">
          NOT JUST A COMPANY. <span className="text-cyan">AN ECOSYSTEM.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, i) => (
            <div
              key={val.title}
              className="glass-panel glass-panel-hover p-8 rounded-xl transition-all duration-300 text-center group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-full border border-cyan/30 flex items-center justify-center mx-auto mb-6 group-hover:border-cyan transition-colors duration-300">
                <val.icon size={24} className="text-cyan" />
              </div>
              <h3 className="text-[20px] font-semibold text-[#F0F0F0] mb-3">{val.title}</h3>
              <p className="text-[16px] leading-[1.5]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
