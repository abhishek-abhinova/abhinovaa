import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight, MessageCircle } from 'lucide-react'
import Logo from './ui/Logo'
import { NAV_LINKS, SITE } from '../data/site'
import { scrollToId, whatsappLink } from '../utils/links'
import { useScrolled, useSectionSpy } from '../hooks/useHooks'
import { useLockBodyScroll } from '../hooks/useHooks'

const SECTION_IDS = NAV_LINKS.map((l) => l.id)

export default function Navbar() {
  const scrolled = useScrolled(24)
  const active = useSectionSpy(SECTION_IDS)
  const [open, setOpen] = useState(false)
  useLockBodyScroll(open)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const go = (id) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-black transition-shadow duration-300 ${
        scrolled || open ? 'shadow-soft shadow-black/40' : ''
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                className={`relative rounded-full px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/60 ${
                  active === link.id ? 'text-white' : 'text-navy-200/80 hover:text-white'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-royal-500/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToId('contact')}
            className="hidden items-center gap-2 rounded-full bg-royal-500 px-5 py-2.5 text-[13px] font-semibold text-white shadow-soft transition-all duration-300 hover:scale-[1.03] hover:bg-royal-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/60 md:inline-flex"
          >
            Get Free Consultation
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp us at ${SITE.whatsappDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-soft transition hover:border-emerald-400 hover:text-emerald-400 md:hidden"
          >
            <MessageCircle className="h-4 w-4" size={18} />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-soft transition hover:border-royal-400 hover:text-royal-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/60 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black xl:hidden"
          >
            <ul className="container-x flex max-h-[calc(100vh-64px)] flex-col gap-1 overflow-y-auto py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                >
                  <button
                    onClick={() => go(link.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium transition ${
                      active === link.id
                        ? 'bg-royal-500/15 text-white'
                        : 'text-navy-200/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className="text-xs font-semibold text-white/25">0{i + 1}</span>
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 pb-4"
              >
                <button onClick={() => go('contact')} className="btn-primary w-full">
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}