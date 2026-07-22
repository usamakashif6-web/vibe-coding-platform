export const MAJOR_PAIRS = [
  'EURUSD',
  'GBPUSD',
  'USDJPY',
  'USDCHF',
  'USDCAD',
  'AUDUSD',
  'NZDUSD',
] as const

export const MINOR_PAIRS = [
  'EURGBP',
  'EURJPY',
  'GBPJPY',
  'EURAUD',
  'EURCHF',
  'AUDJPY',
  'GBPCAD',
  'NZDJPY',
] as const

export const ALL_PAIRS = [...MAJOR_PAIRS, ...MINOR_PAIRS] as const

export const CURRENCIES = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'CHF',
  'CAD',
  'AUD',
  'NZD',
] as const

export function pairToBaseQuote(pair: string): { base: string; quote: string } {
  return { base: pair.slice(0, 3), quote: pair.slice(3, 6) }
}

export function isJpyPair(pair: string) {
  return pair.endsWith('JPY')
}

/** Pip size in price terms (0.01 for JPY pairs, 0.0001 otherwise). */
export function pipSize(pair: string) {
  return isJpyPair(pair) ? 0.01 : 0.0001
}
