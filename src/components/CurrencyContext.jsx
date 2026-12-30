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

// Sits beside the prices it changes.
export function CurrencySwitcher() {
  const { currency, chooseCurrency } = useCurrency()

  return (
    <span className="relative inline-flex shrink-0">
      <select
        aria-label="Show prices in"
        value={currency}
        onChange={(e) => chooseCurrency(e.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-full border border-neutral-400 bg-white pl-4 pr-9 font-clash text-xs font-semibold leading-none text-black transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>{code}</option>
        ))}
      </select>
      {/* The browser's own arrow sits too close to the edge */}
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-black">
        <path d="M2.5 4.5 6 8l3.5-3.5" />
      </svg>
    </span>
  )
}

// Says when prices are converted. Shows nothing for the currencies they are set in.
export function CurrencyNote({ className }) {
  const { currency, date } = useCurrency()
  if (currency === 'INR' || currency === 'USD') return null
  const day = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  return <p className={className}>Approximate {currency} prices, converted at the {day} rate.</p>
}
