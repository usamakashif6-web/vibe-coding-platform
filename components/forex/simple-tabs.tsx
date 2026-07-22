'use client'

import { cn } from '@/lib/utils'

export interface TabDef {
  value: string
  label: string
}

export function SimpleTabs({
  tabs,
  value,
  onChangeAction,
  className,
}: {
  tabs: TabDef[]
  value: string
  onChangeAction: (value: string) => void
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap gap-1 rounded-lg bg-muted p-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChangeAction(tab.value)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap',
            value === tab.value
              ? 'bg-background text-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
