'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { PageHeader } from '@/components/forex/page-header'
import { TradingViewEmbed } from '@/components/forex/tradingview-embed'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ALL_PAIRS } from '@/lib/forex/pairs'
import { Card } from '@/components/ui/card'

export default function ChartPage() {
  const [pair, setPair] = useState('EURUSD')
  const { resolvedTheme } = useTheme()

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <PageHeader emoji="📈" title="Live Trading Chart" description="Real-time interactive candlestick chart." />
        <Select value={pair} onValueChange={setPair}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ALL_PAIRS.map((p) => (
              <SelectItem key={p} value={p}>{p.slice(0, 3)}/{p.slice(3, 6)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Card className="p-0 overflow-hidden">
        <TradingViewEmbed
          scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"
          height={620}
          config={{
            autosize: true,
            symbol: `FX:${pair}`,
            interval: '60',
            timezone: 'Etc/UTC',
            theme: resolvedTheme === 'light' ? 'light' : 'dark',
            style: '1',
            locale: 'en',
            enable_publishing: false,
            allow_symbol_change: true,
            support_host: 'https://www.tradingview.com',
          }}
        />
      </Card>
    </div>
  )
}
