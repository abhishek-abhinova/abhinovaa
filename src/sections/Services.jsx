import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import TiltCard from '../components/ui/TiltCard'
import Modal from '../components/ui/Modal'
import { SERVICES } from '../data/services'
import { scrollToId } from '../utils/links'
import { usePrefersReducedMotion } from '../hooks/useHooks'

const TILT_TINTS = [
  'from-royal-500/15 via-transparent to-transparent',
  'from-accent-500/15 via-transparent to-transparent',
  'from-emerald-500/15 via-transparent to-transparent',
  'from-violet-500/15 via-transparent to-transparent',
]

export default function Services() {
  const [selected, setSelected] = useState(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const askAbout = (service) => {
    setSelected(null)
    requestAnimationFrame(() => scrollToId('contact'))
  }

  return (
    <section id="services" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          tag="What We Do"
          title={
            <>
              Full-Stack <span className="text-gradient">Digital Services</span>
            </>
          }
          description="From your first website to AI and automation — one team for everything your business needs online."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (i % 4) * 0.07, duration: 0.5 }}
              >
                <TiltCard
                  intensity={6}
                  className="group relative h-full overflow-hidden rounded-3xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${TILT_TINTS[i % TILT_TINTS.length]} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                  />
                  <div className="absolute right-5 top-5 font-display text-4xl font-extrabold text-navy-50 transition group-hover:text-royal-500/15" aria-hidden="true">
                    {service.num}
                  </div>
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-500/10 text-royal-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-royal-500 group-hover:text-white group-hover:shadow-glow">
                    <Icon className="h-5 w-5" size={22} />
                  </span>
                  <h3 className="font-display text-base font-bold text-navy-900">{service.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-navy-600">{service.description}</p>
                  <button
                    onClick={() => setSelected(service)}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-royal-500 transition hover:text-royal-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/30"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        labelledBy="service-modal-title"
        maxWidth="max-w-xl"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-500/10 text-royal-500">
              <selected.icon className="h-5 w-5" size={22} />
            </span>
            <h3 id="service-modal-title" className="font-display text-2xl font-bold text-navy-900">
              {selected.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">{selected.description}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {selected.bullets.map((b) => (
                <div key={b} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3.5 py-2.5 text-sm font-medium text-navy-700">
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                  {b}
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => askAbout(selected)} className="btn-primary flex-1">
                Discuss {selected.title.split(' ')[0]} Project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}