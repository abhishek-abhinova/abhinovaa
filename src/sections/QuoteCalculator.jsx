import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Monitor, Smartphone, ShoppingCart, Database, Bot, Palette, Megaphone, Code2, Calculator, Check, ArrowLeft, Info } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import CurrencySelector from '../components/ui/CurrencySelector'
import { QUOTE_SERVICES, COMPLEXITY_LEVELS, QUOTE_DISCLAIMER } from '../data/quote'
import { formatCurrency } from '../data/currencies'
import { useCurrency } from '../context/CurrencyContext'

const ICON_MAP = {
  monitor: Monitor,
  smartphone: Smartphone,
  cart: ShoppingCart,
  database: Database,
  bot: Bot,
  palette: Palette,
  megaphone: Megaphone,
  code: Code2,
}

export default function QuoteCalculator() {
  const { code } = useCurrency()
  const [step, setStep] = useState(0)
  const [service, setService] = useState(null)
  const [complexity, setComplexity] = useState(null)

  const estimate = service ? service.pricing[complexity?.id] : null
  const custom = estimate === null || estimate === undefined

  const startLabel = (s) => {
    if (!s.pricing.basic) return 'Custom quote'
    const plus = String(s.note).includes('+') ? '+' : ''
    return `Starting at ${formatCurrency(s.pricing.basic, code)}${plus}`
  }

  const reset = () => {
    setService(null)
    setComplexity(null)
    setStep(0)
  }

  const selectService = (s) => {
    setService(s)
    setComplexity(null)
    setStep(1)
  }

  return (
    <section id="calculator" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          tag="Quote Calculator"
          title={
            <>
              Estimate Your <span className="text-gradient">Project Budget</span>
            </>
          }
          description="Pick a service and complexity to get an instant starting estimate."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-card sm:p-9">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
                <Calculator className="h-4 w-4 text-royal-500" />
                Project Estimator
              </div>
              <CurrencySelector label="Estimate in" align="right" />
            </div>
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {['Service', 'Complexity', 'Estimate'].map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition ${
                        step >= i ? 'bg-royal-500 text-white' : 'bg-navy-100 text-navy-400'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`hidden text-xs font-semibold sm:block ${step >= i ? 'text-navy-900' : 'text-navy-400'}`}>
                      {label}
                    </span>
                    {i < 2 && <span className="hidden h-px w-5 bg-navy-200 sm:block" />}
                  </div>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="s0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="mb-4 text-sm font-bold text-navy-900">What do you need?</p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {QUOTE_SERVICES.map((s) => {
                      const Icon = ICON_MAP[s.icon]
                      const active = service?.id === s.id
                      return (
                        <button
                          key={s.id}
                          onClick={() => selectService(s)}
                          className={`flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 ${
                            active
                              ? 'border-royal-500 bg-royal-500/5 shadow-soft'
                              : 'border-navy-100 bg-navy-50/50 hover:border-royal-500/40 hover:bg-white'
                          }`}
                        >
                          <Icon className={`h-5 w-5 ${active ? 'text-royal-500' : 'text-navy-600'}`} size={22} />
                          <span className="text-xs font-semibold text-navy-800">{s.label}</span>
                          <span className={`text-[10px] font-medium ${active ? 'text-royal-500' : 'text-navy-400'}`}>{startLabel(s)}</span>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && service && (
                <motion.div
                  key="s1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <button onClick={() => setStep(0)} className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-500 hover:text-royal-500">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Change service
                  </button>
                  <p className="mb-4 text-sm font-bold text-navy-900">
                    {service.label} — how complex is your project?
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {COMPLEXITY_LEVELS.map((c) => {
                      const active = complexity?.id === c.id
                      return (
                        <button
                          key={c.id}
                          onClick={() => {
                            setComplexity(c)
                            setStep(2)
                          }}
                          className={`rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 ${
                            active
                              ? 'border-royal-500 bg-royal-500/5 shadow-soft'
                              : 'border-navy-100 bg-navy-50/50 hover:border-royal-500/40 hover:bg-white'
                          }`}
                        >
                          <p className="text-sm font-bold text-navy-900">{c.label}</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-navy-500">{c.description}</p>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && service && complexity && (
                <motion.div
                  key="s2"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex flex-col items-center rounded-3xl border border-royal-500/25 bg-gradient-to-br from-royal-500/5 to-accent-500/5 p-8 text-center">
                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10">
                      <Check className="h-6 w-6 text-emerald-500" />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-widest text-navy-500">
                      {service.label} • {complexity.label}
                    </p>
                    <p className="mt-2 font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                      {custom ? (
                        'Custom Quote'
                      ) : (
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
                              {formatCurrency(estimate, code)}+
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      )}
                    </p>
                    {custom && (
                      <p className="mt-2 text-sm text-navy-600">
                        We'll discuss specifics and share a tailored quote after understanding your requirements.
                      </p>
                    )}
                    {!custom && (
                      <p className="mt-2 text-sm text-navy-600">Starting estimate — final price depends on your requirements.</p>
                    )}
                    <button onClick={reset} className="btn-secondary mt-6">
                      <ArrowLeft className="h-4 w-4" />
                      Calculate again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-7 flex items-start gap-2 border-t border-navy-100 pt-5 text-xs text-navy-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" />
              {QUOTE_DISCLAIMER}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}