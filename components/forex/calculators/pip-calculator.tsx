'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { pipSize } from '@/lib/forex/pairs'
import { useFxRates } from '@/lib/forex/use-fx-rates'

const LOT_UNITS = { Standard: 100_000, Mini: 10_000, Micro: 1_000 }

export function PipCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [lotType, setLotType] = useState<keyof typeof LOT_UNITS>('Standard')
  const [lots, setLots] = useState(1)
  const { rates } = useFxRates()

  const units = LOT_UNITS[lotType] * lots
  const pip = pipSize(pair)
  const quote = pair.slice(3, 6)
  const pipValueQuote = pip * units

  let pipValueUsd: number | undefined
  if (quote === 'USD') pipValueUsd = pipValueQuote
  else if (rates?.[quote]) pipValueUsd = pipValueQuote / rates[quote]

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Lot Type</label>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-muted p-1">
            {(Object.keys(LOT_UNITS) as (keyof typeof LOT_UNITS)[]).map((t) => (
              <button
                key={t}
                onClick={() => setLotType(t)}
                type="button"
                className={`rounded px-2 py-1.5 text-xs font-medium ${lotType === t ? 'bg-background shadow-xs' : 'text-muted-foreground'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <NumberField label="Number of Lots" value={lots} onChangeAction={setLots} step="0.01" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label={`Pip Value (${quote})`} value={fmt(pipValueQuote)} />
        <ResultCard
          label="Pip Value (USD)"
          value={pipValueUsd !== undefined ? `$${fmt(pipValueUsd)}` : 'Loading…'}
          highlight
        />
        <ResultCard label="Pip Size" value={pip.toString()} />
        <ResultCard label="Units Traded" value={fmt(units, 0)} />
      </div>
    </Card>
  )
}
