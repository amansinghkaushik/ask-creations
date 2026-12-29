// Exchange rates from Indian rupees, for the currency switcher.
// The source publishes rates once a day; Vercel caches the answer for an hour.
const CURRENCIES = ['USD', 'EUR', 'GBP', 'AED', 'AUD', 'CAD', 'SGD']
const SOURCE = `https://api.frankfurter.dev/v2/rates?base=INR&quotes=${CURRENCIES.join(',')}`

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const response = await fetch(SOURCE, { signal: AbortSignal.timeout(5000) })
    if (!response.ok) throw new Error(`Rates source answered ${response.status}`)

    const rows = await response.json()
    const rates = Object.fromEntries(rows.map(({ quote, rate }) => [quote, rate]))
    if (!CURRENCIES.every((code) => Number.isFinite(rates[code]) && rates[code] > 0)) {
      throw new Error('Rates source left out a currency')
    }

    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400')
    return res.status(200).json({ date: rows[0].date, rates })
  } catch (err) {
    console.error('Exchange rates error:', err)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ error: 'Rates unavailable' })
  }
}
