import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { FAQS } from '../data/faqs'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section scroll-mt-20">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            tag="FAQ"
            title={
              <>
                Questions? <span className="text-gradient">Answered.</span>
              </>
            }
            description="Everything clients usually ask us before starting a project. If your question isn't here, just reach out."
          />
          <div className="mt-8 rounded-3xl border border-navy-100 bg-navy-50/60 p-6">
            <p className="text-sm font-bold text-navy-900">Still have questions?</p>
            <p className="mt-1 text-sm text-navy-600">
              Message us on WhatsApp or email and we'll get back to you quickly.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  open ? 'border-royal-500/40 bg-white shadow-soft' : 'border-navy-100 bg-white'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 rounded-2xl"
                >
                  <span className={`text-sm font-bold sm:text-[15px] ${open ? 'text-royal-600' : 'text-navy-900'}`}>
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                      open ? 'bg-royal-500 text-white' : 'bg-navy-50 text-navy-700'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-navy-600">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}