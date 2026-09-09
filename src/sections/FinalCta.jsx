import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { scrollToId } from '../utils/links'
import { usePrefersReducedMotion } from '../hooks/useHooks'

export default function FinalCta() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="cta" className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-[0.08]" aria-hidden="true" />
      <div className="absolute left-24 top-1/4 h-80 w-80 rounded-full bg-royal-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 right-24 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" aria-hidden="true" />
      {!reduced && (
        <>
          <div
            className="absolute left-1/4 top-10 h-20 w-20 rounded-2xl border border-royal-500/20 bg-royal-500/5 animate-float"
            style={{ animationDelay: '0.5s' }}
            aria-hidden="true"
          />
          <div
            className="absolute right-1/4 bottom-12 h-14 w-14 rounded-full border border-accent-500/20 bg-accent-500/5 animate-float-slow"
            aria-hidden="true"
          />
          <div
            className="absolute right-[30%] top-1/3 h-8 w-8 rotate-45 rounded-lg border border-white/10 bg-white/5 animate-float"
            style={{ animationDelay: '1.2s' }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="container-x relative text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-tag border-white/20 bg-white/5 text-royal-200"
        >
          Let's Work Together
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          Ready To Turn Your Idea Into <span className="text-gradient">Reality?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-100/80 sm:text-lg"
        >
          Let's build a digital experience that helps your business move forward.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button onClick={() => scrollToId('contact')} className="btn-orange group text-base">
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" size={18} />
          </button>
          <button onClick={() => scrollToId('contact')} className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-[1.03] hover:border-white/40 hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40">
            <MessageCircle className="h-4 w-4 text-emerald-400" size={18} />
            Get Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  )
}