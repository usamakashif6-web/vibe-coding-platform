export interface BookEntry {
  title: string
  author: string
  category: string
  summary: string
}

export const BOOK_LIBRARY: BookEntry[] = [
  { title: 'Trading in the Zone', author: 'Mark Douglas', category: 'Psychology', summary: 'A foundational look at the mindset and discipline required for consistent trading performance.' },
  { title: 'Technical Analysis of the Financial Markets', author: 'John J. Murphy', category: 'Technical Analysis', summary: 'A comprehensive reference covering chart patterns, indicators and market principles.' },
  { title: 'Japanese Candlestick Charting Techniques', author: 'Steve Nison', category: 'Price Action', summary: 'The classic introduction to candlestick pattern analysis.' },
  { title: 'Currency Trading for Dummies', author: 'Kathleen Brooks & Brian Dolan', category: 'Beginner', summary: 'A plain-language introduction to how the forex market works.' },
  { title: 'The New Trading for a Living', author: 'Alexander Elder', category: 'Strategy', summary: 'Covers technical analysis, risk management, and trading psychology together.' },
  { title: 'Market Wizards', author: 'Jack D. Schwager', category: 'Interviews', summary: 'Interviews with top traders on how they think about markets and risk.' },
  { title: 'Reminiscences of a Stock Operator', author: 'Edwin Lefèvre', category: 'Classic', summary: 'A fictionalized biography illustrating timeless lessons on speculation and discipline.' },
  { title: 'The Disciplined Trader', author: 'Mark Douglas', category: 'Psychology', summary: 'Explores why discipline, not analysis, is usually the deciding factor in trading outcomes.' },
  { title: 'Naked Forex', author: 'Alex Nekritin & Walter Peters', category: 'Price Action', summary: 'A price-action-only approach to trading forex without relying on lagging indicators.' },
  { title: 'Elliott Wave Principle', author: 'A.J. Frost & Robert Prechter', category: 'Wave Theory', summary: 'The definitive text on Elliott Wave theory and its application to markets.' },
]
