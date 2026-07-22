'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PairSelect, Field } from '@/components/forex/calculators/shared'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import type { FavoriteSetup } from '@/lib/forex/types'
import { Trash2, Plus } from 'lucide-react'

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H', 'Daily', 'Weekly']

export default function FavoritesPage() {
  const [setups, setSetups] = useLocalStorageState<FavoriteSetup[]>('forex-favorite-setups', [])
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [pair, setPair] = useState('EURUSD')
  const [direction, setDirection] = useState<'buy' | 'sell'>('buy')
  const [timeframe, setTimeframe] = useState('4H')
  const [description, setDescription] = useState('')

  function add() {
    if (!name.trim()) return
    setSetups([
      ...setups,
      {
        id: crypto.randomUUID(),
        name,
        pair,
        direction,
        timeframe,
        description,
        createdAt: new Date().toISOString(),
      },
    ])
    setName('')
    setDescription('')
    setShowForm(false)
  }

  function remove(id: string) {
    setSetups(setups.filter((s) => s.id !== id))
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <PageHeader emoji="⭐" title="Favorite Setups" description="Save and reuse your best-performing setups." />
        <Button size="sm" onClick={() => setShowForm((v) => !v)}>
          <Plus className="size-4" /> New
        </Button>
      </div>

      {showForm && (
        <Card className="mb-4">
          <Field label="Setup Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. London Breakout Retest" />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <PairSelect value={pair} onChangeAction={setPair} />
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Direction</label>
              <div className="grid grid-cols-2 gap-1 rounded-md bg-muted p-1">
                {(['buy', 'sell'] as const).map((d) => (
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
            <Field label="Timeframe">
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
              >
                {TIMEFRAMES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Description / Rules">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm min-h-20"
              placeholder="Entry trigger, stop loss rule, target rule…"
            />
          </Field>
          <Button onClick={add} className="w-full">Save Setup</Button>
        </Card>
      )}

      {setups.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">No saved setups yet.</p>
      ) : (
        <div className="space-y-2">
          {setups.map((s) => (
            <Card key={s.id} className="gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{s.name}</span>
                  <span className="text-xs text-muted-foreground">{s.pair} · {s.timeframe} · {s.direction}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => remove(s.id)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
              {s.description && <p className="text-sm text-muted-foreground">{s.description}</p>}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
