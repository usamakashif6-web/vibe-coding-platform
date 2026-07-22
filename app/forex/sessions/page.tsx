'use client'

import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MARKET_SESSIONS, isSessionOpen, sessionProgress } from '@/lib/forex/sessions'
import { cn } from '@/lib/utils'

export default function SessionsPage() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const utcHour = now?.getUTCHours() ?? 0
  const utcMinute = now?.getUTCMinutes() ?? 0

  const openSessions = MARKET_SESSIONS.filter((s) => isSessionOpen(s, utcHour))
  const overlap = openSessions.length >= 2

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <PageHeader emoji="⏰" title="Market Sessions" description="Sydney, Tokyo, London and New York trading hours." />

      <Card className="mb-4 text-center py-4">
        <p className="text-xs text-muted-foreground">Current Time (UTC)</p>
        <p className="text-2xl font-mono font-semibold">
          {now ? now.toUTCString().split(' ')[4] : '--:--:--'}
        </p>
        {overlap && (
          <Badge className="mt-2" variant="default">
            🔥 Session Overlap — {openSessions.map((s) => s.name).join(' + ')} (higher liquidity)
          </Badge>
        )}
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MARKET_SESSIONS.map((session) => {
          const open = isSessionOpen(session, utcHour)
          const progress = now ? sessionProgress(session, utcHour, utcMinute) : 0
          return (
            <Card key={session.name} className={cn('gap-2', open && 'border-emerald-500/50')}>
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{session.emoji} {session.name}</span>
                <Badge variant={open ? 'default' : 'secondary'}>{open ? 'Open' : 'Closed'}</Badge>
              </div>
              <p className="text-xs text-muted-foreground font-mono">
                {String(session.openUtc).padStart(2, '0')}:00 – {String(session.closeUtc).padStart(2, '0')}:00 UTC
              </p>
              {open && (
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
