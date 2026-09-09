import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import TiltCard from '../components/ui/TiltCard'
import { INDUSTRIES } from '../data/industries'

export default function Industries() {
  return (
    <section id="industries" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          tag="Industries"
          title={
            <>
              Solutions For <span className="text-gradient">Every Industry</span>
            </>
          }
          description="Whether you are a startup launching fast or an established business going digital — we build for your industry."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.06 }}
                className="h-full"
              >
                <TiltCard className="h-full" intensity={10}>
                  <div className="group flex h-full flex-col items-center rounded-3xl border border-navy-100 bg-white p-5 text-center shadow-soft transition-all duration-300 hover:border-accent-500/40 hover:shadow-card">
                    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/10 text-accent-600 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-white">
                      <Icon className="h-5 w-5" size={22} />
                    </span>
                    <h3 className="font-display text-sm font-bold text-navy-900">{industry.title}</h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-navy-500">{industry.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}