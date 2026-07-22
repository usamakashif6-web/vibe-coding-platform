'use client'

import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { useCurrencyStrength } from '@/lib/forex/use-currency-strength'
import { cn } from '@/lib/utils'

export default function StrengthMeterPage() {
  const { strengths, isLoading } = useCurrencyStrength()

  const maxAbs = Math.max(1, ...strengths.map((s) => Math.abs(s.score)))

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <PageHeader
        emoji="🌍"
        title="Currency Strength Meter"
        description="Live relative strength across the majors, measured since today's UTC open."
      />

      <Card>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading live rates…</p>
        ) : (
          <div className="space-y-3">
            {strengths.map((s) => (
              <div key={s.currency} className="flex items-center gap-3">
                <span className="w-10 text-sm font-medium">{s.currency}</span>
                <div className="flex-1 h-5 rounded-full bg-muted relative overflow-hidden">
                  <div className="absolute inset-y-0 left-1/2 w-px bg-border" />
                  <div
                    className={cn(
                      'absolute inset-y-0 rounded-full',
                      s.score >= 0 ? 'bg-emerald-500 left-1/2' : 'bg-destructive right-1/2'
                    )}
                    style={{ width: `${(Math.abs(s.score) / maxAbs) * 50}%` }}
                  />
                </div>
                <span className={cn('w-16 text-right text-xs font-mono', s.score >= 0 ? 'text-emerald-500' : 'text-destructive')}>
                  {s.score >= 0 ? '+' : ''}{s.score.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
      <p className="text-xs text-muted-foreground mt-3">
        Score = average cross-rate change vs the other 7 majors since 00:00 UTC today. Resets daily.
      </p>
    </div>
  )
}
