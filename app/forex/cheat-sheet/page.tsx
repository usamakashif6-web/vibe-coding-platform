'use client'

import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import type { CheatSheetState } from '@/lib/forex/types'
import { cn } from '@/lib/utils'

const CHECKLIST: { key: keyof CheatSheetState; label: string }[] = [
  { key: 'trendCheck', label: 'Trend Check — higher timeframe direction confirmed' },
  { key: 'ema200', label: 'EMA 200 — price aligned with the trend filter' },
  { key: 'rsi', label: 'RSI — not extreme against your direction' },
  { key: 'marketStructure', label: 'Market Structure — clear BOS / no conflicting CHOCH' },
  { key: 'liquidity', label: 'Liquidity — key liquidity levels identified' },
  { key: 'newsCheck', label: 'News Check — no major red-folder news imminent' },
  { key: 'riskReward', label: 'Risk/Reward ≥ 1:2' },
  { key: 'stopLossSet', label: 'Stop Loss Set — placed beyond invalidation' },
  { key: 'lotSize', label: 'Lot Size — sized to your risk %' },
  { key: 'confidenceScore', label: 'Confidence Score — you would take this setup twice in a row' },
]

const DEFAULT_STATE: CheatSheetState = {
  trendCheck: false,
  ema200: false,
  rsi: false,
  marketStructure: false,
  liquidity: false,
  newsCheck: false,
  riskReward: false,
  stopLossSet: false,
  lotSize: false,
  confidenceScore: false,
}

export default function CheatSheetPage() {
  const [state, setState] = useLocalStorageState<CheatSheetState>('forex-cheat-sheet', DEFAULT_STATE)

  const checkedCount = Object.values(state).filter(Boolean).length
  const total = CHECKLIST.length
  const allChecked = checkedCount === total

  function toggle(key: keyof CheatSheetState) {
    setState((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function reset() {
    setState(DEFAULT_STATE)
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <PageHeader emoji="📋" title="Pre-Trade Cheat Sheet" description="Run through this checklist before every trade." />

      <Card className="mb-4">
        <div className="space-y-3">
          {CHECKLIST.map((item) => (
            <label key={item.key} className="flex items-center gap-3 cursor-pointer">
              <Checkbox checked={state[item.key]} onCheckedChange={() => toggle(item.key)} />
              <span className={cn('text-sm', state[item.key] && 'line-through text-muted-foreground')}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </Card>

      <Card
        className={cn(
          'items-center text-center py-6',
          allChecked ? 'border-emerald-500/60 bg-emerald-500/10' : 'border-border'
        )}
      >
        <p className="text-3xl font-bold">{checkedCount}/{total}</p>
        <p className={cn('text-lg font-semibold mt-1', allChecked ? 'text-emerald-500' : 'text-destructive')}>
          {allChecked ? '✅ Trade Allowed' : '⛔ Avoid Trade'}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {allChecked
            ? 'All checks passed. Confirm your risk management before you execute.'
            : `Complete all ${total} checks before taking this trade.`}
        </p>
        <Button variant="outline" size="sm" onClick={reset} className="mt-3">
          Reset Checklist
        </Button>
      </Card>
    </div>
  )
}
