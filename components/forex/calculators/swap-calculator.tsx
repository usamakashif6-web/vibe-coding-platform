'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt } from './shared'

export function SwapCalculator() {
  const [lots, setLots] = useState(1)
  const [swapRatePerLot, setSwapRatePerLot] = useState(-6.5)
  const [nights, setNights] = useState(5)
  const [tripleSwapWednesday, setTripleSwapWednesday] = useState(true)

  const effectiveNights = tripleSwapWednesday ? nights + 2 : nights
  const totalSwap = swapRatePerLot * lots * effectiveNights

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NumberField label="Lots" value={lots} onChangeAction={setLots} step="0.01" />
        <NumberField
          label="Swap Rate / Lot / Night ($)"
          value={swapRatePerLot}
          onChangeAction={setSwapRatePerLot}
          step="0.1"
        />
        <NumberField label="Nights Held" value={nights} onChangeAction={setNights} step="1" />
        <div className="flex items-end gap-2 pb-1.5">
          <input
            id="triple-swap"
            type="checkbox"
            checked={tripleSwapWednesday}
            onChange={(e) => setTripleSwapWednesday(e.target.checked)}
            className="size-4"
          />
          <label htmlFor="triple-swap" className="text-xs text-muted-foreground">
            Include triple swap (Wed rollover, +2 nights)
          </label>
        </div>
      </div>
      <ResultCard
        label="Total Swap Cost"
        value={`${totalSwap >= 0 ? '+' : ''}$${fmt(totalSwap)}`}
        highlight
        className={totalSwap >= 0 ? 'border-emerald-500/50' : 'border-destructive/50'}
      />
      <p className="text-xs text-muted-foreground">
        Enter your broker&apos;s published swap rate (visible in their contract specifications) — actual rates vary by broker and change daily.
      </p>
    </Card>
  )
}
