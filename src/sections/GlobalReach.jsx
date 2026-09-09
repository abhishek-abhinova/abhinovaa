import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { GLOBAL_COUNTRIES } from '../data/site'

const SceneCanvas = lazy(() => import('../three/SceneCanvas'))

export default function GlobalReach() {
  return (
    <section id="global" className="section scroll-mt-20 overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 grid-bg opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div className="order-last lg:order-first">
          <SectionHeading
            light
            align="left"
            tag="Global Reach"
            title={
              <>
                Building Digital Experiences For <span className="text-gradient">A Connected World</span>
              </>
            }
            description="We build remotely with clients around the globe — diverse projects, one consistent standard of quality. We collaborate online; we don't claim physical offices."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {GLOBAL_COUNTRIES.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur transition hover:border-white/25"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-royal-500/15">
                  <MapPin className="h-3.5 w-3.5 text-royal-300" />
                </span>
                <span className="text-sm font-semibold text-white">{c.name}</span>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.42 }}
              className="flex items-center gap-2 rounded-2xl border border-accent-500/30 bg-accent-500/10 px-4 py-3 backdrop-blur"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500/15">
                <MapPin className="h-3.5 w-3.5 text-accent-400" />
              </span>
              <span className="text-sm font-semibold text-white">Global Clients</span>
            </motion.div>
          </div>
        </div>

        <div className="relative mx-auto h-[360px] w-full max-w-[460px] sm:h-[440px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-royal-500/15 to-accent-500/10 blur-2xl" aria-hidden="true" />
          <Suspense fallback={null}>
            <SceneCanvas type="globe" className="h-full w-full" />
          </Suspense>
        </div>
      </div>
    </section>
  )
}