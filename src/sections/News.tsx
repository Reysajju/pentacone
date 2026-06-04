import { ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const articles = [
  {
    category: 'EXPANSION',
    headline: 'Pentacone Technologies Expands Operations to Three Countries',
    date: 'March 15, 2025',
    excerpt: 'Our multi-market strategy reaches new milestones as we establish presence across key global markets.',
  },
  {
    category: 'TECHNOLOGY',
    headline: 'Softile Launches Next-Gen SaaS Platform for Enterprise Clients',
    date: 'February 28, 2025',
    excerpt: 'The new platform delivers unprecedented scalability and integration capabilities for growing businesses.',
  },
  {
    category: 'PUBLISHING',
    headline: 'Pentacone Publishing Partners with Global Distribution Network',
    date: 'January 20, 2025',
    excerpt: 'Strategic partnership expands reach to over 150 countries for our published authors.',
  },
]

export default function News() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })

  return (
    <section
      ref={sectionRef}
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: '#080810' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="section-label mb-4">NEWS & INSIGHTS</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16">
          LATEST UPDATES
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.headline}
              className="glass-panel glass-panel-hover rounded-xl overflow-hidden transition-all duration-300 group cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-[#0a0a2e] via-[#080810] to-[#0a1a2e] relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-4 left-4 w-20 h-20 border border-cyan/20 rounded-full" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 border border-cyan/10 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono-label text-[10px] text-cyan tracking-[0.1em] px-2 py-1 rounded bg-[rgba(0,245,255,0.1)]">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-[12px] mb-3" style={{ color: 'rgba(240, 240, 240, 0.4)' }}>
                  {article.date}
                </div>
                <h3 className="text-[18px] font-semibold text-[#F0F0F0] mb-3 leading-[1.4] group-hover:text-cyan transition-colors">
                  {article.headline}
                </h3>
                <p className="text-[14px] leading-[1.5] mb-4" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
                  {article.excerpt}
                </p>
                <span className="text-cyan text-[14px] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
