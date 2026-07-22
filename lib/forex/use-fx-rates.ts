'use client'

import useSWR from 'swr'

interface RatesResponse {
  rates: Record<string, number>
  updatedAt: string
}

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('Failed to load rates')
    return res.json() as Promise<RatesResponse>
  })

export function useFxRates() {
  const { data, error, isLoading } = useSWR<RatesResponse>('/api/forex/rates', fetcher, {
    refreshInterval: 30_000,
    revalidateOnFocus: false,
  })

  function priceOf(pair: string): number | undefined {
    if (!data?.rates) return undefined
    const base = pair.slice(0, 3)
    const quote = pair.slice(3, 6)
    const baseRate = data.rates[base]
    const quoteRate = data.rates[quote]
    if (!baseRate || !quoteRate) return undefined
    return quoteRate / baseRate
  }

  return { rates: data?.rates, updatedAt: data?.updatedAt, priceOf, isLoading, error }
}
