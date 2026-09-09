import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, MessageSquarePlus } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { SITE } from '../data/site'
import { whatsappLink } from '../utils/links'

const PLACEHOLDER = {
  quote:
    'Client testimonials will be added here. Once real clients share their feedback, their words will appear in this space.',
  name: '',
  role: '',
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [items, setItems] = useState([PLACEHOLDER])

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 8000)
    return () => clearInterval(t)
  }, [items.length])

  const item = items[index]

  return (
    <section id="testimonials" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          tag="Testimonials"
          title={
            <>
              What Clients <span className="text-gradient">Say About Us</span>
            </>
          }
          description="Real words from real clients — because trust is built on honesty."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-navy-100 bg-white p-8 shadow-card sm:p-12">
            <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
            <Quote className="absolute left-6 top-6 h-12 w-12 text-royal-500/10" aria-hidden="true" />
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-lg leading-relaxed text-navy-800 sm:text-xl">{item.quote}</p>
                  <footer className="mt-8">
                    <p className="font-display text-base font-bold text-navy-900">{item.name || 'ABHINOVA AI note'}</p>
                    <p className="text-sm text-navy-500">{item.role || 'We only publish genuine client reviews.'}</p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIndex((index - 1 + items.length) % items.length)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition hover:border-royal-500 hover:text-royal-500"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIndex((index + 1) % items.length)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition hover:border-royal-500 hover:text-royal-500"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <a
              href={whatsappLink(`Hi Abhinova, I would like to share feedback about my project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-royal-500 transition hover:text-royal-600"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Share your experience
            </a>
          </div>
        </div>

        <AnimatePresence>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center text-xs text-navy-400"
          >
            Been a client? Message us on WhatsApp at {SITE.whatsappDisplay} — your feedback means everything.
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  )
}