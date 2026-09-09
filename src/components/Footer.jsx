import { MessageCircle, Mail, Globe, ArrowUpRight } from 'lucide-react'
import Logo from './ui/Logo'
import { SITE } from '../data/site'
import { NAV_LINKS } from '../data/site'
import { scrollToId, whatsappLink } from '../utils/links'

const FOOTER_COLUMNS = {
  Company: [
    { label: 'About', id: 'about' },
    { label: 'Team', id: 'team' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ],
  Services: [
    { label: 'Websites', id: 'services' },
    { label: 'Apps', id: 'services' },
    { label: 'AI', id: 'services' },
    { label: 'CRM', id: 'services' },
    { label: 'E-Commerce', id: 'services' },
    { label: 'Marketing', id: 'services' },
  ],
  Projects: [
    { label: 'Websites', id: 'projects' },
    { label: 'Apps', id: 'projects' },
    { label: 'E-Commerce', id: 'projects' },
    { label: 'Business Solutions', id: 'projects' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-navy-50/60">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-500">
              Innovating Ideas Into Digital Reality
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-600">
              We design, develop and deliver websites, apps, AI, CRM and digital experiences for
              businesses in India and around the world.
            </p>
          </div>

          {Object.entries(FOOTER_COLUMNS).map(([title, links]) => (
            <nav key={title} aria-label={`Footer - ${title}`}>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-navy-900">{title}</p>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => scrollToId(l.id)}
                      className="group inline-flex items-center gap-1 text-sm text-navy-600 transition hover:text-royal-500"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-navy-900">Contact</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-navy-600 transition hover:text-emerald-600">
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 break-all text-sm text-navy-600 transition hover:text-royal-500">
                  <Mail className="h-4 w-4 shrink-0 text-royal-500" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-navy-600 transition hover:text-royal-500">
                  <Globe className="h-4 w-4 text-royal-500" />
                  {SITE.url.replace('https://', '')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-100 pt-6 sm:flex-row">
          <p className="text-center text-xs text-navy-500">© 2025 ABHINOVA. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 text-xs text-navy-400">
            <span className="text-royal-500">AB</span>
            INNOVATING IDEAS INTO DIGITAL REALITY
          </p>
        </div>
      </div>
    </footer>
  )
}