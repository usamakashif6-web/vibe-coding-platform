'use client'

import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PairSelect, NumberField, Field, fmt } from '@/components/forex/calculators/shared'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import type { JournalEntry } from '@/lib/forex/types'
import { Trash2, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const RESULTS: JournalEntry['result'][] = ['win', 'loss', 'breakeven', 'open']

function emptyEntry(): Omit<JournalEntry, 'id'> {
  return {
    date: new Date().toISOString().slice(0, 10),
    pair: 'EURUSD',
    direction: 'buy',
    entry: 0,
    stopLoss: 0,
    takeProfit: 0,
    lotSize: 0.1,
    result: 'open',
    pnl: 0,
    notes: '',
  }
}

export default function JournalPage() {
  const [entries, setEntries] = useLocalStorageState<JournalEntry[]>('forex-journal', [])
  const [showForm, setShowForm] = useState(false)
  const [draft, setDraft] = useState<Omit<JournalEntry, 'id'>>(emptyEntry())

  const stats = useMemo(() => {
    const closed = entries.filter((e) => e.result === 'win' || e.result === 'loss')
    const wins = closed.filter((e) => e.result === 'win').length
    const winRate = closed.length ? (wins / closed.length) * 100 : 0
    const totalPnl = entries.reduce((sum, e) => sum + (Number.isFinite(e.pnl) ? e.pnl : 0), 0)
    return { total: entries.length, winRate, totalPnl, closed: closed.length }
  }, [entries])

  function add() {
    setEntries([{ id: crypto.randomUUID(), ...draft }, ...entries])
    setDraft(emptyEntry())
    setShowForm(false)
  }

  function remove(id: string) {
    setEntries(entries.filter((e) => e.id !== id))
  }

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <PageHeader emoji="📝" title="Trading Journal" description="Log every trade and track your real edge." />
        <Button size="sm" onClick={() => setShowForm((v) => !v)}>
          <Plus className="size-4" /> Log Trade
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <Card className="items-center text-center py-3 gap-0">
          <p className="text-xl font-bold">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Trades</p>
        </Card>
        <Card className="items-center text-center py-3 gap-0">
          <p className="text-xl font-bold">{fmt(stats.winRate, 1)}%</p>
          <p className="text-xs text-muted-foreground">Win Rate ({stats.closed} closed)</p>
        </Card>
        <Card className={cn('items-center text-center py-3 gap-0', stats.totalPnl >= 0 ? 'border-emerald-500/50' : 'border-destructive/50')}>
          <p className={cn('text-xl font-bold', stats.totalPnl >= 0 ? 'text-emerald-500' : 'text-destructive')}>
            {stats.totalPnl >= 0 ? '+' : ''}${fmt(stats.totalPnl)}
          </p>
          <p className="text-xs text-muted-foreground">Total P&L</p>
        </Card>
      </div>

      {showForm && (
        <Card className="mb-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Field label="Date">
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
              />
            </Field>
            <PairSelect value={draft.pair} onChangeAction={(pair) => setDraft({ ...draft, pair })} />
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Direction</label>
              <div className="grid grid-cols-2 gap-1 rounded-md bg-muted p-1">
                {(['buy', 'sell'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDraft({ ...draft, direction: d })}
                    className={`rounded px-2 py-1.5 text-xs font-medium capitalize ${draft.direction === d ? 'bg-background shadow-xs' : 'text-muted-foreground'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <NumberField label="Entry" value={draft.entry} onChangeAction={(v) => setDraft({ ...draft, entry: v })} step="0.00001" />
            <NumberField label="Stop Loss" value={draft.stopLoss} onChangeAction={(v) => setDraft({ ...draft, stopLoss: v })} step="0.00001" />
            <NumberField label="Take Profit" value={draft.takeProfit} onChangeAction={(v) => setDraft({ ...draft, takeProfit: v })} step="0.00001" />
            <NumberField label="Lot Size" value={draft.lotSize} onChangeAction={(v) => setDraft({ ...draft, lotSize: v })} step="0.01" />
            <NumberField label="P&L ($)" value={draft.pnl} onChangeAction={(v) => setDraft({ ...draft, pnl: v })} step="0.01" />
            <Field label="Result">
              <select
                value={draft.result}
                onChange={(e) => setDraft({ ...draft, result: e.target.value as JournalEntry['result'] })}
                className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm capitalize"
              >
                {RESULTS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Notes">
            <textarea
              value={draft.notes}
              onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm min-h-16"
              placeholder="What went well, what to improve…"
            />
          </Field>
          <Button onClick={add} className="w-full">Save Trade</Button>
        </Card>
      )}

      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">No trades logged yet.</p>
      ) : (
        <div className="space-y-2">
          {entries.map((e) => (
            <Card key={e.id} className="gap-1.5">
              <div className="flex items-center justify-between flex-wrap gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{e.pair}</span>
                  <Badge variant="outline" className="capitalize">{e.direction}</Badge>
                  <Badge
                    variant={e.result === 'win' ? 'default' : e.result === 'loss' ? 'destructive' : 'secondary'}
                    className={cn('capitalize', e.result === 'win' && 'bg-emerald-600')}
                  >
                    {e.result}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{e.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn('font-mono text-sm', e.pnl >= 0 ? 'text-emerald-500' : 'text-destructive')}>
                    {e.pnl >= 0 ? '+' : ''}${fmt(e.pnl)}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => remove(e.id)}>
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground font-mono">
                Entry {e.entry} · SL {e.stopLoss} · TP {e.takeProfit} · {e.lotSize} lots
              </p>
              {e.notes && <p className="text-sm">{e.notes}</p>}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
