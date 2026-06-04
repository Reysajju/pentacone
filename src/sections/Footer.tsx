const footerLinks = {
  Company: ['About', 'Careers', 'News', 'Contact'],
  Subsidiaries: ['Publishing', 'Marketing', 'Logistics', 'Softile', 'Media', 'Ventures'],
  Resources: ['Blog', 'Case Studies', 'Documentation', 'Help Center'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

export default function Footer() {
  return (
    <footer className="relative py-20 px-[clamp(20px,5vw,80px)] overflow-hidden" style={{ background: '#080810' }}>
      {/* Pentagon watermark */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        width="400"
        height="400"
        viewBox="0 0 400 400"
        style={{ opacity: 0.05 }}
      >
        <polygon
          points="200,20 380,150 320,380 80,380 20,150"
          fill="none"
          stroke="#00F5FF"
          strokeWidth="1"
        />
      </svg>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Reflective text */}
        <div className="mb-16 overflow-hidden">
          <div className="reflective-text" data-text="PENTACONE">
            PENTACONE
          </div>
        </div>

        {/* Tagline */}
        <p className="text-[16px] mb-16 max-w-[400px]" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
          Building the Future, Sector by Sector. A multi-industry holding company engineering solutions across publishing, marketing, logistics, and technology.
        </p>

        {/* Link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-mono-label text-[12px] text-cyan tracking-[0.1em] mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      className="text-[14px] hover:text-cyan transition-colors duration-300"
                      style={{ color: 'rgba(240, 240, 240, 0.6)' }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-8" style={{ background: 'rgba(240, 240, 240, 0.1)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[14px]" style={{ color: 'rgba(240, 240, 240, 0.4)' }}>
            © 2025 Pentacone Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-[14px] hover:text-cyan transition-colors" style={{ color: 'rgba(240, 240, 240, 0.4)' }}>
              Privacy Policy
            </button>
            <button className="text-[14px] hover:text-cyan transition-colors" style={{ color: 'rgba(240, 240, 240, 0.4)' }}>
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
