'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { useFxRates } from '@/lib/forex/use-fx-rates'

export function MarginCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [lots, setLots] = useState(1)
  const [leverage, setLeverage] = useState(100)
  const { priceOf, rates } = useFxRates()

  const base = pair.slice(0, 3)
  const units = lots * 100_000
  const price = priceOf(pair)

  // Notional value in USD: units of base * price(base->USD)
  let notionalUsd: number | undefined
  if (base === 'USD') notionalUsd = units
  else if (rates?.[base]) notionalUsd = units / rates[base]

  const margin = notionalUsd !== undefined && leverage > 0 ? notionalUsd / leverage : undefined

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <NumberField label="Lots" value={lots} onChangeAction={setLots} step="0.01" />
        <NumberField label="Leverage (e.g. 100 = 1:100)" value={leverage} onChangeAction={setLeverage} step="1" />
        <ResultCard label="Live Price" value={price !== undefined ? fmt(price, 5) : 'Loading…'} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Notional Value (USD)" value={notionalUsd !== undefined ? `$${fmt(notionalUsd)}` : '—'} />
        <ResultCard label="Required Margin" value={margin !== undefined ? `$${fmt(margin)}` : '—'} highlight />
      </div>
    </Card>
  )
}
