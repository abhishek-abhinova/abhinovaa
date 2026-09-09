export const DEFAULT_CURRENCY = 'INR'

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', locale: 'en-US' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', locale: 'en-CA' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', locale: 'en-GB' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', locale: 'de-DE' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', locale: 'en-AU' },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪', locale: 'ar-AE' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', locale: 'en-SG' },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', locale: 'ja-JP' },
}

// Static fallback rates (1 INR = X unit). Approximate, clearly labelled.
// Swap `EXCHANGE_RATES` with live API data later — the converter below is all that reads it.
export const EXCHANGE_RATES = {
  INR: 1,
  USD: 0.0115,
  CAD: 0.0158,
  GBP: 0.0092,
  EUR: 0.0106,
  AUD: 0.0175,
  AED: 0.0422,
  SGD: 0.0154,
  JPY: 1.79,
}

export const CONVERSION_NOTE =
  'Prices shown in non-INR currencies are approximate conversions from INR base pricing and may differ from live market rates. Final quotation is provided in Indian Rupees (₹) according to project requirements.'

export function detectCurrency() {
  try {
    const saved = localStorage.getItem('abhinova-currency')
    if (saved && CURRENCIES[saved]) return saved
  } catch {
    // storage unavailable — fall through
  }
  try {
    const resolved = new Intl.NumberFormat(navigator.language).resolvedOptions().currency
    if (resolved && CURRENCIES[resolved]) return resolved
  } catch {
    // detection failed — fall back to INR
  }
  return DEFAULT_CURRENCY
}

export function convertINR(inr, code) {
  if (inr === null || inr === undefined) return null
  const rate = EXCHANGE_RATES[code] || 1
  return Math.round(inr * rate * 100) / 100
}

export function formatCurrency(inr, code, { plus = false, perMonth = false } = {}) {
  const cur = CURRENCIES[code] || CURRENCIES[DEFAULT_CURRENCY]
  if (inr === null || inr === undefined) return 'Custom Quote'
  const value = convertINR(inr, code)
  try {
    return new Intl.NumberFormat(cur.locale, {
      style: 'currency',
      currency: cur.code,
      maximumFractionDigits: 0,
    }).format(value)
  } catch {
    return `${cur.symbol}${value.toLocaleString(cur.locale)}`
  }
}

export function formatINR(inr) {
  if (inr === null || inr === undefined) return 'Custom'
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(inr)
  } catch {
    return `₹${inr.toLocaleString('en-IN')}`
  }
}