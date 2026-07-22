import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { NAV_ITEMS } from '@/lib/forex/nav'

const GROUP_ORDER = ['AI', 'Markets', 'Tools', 'Personal', 'Learning']

export default function ForexDashboardPage() {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Welcome to ForexAI 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
          Your all-in-one AI-powered forex trading companion — charts, AI analysis, tools,
          news, learning and journaling in one dashboard. Educational tool, not financial advice.
        </p>
      </div>

      {GROUP_ORDER.map((group) => (
        <section key={group} className="mb-8">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
            {group}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {NAV_ITEMS.filter((item) => item.group === group).map((item) => (
              <Link key={item.href} href={item.href}>
                <Card className="h-full hover:border-ring hover:shadow-sm transition-all cursor-pointer p-4 gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{item.emoji}</span>
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
