import { motion, AnimatePresence } from 'framer-motion'
import { Check, Info, Globe2 } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import CurrencySelector from '../components/ui/CurrencySelector'
import { PRICING_PLANS, ADDITIONAL_PRICING } from '../data/pricing'
import { formatCurrency, CONVERSION_NOTE } from '../data/currencies'
import { useCurrency } from '../context/CurrencyContext'
import { scrollToId } from '../utils/links'

function Price({ base, suffix = '+' }) {
  const { code } = useCurrency()
  return (
    <span className="relative inline-block overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={code}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {formatCurrency(base, code)}
          {suffix}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tag="Pricing"
            title={
              <>
                Simple Starting Prices. <span className="text-gradient">Powerful Possibilities.</span>
              </>
            }
            description="Select your preferred currency for an approximate price conversion. Final pricing depends on project scope and requirements."
          />
          <div className="flex flex-col items-start gap-2">
            <CurrencySelector />
            <p className="flex items-center gap-1.5 text-xs font-medium text-navy-500">
              <Globe2 className="h-3.5 w-3.5 text-royal-500" />
              Serving businesses in India and worldwide
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-[2rem] p-7 transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-royal-500 bg-white shadow-glow lg:-translate-y-3'
                  : 'border border-navy-100 bg-white shadow-soft hover:-translate-y-1.5 hover:shadow-card'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-royal-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white shadow-glow">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-sm font-extrabold tracking-[0.18em] text-navy-900">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className={`font-display text-4xl font-extrabold tracking-tight ${plan.popular ? 'text-gradient' : 'text-navy-900'}`}>
                  <Price base={plan.base} suffix="+" />
                </span>
              </div>
              <p className="mt-2 text-sm text-navy-500">{plan.tagline}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-navy-700">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.popular ? 'bg-royal-500/10' : 'bg-emerald-500/10'}`}>
                      <Check className={`h-3 w-3 ${plan.popular ? 'text-royal-500' : 'text-emerald-500'}`} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => scrollToId('contact')}
                className={plan.popular ? 'btn-primary mt-7 w-full' : 'btn-secondary mt-7 w-full'}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADDITIONAL_PRICING.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft"
            >
              <p className="text-sm font-semibold text-navy-700">{item.label}</p>
              {item.base !== null ? (
                <p className="mt-1 font-display text-lg font-extrabold text-navy-900">
                  <Price base={item.base} suffix={item.suffix} />
                </p>
              ) : (
                <p className="mt-1 font-display text-lg font-extrabold text-navy-900">Custom Quote</p>
              )}
              <p className="mt-0.5 text-xs text-navy-400">{item.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3">
          <div className="flex items-start gap-3 rounded-2xl border border-accent-500/25 bg-accent-500/5 px-5 py-4 text-sm text-navy-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
            {CONVERSION_NOTE}
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4 text-sm text-navy-700 shadow-soft">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-500" />
            Final pricing depends on project requirements. We always confirm an exact quote before starting work.
          </div>
        </div>
      </div>
    </section>
  )
}