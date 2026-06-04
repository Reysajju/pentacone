import { useState } from 'react'
import { MapPin, Mail, Globe, Linkedin, Twitter, Instagram, Github, Send } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 30, start: 'top 80%' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: 'General', message: '' })
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-[120px] px-[clamp(20px,5vw,80px)]"
      style={{ background: 'linear-gradient(180deg, #0a0a18 0%, #080810 100%)' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="section-label mb-4">GET IN TOUCH</div>
        <h2 className="font-body text-[clamp(32px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F0F0F0] mb-16">
          LET'S BUILD THE <span className="text-cyan">FUTURE</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact info */}
          <div>
            <p className="text-[18px] leading-[1.6] mb-12" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>
              Ready to partner, invest, or join our team? We'd love to hear from you. Reach out and let's explore how we can work together.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg border border-cyan/30 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-cyan" />
                </div>
                <div>
                  <div className="text-[14px]" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>Location</div>
                  <div className="text-[16px] text-[#F0F0F0]">Karachi, Pakistan</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg border border-cyan/30 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-cyan" />
                </div>
                <div>
                  <div className="text-[14px]" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>Email</div>
                  <div className="text-[16px] text-[#F0F0F0]">contact@pentacone.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg border border-cyan/30 flex items-center justify-center flex-shrink-0">
                  <Globe size={20} className="text-cyan" />
                </div>
                <div>
                  <div className="text-[14px]" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>Website</div>
                  <div className="text-[16px] text-[#F0F0F0]">pentacone.com</div>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div>
              <div className="text-[14px] mb-4" style={{ color: 'rgba(240, 240, 240, 0.5)' }}>Follow Us</div>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Github, label: 'GitHub' },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className="w-10 h-10 rounded-lg border border-cyan/30 flex items-center justify-center hover:bg-cyan/10 hover:border-cyan transition-all duration-300"
                  >
                    <Icon size={18} className="text-cyan" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[14px] mb-2" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg glass-panel text-[#F0F0F0] placeholder-[rgba(240,240,240,0.3)] focus:border-cyan focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-[14px] mb-2" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg glass-panel text-[#F0F0F0] placeholder-[rgba(240,240,240,0.3)] focus:border-cyan focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-[14px] mb-2" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-lg glass-panel text-[#F0F0F0] focus:border-cyan focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="General">General Inquiry</option>
                <option value="Partnership">Partnership</option>
                <option value="Press">Press</option>
                <option value="Careers">Careers</option>
              </select>
            </div>

            <div>
              <label className="block text-[14px] mb-2" style={{ color: 'rgba(240, 240, 240, 0.6)' }}>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg glass-panel text-[#F0F0F0] placeholder-[rgba(240,240,240,0.3)] focus:border-cyan focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your project or inquiry..."
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              Send Message <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
