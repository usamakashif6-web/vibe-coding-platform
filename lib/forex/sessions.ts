export interface MarketSession {
  name: string
  emoji: string
  /** Open/close hour in UTC, 0-24. Close < open means it wraps past midnight UTC. */
  openUtc: number
  closeUtc: number
}

export const MARKET_SESSIONS: MarketSession[] = [
  { name: 'Sydney', emoji: '🇦🇺', openUtc: 21, closeUtc: 6 },
  { name: 'Tokyo', emoji: '🇯🇵', openUtc: 0, closeUtc: 9 },
  { name: 'London', emoji: '🇬🇧', openUtc: 7, closeUtc: 16 },
  { name: 'New York', emoji: '🇺🇸', openUtc: 12, closeUtc: 21 },
]

export function isSessionOpen(session: MarketSession, utcHour: number): boolean {
  if (session.openUtc === session.closeUtc) return true
  if (session.openUtc < session.closeUtc) {
    return utcHour >= session.openUtc && utcHour < session.closeUtc
  }
  // wraps past midnight
  return utcHour >= session.openUtc || utcHour < session.closeUtc
}

export function sessionProgress(session: MarketSession, utcHour: number, utcMinute: number): number {
  const now = utcHour + utcMinute / 60
  const duration = session.openUtc < session.closeUtc
    ? session.closeUtc - session.openUtc
    : 24 - session.openUtc + session.closeUtc
  let elapsed = now - session.openUtc
  if (elapsed < 0) elapsed += 24
  return Math.min(100, Math.max(0, (elapsed / duration) * 100))
}
