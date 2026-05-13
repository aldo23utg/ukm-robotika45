import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Camera, Globe2, Link, Code } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'robotika45@untag-sby.ac.id', href: 'mailto:robotika45@untag-sby.ac.id' },
  { icon: MapPin, label: 'Location', value: 'Kampus Untag Surabaya, Jl. Semolowaru No. 45', href: '#' },
  { icon: Phone, label: 'Phone', value: '+62 812-3456-7890', href: 'tel:+6281234567890' },
]

const socialLinks = [
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: Globe2, label: 'YouTube', href: '#' },
  { icon: Link, label: 'LinkedIn', href: '#' },
  { icon: Code, label: 'GitHub', href: '#' },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Contact"
          title="Get In Touch"
          description="Have questions about our programs or want to collaborate? We'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-surface-400 mb-1.5">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-surface-600 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-surface-400 mb-1.5">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-surface-600 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-surface-400 mb-1.5">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is this about?"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-surface-600 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-surface-400 mb-1.5">Message</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell us more..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-surface-600 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-colors resize-none"
                />
              </div>
              <Button variant="primary" size="default" className="w-full sm:w-auto">
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Details */}
            <div className="space-y-3">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-primary-400" />
                  </div>
                  <div>
                    <span className="block text-xs text-surface-500">{item.label}</span>
                    <span className="text-sm text-white group-hover:text-primary-300 transition-colors">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="relative h-48 rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden">
              <div className="absolute inset-0 animated-grid opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-surface-700 mx-auto mb-2" />
                  <p className="text-xs text-surface-500">Kampus Untag Surabaya</p>
                  <p className="text-[10px] text-surface-600">Jl. Semolowaru No. 45, Surabaya</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Follow Us</span>
              <div className="flex items-center gap-2 mt-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-surface-500 hover:text-white hover:bg-white/[0.06] hover:border-white/[0.1] transition-all"
                    aria-label={link.label}
                  >
                    <link.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
