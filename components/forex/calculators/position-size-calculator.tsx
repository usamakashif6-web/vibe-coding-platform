'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { pipSize } from '@/lib/forex/pairs'
import { useFxRates } from '@/lib/forex/use-fx-rates'

export function PositionSizeCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [balance, setBalance] = useState(10_000)
  const [riskPercent, setRiskPercent] = useState(1)
  const [stopLossPips, setStopLossPips] = useState(20)
  const { rates } = useFxRates()

  const quote = pair.slice(3, 6)
  const pip = pipSize(pair)
  const riskAmount = balance * (riskPercent / 100)

  // pip value per 1 standard lot (100,000 units) in USD
  const pipValueQuotePerLot = pip * 100_000
  let pipValueUsdPerLot: number | undefined
  if (quote === 'USD') pipValueUsdPerLot = pipValueQuotePerLot
  else if (rates?.[quote]) pipValueUsdPerLot = pipValueQuotePerLot / rates[quote]

  const lots =
    pipValueUsdPerLot && stopLossPips > 0
      ? riskAmount / (stopLossPips * pipValueUsdPerLot)
      : undefined

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <NumberField label="Account Balance ($)" value={balance} onChangeAction={setBalance} />
        <NumberField label="Risk % per Trade" value={riskPercent} onChangeAction={setRiskPercent} step="0.1" />
        <NumberField label="Stop Loss (pips)" value={stopLossPips} onChangeAction={setStopLossPips} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Amount at Risk" value={`$${fmt(riskAmount)}`} />
        <ResultCard
          label="Recommended Lot Size"
          value={lots !== undefined ? `${fmt(lots, 2)} lots` : 'Loading…'}
          highlight
        />
        <ResultCard
          label="≈ Units"
          value={lots !== undefined ? fmt(lots * 100_000, 0) : '—'}
        />
        <ResultCard
          label="Pip Value / Lot (USD)"
          value={pipValueUsdPerLot !== undefined ? `$${fmt(pipValueUsdPerLot)}` : '—'}
        />
      </div>
    </Card>
  )
}
