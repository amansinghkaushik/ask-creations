// Prices are set in rupees. Every other currency is converted from them.
export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'AUD', 'CAD', 'SGD']

// Used until live rates arrive, or if they cannot be loaded.
export const FALLBACK = {
  date: '2026-12-29',
  rates: { USD: 0.010706, EUR: 0.010029, GBP: 0.0083744, AED: 0.039319, AUD: 0.016456, CAD: 0.015374, SGD: 0.013923 },
}

const ZONES = {
  INR: ['Asia/Kolkata', 'Asia/Calcutta'],
  AED: ['Asia/Dubai'],
  SGD: ['Asia/Singapore'],
  GBP: ['Europe/London', 'Europe/Belfast', 'Europe/Jersey', 'Europe/Guernsey', 'Europe/Isle_of_Man'],
  CAD: ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Montreal', 'America/Moncton', 'America/Whitehorse', 'America/Iqaluit'],
  EUR: ['Amsterdam', 'Athens', 'Berlin', 'Bratislava', 'Brussels', 'Bucharest', 'Dublin', 'Helsinki', 'Lisbon', 'Ljubljana', 'Luxembourg', 'Madrid', 'Malta', 'Monaco', 'Paris', 'Riga', 'Rome', 'Sofia', 'Tallinn', 'Vienna', 'Vilnius', 'Zagreb'].map((city) => `Europe/${city}`).concat('Asia/Nicosia', 'Atlantic/Canary'),
}

// Guesses the visitor's currency from their device's time zone. Everywhere else sees US dollars.
export function currencyForTimeZone(zone = '') {
  if (zone.startsWith('Australia/')) return 'AUD'
  return Object.keys(ZONES).find((code) => ZONES[code].includes(zone)) ?? 'USD'
}

// Converted prices are rounded to the nearest 5, since they are a guide and not a quote.
export function formatPrice(rupees, currency, rates) {
  const amount = currency === 'INR' ? rupees : Math.round((rupees * rates[currency]) / 5) * 5
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}
