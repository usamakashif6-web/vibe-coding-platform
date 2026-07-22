'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { pipSize } from '@/lib/forex/pairs'
import { useFxRates } from '@/lib/forex/use-fx-rates'

export function ProfitCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [direction, setDirection] = useState<'buy' | 'sell'>('buy')
  const [entry, setEntry] = useState(1.085)
  const [exit, setExit] = useState(1.09)
  const [lots, setLots] = useState(1)
  const { rates } = useFxRates()

  const quote = pair.slice(3, 6)
  const pip = pipSize(pair)
  const units = lots * 100_000
  const diff = direction === 'buy' ? exit - entry : entry - exit
  const pips = diff / pip
  const profitQuote = diff * units

  let profitUsd: number | undefined
  if (quote === 'USD') profitUsd = profitQuote
  else if (rates?.[quote]) profitUsd = profitQuote / rates[quote]

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Direction</label>
          <div className="grid grid-cols-2 gap-1 rounded-md bg-muted p-1">
            {(['buy', 'sell'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDirection(d)}
                className={`rounded px-2 py-1.5 text-xs font-medium capitalize ${direction === d ? 'bg-background shadow-xs' : 'text-muted-foreground'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <NumberField label="Entry Price" value={entry} onChangeAction={setEntry} step="0.00001" />
        <NumberField label="Exit Price" value={exit} onChangeAction={setExit} step="0.00001" />
        <NumberField label="Lots" value={lots} onChangeAction={setLots} step="0.01" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Pips" value={`${pips >= 0 ? '+' : ''}${fmt(pips)}`} />
        <ResultCard
          label="Profit / Loss (USD)"
          value={profitUsd !== undefined ? `${profitUsd >= 0 ? '+' : ''}$${fmt(profitUsd)}` : 'Loading…'}
          highlight
          className={profitUsd !== undefined ? (profitUsd >= 0 ? 'border-emerald-500/50' : 'border-destructive/50') : ''}
        />
      </div>
    </Card>
  )
}
