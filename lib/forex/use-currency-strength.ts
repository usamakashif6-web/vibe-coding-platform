'use client'

import { useEffect, useState } from 'react'
import { useFxRates } from './use-fx-rates'
import { CURRENCIES } from './pairs'

interface StrengthEntry {
  currency: string
  score: number
}

function todayKeyUtc() {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Computes an intraday relative strength score per currency by comparing
 * each currency's cross rate against every other major to a baseline
 * snapshot captured at the start of the current UTC day (stored locally).
 */
export function useCurrencyStrength() {
  const { rates, isLoading } = useFxRates()
  const [baseline, setBaseline] = useState<Record<string, number> | null>(null)

  useEffect(() => {
    if (!rates) return
    const key = `forex-strength-baseline-${todayKeyUtc()}`
    try {
      const stored = localStorage.getItem(key)
      if (stored) {
        setBaseline(JSON.parse(stored))
      } else {
        localStorage.setItem(key, JSON.stringify(rates))
        setBaseline(rates)
      }
    } catch {
      setBaseline(rates)
    }
  }, [rates])

  if (!rates || !baseline) {
    return { strengths: [] as StrengthEntry[], isLoading: true }
  }

  const strengths: StrengthEntry[] = CURRENCIES.map((c) => {
    const changes = CURRENCIES.filter((d) => d !== c).map((d) => {
      const now = rates[d] / rates[c]
      const then = baseline[d] / baseline[c]
      return ((now - then) / then) * 100
    })
    const score = changes.reduce((a, b) => a + b, 0) / changes.length
    return { currency: c, score }
  }).sort((a, b) => b.score - a.score)

  return { strengths, isLoading }
}
