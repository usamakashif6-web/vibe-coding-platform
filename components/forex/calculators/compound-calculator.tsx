'use client'

import { useState, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt } from './shared'

export function CompoundCalculator() {
  const [startBalance, setStartBalance] = useState(1_000)
  const [monthlyReturnPct, setMonthlyReturnPct] = useState(8)
  const [months, setMonths] = useState(12)

  const rows = useMemo(() => {
    const out: { month: number; balance: number }[] = []
    let balance = startBalance
    for (let m = 1; m <= Math.min(months, 60); m++) {
      balance = balance * (1 + monthlyReturnPct / 100)
      out.push({ month: m, balance })
    }
    return out
  }, [startBalance, monthlyReturnPct, months])

  const finalBalance = rows.at(-1)?.balance ?? startBalance

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <NumberField label="Starting Balance ($)" value={startBalance} onChangeAction={setStartBalance} />
        <NumberField label="Monthly Return (%)" value={monthlyReturnPct} onChangeAction={setMonthlyReturnPct} step="0.1" />
        <NumberField label="Months" value={months} onChangeAction={setMonths} step="1" />
      </div>
      <ResultCard label="Projected Final Balance" value={`$${fmt(finalBalance)}`} highlight />
      <div className="max-h-56 overflow-y-auto rounded-md border border-border">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-muted">
            <tr>
              <th className="text-left px-3 py-1.5 font-medium">Month</th>
              <th className="text-right px-3 py-1.5 font-medium">Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.month} className="border-t border-border">
                <td className="px-3 py-1 font-mono">{r.month}</td>
                <td className="px-3 py-1 font-mono text-right">${fmt(r.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        Illustrative only — consistent monthly returns are not guaranteed in real trading.
      </p>
    </Card>
  )
}
