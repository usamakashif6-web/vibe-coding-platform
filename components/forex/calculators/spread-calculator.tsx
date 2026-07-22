'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { pipSize } from '@/lib/forex/pairs'

export function SpreadCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [bid, setBid] = useState(1.0848)
  const [ask, setAsk] = useState(1.0850)
  const [lots, setLots] = useState(1)

  const pip = pipSize(pair)
  const spreadPips = (ask - bid) / pip
  const spreadCostUsd = spreadPips * pip * lots * 100_000

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <NumberField label="Lots" value={lots} onChangeAction={setLots} step="0.01" />
        <NumberField label="Bid Price" value={bid} onChangeAction={setBid} step="0.00001" />
        <NumberField label="Ask Price" value={ask} onChangeAction={setAsk} step="0.00001" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Spread (pips)" value={fmt(spreadPips, 1)} highlight />
        <ResultCard label="≈ Cost in Quote Currency" value={fmt(spreadCostUsd)} />
      </div>
    </Card>
  )
}
