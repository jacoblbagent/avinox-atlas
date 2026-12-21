export const MARKET_OPTIONS = [
  { value: 'all', label: 'Best available price' },
  { value: 'US', label: 'United States' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'EU', label: 'Europe' },
]

const MARKET_ORDER = ['US', 'GB', 'DE', 'IT', 'ES', 'FR']
const EU_MARKETS = ['DE', 'IT', 'ES', 'FR']

const MARKET_NAMES = {
  US: 'United States',
  GB: 'United Kingdom',
  DE: 'Germany',
  IT: 'Italy',
  ES: 'Spain',
  FR: 'France',
}

export function priceFor(bike, market = 'all') {
  const order = market === 'all'
    ? MARKET_ORDER
    : market === 'EU'
      ? EU_MARKETS
      : [market]

  for (const code of order) {
    if (bike.prices[code]) {
      return { ...bike.prices[code], market: code }
    }
  }
  return null
}

export function allPrices(bike) {
  return MARKET_ORDER
    .filter((code) => bike.prices[code])
    .map((code) => ({ ...bike.prices[code], market: code }))
}

export function marketName(code) {
  return MARKET_NAMES[code] || code
}

export function formatPrice(price) {
  if (!price) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: price.currency,
    maximumFractionDigits: 0,
  }).format(price.amount)
}