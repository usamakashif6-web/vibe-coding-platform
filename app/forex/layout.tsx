import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/forex/theme-provider'
import { ForexShell } from '@/components/forex/shell'

export const metadata: Metadata = {
  title: 'ForexAI — AI-Powered Forex Trading Companion',
  description:
    'Live charts, AI chart analysis, trading tools, news, journal and a complete forex course in one dashboard.',
}

export default function ForexLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <ForexShell>{children}</ForexShell>
    </ThemeProvider>
  )
}
