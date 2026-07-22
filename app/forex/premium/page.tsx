'use client'

import Link from 'next/link'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from '@/components/forex/theme-toggle'

const FEATURES = [
  {
    emoji: '🧑‍🏫',
    title: 'AI Coach',
    description: 'Ask the AI Trading Assistant to review your reasoning on any setup.',
    status: 'available' as const,
    href: '/forex/assistant',
  },
  {
    emoji: '🧭',
    title: 'AI Mentor',
    description: 'Get structured feedback and Q&A on strategy, powered by the same assistant.',
    status: 'available' as const,
    href: '/forex/assistant',
  },
  {
    emoji: '💡',
    title: 'AI Signal Explanation',
    description: 'Upload a chart and get a plain-English breakdown of the signal.',
    status: 'available' as const,
    href: '/forex/scanner',
  },
  {
    emoji: '🎙️',
    title: 'Voice Chat with AI',
    description: 'Talk to the assistant instead of typing.',
    status: 'soon' as const,
  },
  {
    emoji: '🌐',
    title: 'Multi-language',
    description: 'Interface and AI responses in additional languages.',
    status: 'soon' as const,
  },
  {
    emoji: '📴',
    title: 'Offline Course',
    description: 'Download lessons for offline study.',
    status: 'soon' as const,
  },
]

export default function PremiumPage() {
  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-4">
      <PageHeader emoji="💎" title="Premium Features" description="What's available now, and what's on the roadmap." />

      <Card className="flex-row items-center justify-between">
        <div>
          <p className="text-sm font-medium">🌙 Dark Mode</p>
          <p className="text-xs text-muted-foreground">Fully supported, switch anytime.</p>
        </div>
        <ThemeToggle />
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {FEATURES.map((f) => {
          const content = (
            <Card className={f.status === 'available' ? 'h-full hover:border-ring transition-colors cursor-pointer' : 'h-full opacity-70'}>
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{f.emoji} {f.title}</span>
                <Badge variant={f.status === 'available' ? 'default' : 'secondary'}>
                  {f.status === 'available' ? 'Available' : 'Coming Soon'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{f.description}</p>
            </Card>
          )
          return f.status === 'available' && f.href ? (
            <Link key={f.title} href={f.href}>{content}</Link>
          ) : (
            <div key={f.title}>{content}</div>
          )
        })}
      </div>
    </div>
  )
}
