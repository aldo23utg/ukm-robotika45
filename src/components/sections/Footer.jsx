import { Bot, Camera, Globe2, Link, Code, Heart } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { NAV_LINKS } from '@/constants/data'

const socialLinks = [
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: Globe2, label: 'YouTube', href: '#' },
  { icon: Link, label: 'LinkedIn', href: '#' },
  { icon: Code, label: 'GitHub', href: '#' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.06]">
      <Container className="py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-600/20 border border-primary-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">Robotika 45</span>
              </div>
            </a>
            <p className="text-sm text-surface-500 leading-relaxed max-w-xs">
              Unit Kegiatan Mahasiswa Robotika Universitas 17 Agustus 1945 Surabaya.
              Building the future, one robot at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-surface-300 uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-surface-500 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-surface-300 uppercase tracking-wider mb-4">More</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(5).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-surface-500 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#recruitment" className="text-sm text-surface-500 hover:text-white transition-colors">
                  Recruitment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-surface-300 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-surface-500">
              <li>robotika45@untag-sby.ac.id</li>
              <li>Kampus Untag Surabaya</li>
              <li>Jl. Semolowaru No. 45</li>
            </ul>
            <div className="flex items-center gap-2 mt-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-surface-500 hover:text-white hover:bg-white/[0.06] transition-all"
                  aria-label={link.label}
                >
                  <link.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-600">
            © {currentYear} UKM Robotika 45 Untag Surabaya. All rights reserved.
          </p>
          <p className="text-xs text-surface-600 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500/50" /> by Robotika 45
          </p>
        </div>
      </Container>
    </footer>
  )
}
