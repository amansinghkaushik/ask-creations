import { createContext, useContext, useEffect, useState } from 'react'
import { CURRENCIES, currencyForTimeZone, FALLBACK, formatPrice } from '../data/currency'

const STORAGE_KEY = 'ask-currency'
const CurrencyContext = createContext(null)

function initialCurrency() {
  if (import.meta.env.SSR) return 'INR'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (CURRENCIES.includes(saved)) return saved
  } catch {
    // Storage can be blocked; fall back to the visitor's region.
  }
  return currencyForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(initialCurrency)
  const [live, setLive] = useState(null)
  const needsRates = currency !== 'INR' && !live

  useEffect(() => {
    if (!needsRates) return
    const controller = new AbortController()
    fetch('/api/rates', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('Rates unavailable'))))
      .then(setLive)
      .catch(() => {})
    return () => controller.abort()
  }, [needsRates])

  const { date, rates } = live ?? FALLBACK

  const chooseCurrency = (code) => {
    setCurrency(code)
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // The choice then lasts until the page is reloaded.
    }
  }

  return (
    <CurrencyContext.Provider value={{ currency, chooseCurrency, date, price: (amount) => formatPrice(amount, currency, rates) }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}

// The badge in the top bar.
export function CurrencySwitcher() {
  const { currency, chooseCurrency } = useCurrency()

  return (
    <select
      aria-label="Show prices in"
      value={currency}
      onChange={(e) => chooseCurrency(e.target.value)}
      className="h-8 shrink-0 cursor-pointer rounded-full border border-white/40 bg-black/30 px-2.5 font-clash text-xs font-semibold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {CURRENCIES.map((code) => (
        <option key={code} value={code} className="bg-white text-black">{code}</option>
      ))}
    </select>
  )
}

// Says when prices are converted. Shows nothing for the currencies they are set in.
export function CurrencyNote({ className, setIn = ['INR'] }) {
  const { currency, date } = useCurrency()
  if (setIn.includes(currency)) return null
  const day = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  return <p className={className}>Approximate {currency} prices, converted at the {day} rate.</p>
}
