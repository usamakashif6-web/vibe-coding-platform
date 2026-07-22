'use client'

import { Suspense, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTheme } from 'next-themes'
import { PageHeader } from '@/components/forex/page-header'
import { SimpleTabs } from '@/components/forex/simple-tabs'
import { TradingViewEmbed } from '@/components/forex/tradingview-embed'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CURRENCIES } from '@/lib/forex/pairs'
import { cn } from '@/lib/utils'

const TABS = [
  { value: 'news', label: '📰 Live Forex News' },
  { value: 'calendar', label: '📅 Economic Calendar' },
  { value: 'alerts', label: '🚨 High Impact Alerts' },
]

const HIGH_IMPACT_KEYWORDS = ['CPI', 'NFP', 'FOMC', 'Interest Rates', 'Gold News', 'USD News', 'EUR News', 'GBP News']

function NewsPageInner() {
  const searchParams = useSearchParams()
  const [tab, setTab] = useState(searchParams.get('tab') ?? 'news')
  const [currencies, setCurrencies] = useState<string[]>(['USD', 'EUR', 'GBP'])
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === 'light' ? 'light' : 'dark'

  function toggleCurrency(c: string) {
    setCurrencies((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
  }

  const currencyFilter = useMemo(() => currencies.join(','), [currencies])

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <PageHeader emoji="📰" title="News & Economic Calendar" description="Stay on top of what's moving the market." />
      <SimpleTabs tabs={TABS} value={tab} onChangeAction={setTab} className="mb-4" />

      {tab === 'news' && (
        <Card className="p-0 overflow-hidden">
          <TradingViewEmbed
            scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-timeline.js"
            height={600}
            config={{
              feedMode: 'market',
              market: 'forex',
              isTransparent: false,
              displayMode: 'regular',
              width: '100%',
              height: 600,
              colorTheme: theme,
              locale: 'en',
            }}
          />
        </Card>
      )}

      {tab === 'calendar' && (
        <Card className="p-0 overflow-hidden">
          <TradingViewEmbed
            scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-events.js"
            height={600}
            config={{
              colorTheme: theme,
              isTransparent: false,
              width: '100%',
              height: 600,
              locale: 'en',
              importanceFilter: '-1,0,1',
              countryFilter: 'us,eu,gb,jp,ch,ca,au,nz',
            }}
          />
        </Card>
      )}

      {tab === 'alerts' && (
        <div className="space-y-4">
          <Card>
            <p className="text-sm font-medium">Filter high-impact events by currency</p>
            <div className="flex flex-wrap gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCurrency(c)}
                  className={cn(
                    'text-xs rounded-full px-3 py-1 border transition-colors',
                    currencies.includes(c)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border text-muted-foreground hover:border-ring'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {HIGH_IMPACT_KEYWORDS.map((k) => (
                <Badge key={k} variant="secondary">{k}</Badge>
              ))}
            </div>
          </Card>
          <Card className="p-0 overflow-hidden">
            <TradingViewEmbed
              scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-events.js"
              height={600}
              config={{
                colorTheme: theme,
                isTransparent: false,
                width: '100%',
                height: 600,
                locale: 'en',
                importanceFilter: '1',
                currencyFilter,
              }}
            />
          </Card>
        </div>
      )}
    </div>
  )
}

export default function NewsPage() {
  return (
    <Suspense fallback={null}>
      <NewsPageInner />
    </Suspense>
  )
}
