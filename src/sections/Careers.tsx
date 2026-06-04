import { ArrowRight, Code, TrendingUp, Settings } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const roles = [
  {
    title: 'Software Engineer',
    department: 'Technology',
    location: 'Remote / Karachi',
    type: 'Full-time',
    icon: Code,
  },
  {
    title: 'Marketing Strategist',
    department: 'Marketing',
    location: 'Karachi, Pakistan',
    type: 'Full-time',
    icon: TrendingUp,
  },
  {
    title: 'Operations Lead',
    department: 'Logistics',
    location: 'Karachi, Pakistan',
    type: 'Full-time',
    icon: Settings,
  },
]

export default function Careers() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })

  return (
    <section
      ref={sectionRef}
      id="careers"
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: 'linear-gradient(180deg, #080810 0%, #0a0a18 100%)' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="section-label mb-4">JOIN US</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-6">
          BUILD THE FUTURE <span className="text-cyan">WITH US</span>
        </h2>
        <p className="text-[18px] leading-[1.6] max-w-[600px] mb-16" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
          We're always looking for exceptional people across all our subsidiaries. Join a team that's building the future, sector by sector.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {roles.map((role) => (
            <div
              key={role.title}
              className="glass-panel glass-panel-hover p-6 rounded-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg border border-cyan/30 flex items-center justify-center">
                  <role.icon size={20} className="text-cyan" />
                </div>
                <span className="font-mono-label text-[10px] text-cyan tracking-[0.1em] px-2 py-1 rounded bg-[rgba(0,245,255,0.1)]">
                  {role.type}
                </span>
              </div>
              <h3 className="text-[20px] font-semibold text-[#F0F0F0] mb-2 group-hover:text-cyan transition-colors">
                {role.title}
              </h3>
              <p className="text-[14px] mb-1" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>
                {role.department}
              </p>
              <p className="text-[14px] mb-4" style={{ color: 'rgba(240, 240, 240, 0.4)' }}>
                {role.location}
              </p>
              <span className="text-cyan text-[14px] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Apply Now <ArrowRight size={14} />
              </span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="btn-primary inline-flex items-center gap-2">
            View All Openings <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
