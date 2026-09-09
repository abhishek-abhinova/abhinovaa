import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { CURRENCIES, DEFAULT_CURRENCY } from '../../data/currencies'
import { useCurrency } from '../../context/CurrencyContext'

const ORDER = ['INR', 'USD', 'CAD', 'GBP', 'EUR', 'AUD', 'AED', 'SGD', 'JPY']

export default function CurrencySelector({ label = 'Pricing in', align = 'right' }) {
  const { code, setCurrency } = useCurrency()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setOpen(true)
      }
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = CURRENCIES[code] || CURRENCIES[DEFAULT_CURRENCY]

  return (
    <div ref={ref} className="relative inline-block" data-currency-selector>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}. Currently ${current.code} — ${current.name}`}
        className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:border-royal-500/50 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40"
      >
        <span aria-hidden="true">{current.flag}</span>
        <span className="hidden sm:inline">{current.code}</span>
        <span className="text-navy-400">{current.symbol}</span>
        <span className="hidden text-navy-400 lg:inline">·</span>
        <span className="hidden font-medium text-navy-500 lg:inline">{current.name}</span>
        <ChevronDown className={`h-4 w-4 text-navy-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Select currency"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute z-30 mt-2 max-h-80 w-56 overflow-auto rounded-2xl border border-navy-100 bg-white p-1.5 shadow-card ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            {ORDER.map((key) => {
              const c = CURRENCIES[key]
              const selected = code === key
              return (
                <li key={key} role="option" aria-selected={selected}>
                  <button
                    onClick={() => {
                      setCurrency(key)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 ${
                      selected ? 'bg-royal-500/10 text-royal-600' : 'text-navy-800 hover:bg-navy-50'
                    }`}
                  >
                    <span aria-hidden="true">{c.flag}</span>
                    <span className="flex-1">
                      {c.code} <span className="font-medium text-navy-400">— {c.name}</span>
                    </span>
                    <span className="text-navy-500">{c.symbol}</span>
                    {selected && <Check className="h-4 w-4 text-royal-500" />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}