'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { SIDEBAR_LINKS } from '@/lib/forex/nav'
import { ThemeToggle } from './theme-toggle'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ForexSidebar({
  mobileOpen,
  onCloseAction,
}: {
  mobileOpen: boolean
  onCloseAction: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onCloseAction}
        />
      )}
      <aside
        className={cn(
          'fixed z-50 inset-y-0 left-0 w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground flex flex-col transition-transform md:static md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-sidebar-border">
          <Link href="/forex" className="font-semibold tracking-tight text-sm flex items-center gap-2">
            <span className="text-lg">📈</span> ForexAI
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="md:hidden" onClick={onCloseAction} aria-label="Close menu">
              <X className="size-4" />
            </Button>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
          {SIDEBAR_LINKS.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseAction}
                className={cn(
                  'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
        <div className="px-4 py-3 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
          Educational tool — not financial advice.
        </div>
      </aside>
    </>
  )
}
