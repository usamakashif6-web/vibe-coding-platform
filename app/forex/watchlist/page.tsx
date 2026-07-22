'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PairSelect, fmt } from '@/components/forex/calculators/shared'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import { useFxRates } from '@/lib/forex/use-fx-rates'
import type { WatchlistItem } from '@/lib/forex/types'
import { Trash2 } from 'lucide-react'

export default function WatchlistPage() {
  const [items, setItems] = useLocalStorageState<WatchlistItem[]>('forex-watchlist', [])
  const [pair, setPair] = useState('EURUSD')
  const { priceOf, updatedAt } = useFxRates()

  function add() {
    if (items.some((i) => i.pair === pair)) return
    setItems([...items, { id: crypto.randomUUID(), pair, addedAt: new Date().toISOString() }])
  }

  function remove(id: string) {
    setItems(items.filter((i) => i.id !== id))
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <PageHeader emoji="❤️" title="Watchlist" description="Track your favorite pairs with live prices." />

      <Card className="mb-4">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <PairSelect value={pair} onChangeAction={setPair} />
          </div>
          <Button onClick={add}>Add</Button>
        </div>
      </Card>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">No pairs yet — add one above.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => {
            const price = priceOf(item.pair)
            return (
              <Card key={item.id} className="flex-row items-center justify-between py-3">
                <span className="font-medium text-sm">{item.pair.slice(0, 3)}/{item.pair.slice(3, 6)}</span>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm">{price !== undefined ? fmt(price, 5) : '…'}</span>
                  <Button variant="ghost" size="icon" onClick={() => remove(item.id)}>
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      )}
      {updatedAt && (
        <p className="text-xs text-muted-foreground mt-3">Rates updated {new Date(updatedAt).toLocaleTimeString()}</p>
      )}
    </div>
  )
}
