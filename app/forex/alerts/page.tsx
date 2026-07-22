'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PairSelect, NumberField, fmt } from '@/components/forex/calculators/shared'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import { useFxRates } from '@/lib/forex/use-fx-rates'
import type { PriceAlert } from '@/lib/forex/types'
import { Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function AlertsPage() {
  const [alerts, setAlerts] = useLocalStorageState<PriceAlert[]>('forex-price-alerts', [])
  const [pair, setPair] = useState('EURUSD')
  const [target, setTarget] = useState(1.09)
  const [direction, setDirection] = useState<'above' | 'below'>('above')
  const { priceOf, updatedAt } = useFxRates()

  useEffect(() => {
    let changed = false
    const next = alerts.map((a) => {
      if (a.triggered) return a
      const price = priceOf(a.pair)
      if (price === undefined) return a
      const hit = a.direction === 'above' ? price >= a.targetPrice : price <= a.targetPrice
      if (hit) {
        changed = true
        toast.success(`${a.pair} hit ${a.direction} ${a.targetPrice}`, {
          description: `Current price: ${fmt(price, 5)}`,
        })
        return { ...a, triggered: true }
      }
      return a
    })
    if (changed) setAlerts(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatedAt])

  function add() {
    setAlerts([
      ...alerts,
      {
        id: crypto.randomUUID(),
        pair,
        targetPrice: target,
        direction,
        createdAt: new Date().toISOString(),
        triggered: false,
      },
    ])
  }

  function remove(id: string) {
    setAlerts(alerts.filter((a) => a.id !== id))
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <PageHeader emoji="🔔" title="Price Alerts" description="Get notified in-app when price hits your level." />

      <Card className="mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <PairSelect value={pair} onChangeAction={setPair} />
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Direction</label>
            <div className="grid grid-cols-2 gap-1 rounded-md bg-muted p-1">
              {(['above', 'below'] as const).map((d) => (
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
          <NumberField label="Target Price" value={target} onChangeAction={setTarget} step="0.00001" />
        </div>
        <Button onClick={add} className="w-full">Create Alert</Button>
      </Card>

      {alerts.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">No alerts yet.</p>
      ) : (
        <div className="space-y-2">
          {alerts.map((a) => (
            <Card key={a.id} className="flex-row items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{a.pair}</span>
                <span className="text-xs text-muted-foreground">{a.direction} {a.targetPrice}</span>
                <Badge variant={a.triggered ? 'default' : 'secondary'} className={cn(a.triggered && 'bg-emerald-600')}>
                  {a.triggered ? 'Triggered' : 'Watching'}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" onClick={() => remove(a.id)}>
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </Card>
          ))}
        </div>
      )}
      <p className="text-xs text-muted-foreground mt-3">
        Alerts are checked while this page is open, refreshing with live rates every 30s.
      </p>
    </div>
  )
}
