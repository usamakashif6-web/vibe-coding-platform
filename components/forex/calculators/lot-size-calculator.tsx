'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt } from './shared'

export function LotSizeCalculator() {
  const [units, setUnits] = useState(100_000)

  const standard = units / 100_000
  const mini = units / 10_000
  const micro = units / 1_000

  return (
    <Card>
      <NumberField label="Units" value={units} onChangeAction={setUnits} step="1" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <ResultCard label="Standard Lots" value={fmt(standard, 3)} highlight />
        <ResultCard label="Mini Lots" value={fmt(mini, 2)} />
        <ResultCard label="Micro Lots" value={fmt(micro, 1)} />
      </div>
      <p className="text-xs text-muted-foreground">
        1 Standard lot = 100,000 units · 1 Mini lot = 10,000 units · 1 Micro lot = 1,000 units
      </p>
    </Card>
  )
}
