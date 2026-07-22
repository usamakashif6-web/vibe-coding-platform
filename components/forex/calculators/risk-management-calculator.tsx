'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt } from './shared'

export function RiskManagementCalculator() {
  const [balance, setBalance] = useState(10_000)
  const [riskPercent, setRiskPercent] = useState(1)
  const [winRate, setWinRate] = useState(50)
  const [rr, setRr] = useState(2)

  const riskAmount = balance * (riskPercent / 100)
  const expectancy = (winRate / 100) * rr - (1 - winRate / 100) * 1
  const maxConsecutiveLossesFor20pctDD = riskPercent > 0 ? Math.floor(20 / riskPercent) : 0

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NumberField label="Account Balance ($)" value={balance} onChangeAction={setBalance} />
        <NumberField label="Risk % per Trade" value={riskPercent} onChangeAction={setRiskPercent} step="0.1" />
        <NumberField label="Expected Win Rate (%)" value={winRate} onChangeAction={setWinRate} />
        <NumberField label="Avg Risk/Reward Ratio" value={rr} onChangeAction={setRr} step="0.1" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <ResultCard label="Risk Amount / Trade" value={`$${fmt(riskAmount)}`} highlight />
        <ResultCard
          label="Expectancy (R per trade)"
          value={`${expectancy >= 0 ? '+' : ''}${fmt(expectancy, 2)}R`}
        />
        <ResultCard
          label="Losing Streak to −20% Drawdown"
          value={`${maxConsecutiveLossesFor20pctDD} trades`}
        />
        <ResultCard label="Risk of Ruin Signal" value={expectancy > 0 ? 'Positive edge' : 'Negative edge'} />
      </div>
      <p className="text-xs text-muted-foreground">
        Expectancy = (Win% × RR) − Loss%. A positive number means the system is statistically
        profitable over a large enough sample size.
      </p>
    </Card>
  )
}
