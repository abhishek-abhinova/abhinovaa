import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import { PROCESS_STEPS } from '../data/process'

export default function Process() {
  return (
    <section id="process" className="section scroll-mt-20 overflow-hidden">
      <div className="absolute inset-x-0 top-1/3 -z-10 h-72 bg-gradient-to-r from-royal-500/5 via-accent-500/5 to-royal-500/5 blur-3xl" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading
          tag="How We Work"
          title={
            <>
              A Process That <span className="text-gradient">Removes Guesswork</span>
            </>
          }
          description="Five clear steps take you from an idea to a live, growing digital product."
        />

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-royal-500/0 via-royal-500/40 to-accent-500/0 lg:block"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative flex flex-col items-center text-center lg:px-4"
            >
              <div className="relative mb-5">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, type: 'spring', stiffness: 260 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-500 to-navy-900 font-display text-base font-extrabold text-white shadow-glow transition-transform duration-300 group-hover:scale-110"
                >
                  {step.num}
                </motion.span>
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-navy-600">{step.description}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {step.tags.map((t) => (
                  <span key={t} className="rounded-md bg-royal-500/8 px-2 py-0.5 text-[10px] font-semibold text-royal-500">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}