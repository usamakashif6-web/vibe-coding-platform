export interface JournalEntry {
  id: string
  date: string
  pair: string
  direction: 'buy' | 'sell'
  entry: number
  stopLoss: number
  takeProfit: number
  lotSize: number
  result: 'win' | 'loss' | 'breakeven' | 'open'
  pnl: number
  notes: string
}

export interface WatchlistItem {
  id: string
  pair: string
  addedAt: string
}

export interface PriceAlert {
  id: string
  pair: string
  targetPrice: number
  direction: 'above' | 'below'
  createdAt: string
  triggered: boolean
}

export interface FavoriteSetup {
  id: string
  name: string
  pair: string
  direction: 'buy' | 'sell'
  timeframe: string
  description: string
  createdAt: string
}

export interface CheatSheetState {
  trendCheck: boolean
  ema200: boolean
  rsi: boolean
  marketStructure: boolean
  liquidity: boolean
  newsCheck: boolean
  riskReward: boolean
  stopLossSet: boolean
  lotSize: boolean
  confidenceScore: boolean
}

export interface CourseGoals {
  daily: number
  weekly: number
  monthly: number
  dailyDone: number
  weeklyDone: number
  monthlyDone: number
}

export interface Certificate {
  courseId: string
  courseTitle: string
  earnedAt: string
  score: number
}
