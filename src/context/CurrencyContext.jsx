import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { CURRENCIES, DEFAULT_CURRENCY, detectCurrency } from '../data/currencies'

const CurrencyContext = createContext(null)
const STORAGE_KEY = 'abhinova-currency'

export function CurrencyProvider({ children }) {
  const [code, setCode] = useState(detectCurrency)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // storage unavailable — selection simply won't persist
    }
  }, [code])

  const setCurrency = useCallback((next) => {
    setCode(CURRENCIES[next] ? next : DEFAULT_CURRENCY)
  }, [])

  const value = useMemo(
    () => ({ code, currency: CURRENCIES[code] || CURRENCIES[DEFAULT_CURRENCY], setCurrency }),
    [code, setCurrency]
  )

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within a CurrencyProvider')
  return ctx
}