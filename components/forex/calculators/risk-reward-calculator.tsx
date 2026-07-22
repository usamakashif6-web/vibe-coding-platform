'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, PairSelect, ResultCard, fmt } from './shared'
import { pipSize } from '@/lib/forex/pairs'

export function RiskRewardCalculator() {
  const [pair, setPair] = useState('EURUSD')
  const [entry, setEntry] = useState(1.085)
  const [stopLoss, setStopLoss] = useState(1.08)
  const [takeProfit, setTakeProfit] = useState(1.095)

  const pip = pipSize(pair)
  const riskPips = Math.abs(entry - stopLoss) / pip
  const rewardPips = Math.abs(takeProfit - entry) / pip
  const ratio = riskPips > 0 ? rewardPips / riskPips : 0

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PairSelect value={pair} onChangeAction={setPair} />
        <NumberField label="Entry Price" value={entry} onChangeAction={setEntry} step="0.00001" />
        <NumberField label="Stop Loss" value={stopLoss} onChangeAction={setStopLoss} step="0.00001" />
        <NumberField label="Take Profit" value={takeProfit} onChangeAction={setTakeProfit} step="0.00001" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Risk (pips)" value={fmt(riskPips)} />
        <ResultCard label="Reward (pips)" value={fmt(rewardPips)} />
        <ResultCard
          label="Risk/Reward Ratio"
          value={`1 : ${fmt(ratio, 2)}`}
          highlight
          className={ratio >= 2 ? 'border-emerald-500/50' : ratio < 1 ? 'border-destructive/50' : ''}
        />
        <ResultCard label="Meets 1:2 Minimum?" value={ratio >= 2 ? '✅ Yes' : '❌ No'} />
      </div>
    </Card>
  )
}
