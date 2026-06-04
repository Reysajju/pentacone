import { useScrollReveal } from '../hooks/useScrollReveal'
import { Network, Code, BookOpen, TrendingUp, Truck, Rocket } from 'lucide-react'

const capabilities = [
  {
    icon: Network,
    title: 'Strategic Holding',
    desc: 'Multi-subsidiary governance with shared infrastructure and centralized operations.',
  },
  {
    icon: Code,
    title: 'Software Development',
    desc: 'Full-stack engineering, SaaS products, and scalable web platforms.',
  },
  {
    icon: BookOpen,
    title: 'Publishing',
    desc: 'End-to-end book publishing, editorial, and global distribution networks.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'Data-driven growth strategies, brand building, and audience acquisition.',
  },
  {
    icon: Truck,
    title: 'Logistics',
    desc: 'Supply chain optimization, last-mile delivery, and operational excellence.',
  },
  {
    icon: Rocket,
    title: 'Venture Building',
    desc: 'From concept to market — launching and scaling new businesses.',
  },
]

export default function Capabilities() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: '#080810' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="section-label mb-4">WHAT WE DO</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16">
          CORE CAPABILITIES
        </h2>

        <div className="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="spotlight-item flex items-start gap-4 p-6 rounded-xl border border-transparent transition-all duration-300 hover:border-[rgba(0,245,255,0.15)] hover:bg-[rgba(0,245,255,0.03)]"
            >
              <cap.icon size={32} className="text-cyan flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-[20px] font-semibold text-[#F0F0F0] mb-2">{cap.title}</h3>
                <p className="text-[16px] leading-[1.5]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
