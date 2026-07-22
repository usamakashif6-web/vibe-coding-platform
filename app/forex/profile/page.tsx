'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { NumberField, fmt } from '@/components/forex/calculators/shared'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import { useCourseProgress } from '@/lib/forex/use-course-progress'
import { COURSES } from '@/lib/forex/courses'
import type { JournalEntry } from '@/lib/forex/types'
import { Button } from '@/components/ui/button'

interface GoalTargets {
  daily: number
  weekly: number
  monthly: number
}

function startOf(period: 'day' | 'week' | 'month', now: Date) {
  const d = new Date(now)
  if (period === 'day') {
    d.setHours(0, 0, 0, 0)
  } else if (period === 'week') {
    const day = d.getDay()
    const diff = (day + 6) % 7 // Monday start
    d.setDate(d.getDate() - diff)
    d.setHours(0, 0, 0, 0)
  } else {
    d.setDate(1)
    d.setHours(0, 0, 0, 0)
  }
  return d
}

export default function ProfilePage() {
  const [entries] = useLocalStorageState<JournalEntry[]>('forex-journal', [])
  const [traderName] = useLocalStorageState('forex-trader-name', '')
  const [goals, setGoals] = useLocalStorageState<GoalTargets>('forex-goals', { daily: 1, weekly: 5, monthly: 20 })
  const { completedCount, certificates } = useCourseProgress()

  const stats = useMemo(() => {
    const closed = entries.filter((e) => e.result === 'win' || e.result === 'loss')
    const wins = closed.filter((e) => e.result === 'win').length
    const winRate = closed.length ? (wins / closed.length) * 100 : 0

    const now = new Date()
    const dayStart = startOf('day', now)
    const weekStart = startOf('week', now)
    const monthStart = startOf('month', now)

    const count = (start: Date) => entries.filter((e) => new Date(e.date) >= start).length

    return {
      winRate,
      totalTrades: entries.length,
      daily: count(dayStart),
      weekly: count(weekStart),
      monthly: count(monthStart),
    }
  }, [entries])

  const totalLessons = COURSES.reduce((sum, c) => sum + c.lessons.length, 0)
  const doneLessons = COURSES.reduce((sum, c) => sum + completedCount(c.id), 0)
  const overallProgress = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-4">
      <PageHeader emoji="👤" title="Profile" description={traderName ? `Welcome back, ${traderName}.` : 'Your trading progress at a glance.'} />

      <div className="grid grid-cols-2 gap-3">
        <Card className="items-center text-center py-4 gap-0">
          <p className="text-2xl font-bold">{fmt(stats.winRate, 1)}%</p>
          <p className="text-xs text-muted-foreground">Win Rate</p>
        </Card>
        <Card className="items-center text-center py-4 gap-0">
          <p className="text-2xl font-bold">{overallProgress}%</p>
          <p className="text-xs text-muted-foreground">Course Progress</p>
        </Card>
      </div>

      <Card>
        <p className="text-sm font-medium mb-1">Trading Goals</p>
        <div className="grid grid-cols-3 gap-3">
          {(['daily', 'weekly', 'monthly'] as const).map((period) => (
            <div key={period} className="space-y-1">
              <NumberField
                label={`${period[0].toUpperCase()}${period.slice(1)} target (trades)`}
                value={goals[period]}
                onChangeAction={(v) => setGoals({ ...goals, [period]: v })}
                step="1"
              />
              <p className="text-xs text-muted-foreground text-center">
                {stats[period]}/{goals[period]} logged
              </p>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${goals[period] ? Math.min(100, (stats[period] / goals[period]) * 100) : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex-row items-center justify-between">
        <div>
          <p className="text-sm font-medium">Trading Journal</p>
          <p className="text-xs text-muted-foreground">{stats.totalTrades} trades logged</p>
        </div>
        <Link href="/forex/journal">
          <Button variant="outline" size="sm">Open Journal</Button>
        </Link>
      </Card>

      <Card>
        <p className="text-sm font-medium mb-2">🎓 Certificates ({certificates.length})</p>
        {certificates.length === 0 ? (
          <p className="text-xs text-muted-foreground">Complete a course quiz to earn your first certificate.</p>
        ) : (
          <div className="space-y-1.5">
            {certificates.map((c) => (
              <div key={c.courseId} className="flex items-center justify-between text-sm">
                <span>{c.courseTitle}</span>
                <span className="text-xs text-muted-foreground">{c.score}% · {new Date(c.earnedAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
