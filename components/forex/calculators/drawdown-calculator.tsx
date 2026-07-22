'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt } from './shared'

export function DrawdownCalculator() {
  const [startBalance, setStartBalance] = useState(10_000)
  const [currentBalance, setCurrentBalance] = useState(8_500)

  const drawdownPct = ((startBalance - currentBalance) / startBalance) * 100
  const gainToRecoverPct = currentBalance > 0 ? ((startBalance - currentBalance) / currentBalance) * 100 : 0

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NumberField label="Starting / Peak Balance ($)" value={startBalance} onChangeAction={setStartBalance} />
        <NumberField label="Current Balance ($)" value={currentBalance} onChangeAction={setCurrentBalance} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard
          label="Drawdown"
          value={`${fmt(drawdownPct, 2)}%`}
          highlight
          className={drawdownPct > 20 ? 'border-destructive/50' : ''}
        />
        <ResultCard label="Gain Needed to Recover" value={`${fmt(gainToRecoverPct, 2)}%`} />
      </div>
      <p className="text-xs text-muted-foreground">
        Drawdown compounds asymmetrically — a 50% loss requires a 100% gain just to break even.
      </p>
    </Card>
  )
}
