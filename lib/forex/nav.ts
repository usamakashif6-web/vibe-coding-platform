export interface NavItem {
  href: string
  label: string
  emoji: string
  description: string
  group: string
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/forex/chart', label: 'Live Trading Chart', emoji: '📈', description: 'Real-time interactive candlestick charts', group: 'Markets' },
  { href: '/forex/scanner', label: 'AI Chart Scanner', emoji: '🔍', description: 'Scan charts for EMA, RSI, BOS, FVG and more', group: 'AI' },
  { href: '/forex/news', label: 'Live Forex News', emoji: '📰', description: 'Latest headlines moving the markets', group: 'Markets' },
  { href: '/forex/news?tab=calendar', label: 'Economic Calendar', emoji: '📅', description: 'Upcoming economic events and releases', group: 'Markets' },
  { href: '/forex/news?tab=alerts', label: 'High Impact News Alerts', emoji: '🚨', description: 'CPI, NFP, FOMC and rate decisions', group: 'Markets' },
  { href: '/forex/assistant', label: 'AI Trading Assistant', emoji: '🤖', description: 'Ask about trend, SL/TP, RSI, risk', group: 'AI' },
  { href: '/forex/learn', label: 'Complete Forex Course', emoji: '📚', description: '16 modules from beginner to advanced', group: 'Learning' },
  { href: '/forex/books', label: 'Trading Book Library', emoji: '📖', description: 'Curated reading list for traders', group: 'Learning' },
  { href: '/forex/cheat-sheet', label: 'Pre-Trade Cheat Sheet', emoji: '📋', description: '10-point checklist before every trade', group: 'Tools' },
  { href: '/forex/tools?tab=position', label: 'Position Size Calculator', emoji: '🧮', description: 'Size positions to your risk %', group: 'Tools' },
  { href: '/forex/tools?tab=risk', label: 'Risk Management Calculator', emoji: '💰', description: 'Know your dollar risk per trade', group: 'Tools' },
  { href: '/forex/tools?tab=pip', label: 'Pip Calculator', emoji: '📊', description: 'Pip value in your account currency', group: 'Tools' },
  { href: '/forex/tools?tab=lot', label: 'Lot Size Calculator', emoji: '💱', description: 'Standard, mini and micro lot sizing', group: 'Tools' },
  { href: '/forex/tools?tab=rr', label: 'Risk/Reward Calculator', emoji: '🎯', description: 'Reward-to-risk ratio at a glance', group: 'Tools' },
  { href: '/forex/sessions', label: 'Market Sessions', emoji: '⏰', description: 'Sydney, Tokyo, London, New York clock', group: 'Markets' },
  { href: '/forex/strength-meter', label: 'Currency Strength Meter', emoji: '🌍', description: 'Live relative strength across majors', group: 'Markets' },
  { href: '/forex/watchlist', label: 'Watchlist', emoji: '❤️', description: 'Track your favorite pairs', group: 'Personal' },
  { href: '/forex/journal', label: 'Trading Journal', emoji: '📝', description: 'Log trades and track win rate', group: 'Personal' },
  { href: '/forex/scanner?mode=screenshot', label: 'Chart Screenshot Analyzer', emoji: '📷', description: 'Upload a chart, get instant AI analysis', group: 'AI' },
  { href: '/forex/alerts', label: 'Price Alerts', emoji: '🔔', description: 'Get notified when price hits your level', group: 'Personal' },
  { href: '/forex/favorites', label: 'Favorite Setups', emoji: '⭐', description: 'Save and reuse your best setups', group: 'Personal' },
]

export const SIDEBAR_LINKS: { href: string; label: string; emoji: string }[] = [
  { href: '/forex', label: 'Dashboard', emoji: '🏠' },
  { href: '/forex/chart', label: 'Live Chart', emoji: '📈' },
  { href: '/forex/scanner', label: 'AI Chart Scanner', emoji: '🔍' },
  { href: '/forex/assistant', label: 'AI Assistant', emoji: '🤖' },
  { href: '/forex/tools', label: 'Trading Tools', emoji: '🧮' },
  { href: '/forex/cheat-sheet', label: 'Cheat Sheet', emoji: '📋' },
  { href: '/forex/news', label: 'News & Calendar', emoji: '📰' },
  { href: '/forex/sessions', label: 'Market Sessions', emoji: '⏰' },
  { href: '/forex/strength-meter', label: 'Strength Meter', emoji: '🌍' },
  { href: '/forex/watchlist', label: 'Watchlist', emoji: '❤️' },
  { href: '/forex/journal', label: 'Journal', emoji: '📝' },
  { href: '/forex/alerts', label: 'Price Alerts', emoji: '🔔' },
  { href: '/forex/favorites', label: 'Favorite Setups', emoji: '⭐' },
  { href: '/forex/learn', label: 'Learning', emoji: '📚' },
  { href: '/forex/books', label: 'Book Library', emoji: '📖' },
  { href: '/forex/profile', label: 'Profile', emoji: '👤' },
  { href: '/forex/premium', label: 'Premium', emoji: '💎' },
]
