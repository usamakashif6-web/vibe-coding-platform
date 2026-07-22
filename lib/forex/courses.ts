export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
}

export interface Lesson {
  id: string
  title: string
  content: string
}

export interface Course {
  id: string
  title: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  emoji: string
  summary: string
  lessons: Lesson[]
  quiz: QuizQuestion[]
}

export const COURSES: Course[] = [
  {
    id: 'beginner',
    title: 'Beginner Course',
    level: 'Beginner',
    emoji: '🌱',
    summary: 'Start here: what forex is, how pairs are quoted, and how to place your first trade.',
    lessons: [
      {
        id: 'what-is-forex',
        title: 'What is Forex?',
        content: `Forex (foreign exchange) is the global market where currencies are traded against each other, 24 hours a day, five days a week. Every trade involves buying one currency while simultaneously selling another — that's why pairs are quoted like EUR/USD.

The first currency in the pair is the "base," and the second is the "quote." A price of EUR/USD = 1.0850 means 1 euro buys 1.0850 US dollars. If you believe the euro will strengthen against the dollar, you buy the pair; if you believe it will weaken, you sell it.

The market is decentralized — there's no single exchange. Instead, banks, brokers, institutions and retail traders trade through electronic networks. Liquidity is deepest during the London and New York session overlap.`,
      },
      {
        id: 'pips-lots-leverage',
        title: 'Pips, Lots and Leverage',
        content: `A pip is the smallest standardized price move in a currency pair — usually the fourth decimal place (0.0001) for most pairs, and the second decimal (0.01) for JPY pairs.

A lot is a unit of trade size: a standard lot is 100,000 units of the base currency, a mini lot is 10,000, and a micro lot is 1,000. Trading larger lots means each pip movement is worth more money.

Leverage lets you control a large position with a small deposit (margin). 1:100 leverage means $1,000 of margin can control a $100,000 position. Leverage magnifies both profits and losses, so it must be paired with strict risk management.`,
      },
      {
        id: 'reading-a-quote',
        title: 'Reading a Quote and Placing a Trade',
        content: `Every quote shows a bid (the price you can sell at) and an ask (the price you can buy at). The difference between them is the spread — effectively the cost of the trade.

To place a trade you choose: direction (buy/sell), lot size, stop loss and take profit. The stop loss caps your downside if the market moves against you; the take profit locks in gains at a predefined level.

Always know your risk in dollars before you click "buy" or "sell" — never size a trade by "feel."`,
      },
    ],
    quiz: [
      { question: 'In EUR/USD, which currency is the "quote" currency?', options: ['EUR', 'USD', 'Neither', 'Both'], correctIndex: 1 },
      { question: 'How many units make up a standard lot?', options: ['1,000', '10,000', '100,000', '1,000,000'], correctIndex: 2 },
      { question: 'What does a stop loss do?', options: ['Locks in profit', 'Caps your downside risk', 'Increases leverage', 'Widens the spread'], correctIndex: 1 },
      { question: 'For most non-JPY pairs, a pip is:', options: ['0.01', '0.001', '0.0001', '1.00'], correctIndex: 2 },
    ],
  },
  {
    id: 'intermediate',
    title: 'Intermediate Course',
    level: 'Intermediate',
    emoji: '📘',
    summary: 'Move beyond the basics: indicators, market structure, and building a repeatable strategy.',
    lessons: [
      {
        id: 'trend-and-structure',
        title: 'Trend and Market Structure',
        content: `Markets move in three ways: uptrend (higher highs, higher lows), downtrend (lower highs, lower lows), or range (sideways). Identifying which state the market is in comes before any entry decision.

Market structure is read from swing highs and swings lows on the chart. A "break of structure" (BOS) confirms the trend is continuing; a "change of character" (CHOCH) warns the trend may be reversing.

Trading with the higher-timeframe trend dramatically improves the odds of any lower-timeframe entry.`,
      },
      {
        id: 'indicators-101',
        title: 'EMA, RSI and MACD',
        content: `The EMA (Exponential Moving Average) smooths price and reacts faster than a simple moving average. The 200 EMA is widely used as a trend filter — price above it favors longs, below it favors shorts.

RSI (Relative Strength Index) oscillates between 0-100 and flags overbought (>70) or oversold (<30) conditions, useful for spotting exhaustion in a move.

MACD (Moving Average Convergence Divergence) shows momentum via the relationship between two EMAs. A MACD line crossing above its signal line is a bullish momentum signal, and vice versa.`,
      },
      {
        id: 'building-a-strategy',
        title: 'Building a Repeatable Strategy',
        content: `A strategy needs four ingredients: a market bias (trend direction), an entry trigger (e.g. EMA cross, structure break), a stop loss placement rule, and a take profit rule.

Backtest the rules on historical charts before risking real money, and track results in a trading journal so the strategy's real edge — not your memory of it — determines whether you keep using it.

Consistency beats complexity: a simple strategy applied with discipline outperforms a complex one applied randomly.`,
      },
    ],
    quiz: [
      { question: 'A "break of structure" (BOS) typically confirms:', options: ['Trend reversal', 'Trend continuation', 'Low volatility', 'A news event'], correctIndex: 1 },
      { question: 'RSI above 70 usually signals:', options: ['Oversold', 'Overbought', 'No momentum', 'A gap'], correctIndex: 1 },
      { question: 'Price consistently above the 200 EMA favors:', options: ['Shorts', 'Longs', 'Range trades only', 'Nothing'], correctIndex: 1 },
      { question: 'The main purpose of a trading journal is to:', options: ['Impress other traders', 'Measure your real edge over time', 'Replace a stop loss', 'Avoid taxes'], correctIndex: 1 },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Course',
    level: 'Advanced',
    emoji: '🚀',
    summary: 'Institutional concepts: liquidity, order flow, and combining tools into a full framework.',
    lessons: [
      {
        id: 'liquidity-and-order-flow',
        title: 'Liquidity and Order Flow',
        content: `Price tends to move toward areas of resting liquidity — clusters of stop losses above recent highs or below recent lows. A "liquidity grab" is a sharp move that sweeps these levels before reversing, often trapping breakout traders.

Order blocks are the last opposing candle(s) before a strong impulsive move; they mark where large orders were likely placed and often act as support/resistance on a retest.

Reading liquidity alongside structure helps explain why price "fakes out" retail traders before the real move begins.`,
      },
      {
        id: 'fair-value-gaps',
        title: 'Fair Value Gaps and Imbalance',
        content: `A Fair Value Gap (FVG) is a three-candle pattern where the wicks of candle one and candle three don't overlap, leaving an imbalance in price. Markets often revisit these gaps to "rebalance" before continuing in the original direction.

Combining FVGs with order blocks and liquidity sweeps forms the basis of many Smart Money / ICT-style entry models.

These concepts describe probability, not certainty — always pair them with risk management.`,
      },
      {
        id: 'full-framework',
        title: 'Combining It Into One Framework',
        content: `An advanced framework layers: higher-timeframe bias → liquidity sweep → change of character → entry at an order block or FVG → stop beyond the sweep → target at the next liquidity pool.

Confluence (multiple independent signals agreeing) increases confidence; conflicting signals should reduce position size or be skipped entirely.

Mastery comes from repetition: review 50-100 charts applying the same framework before trading it live.`,
      },
    ],
    quiz: [
      { question: 'A liquidity grab typically happens:', options: ['At the open only', 'Around resting stop losses near highs/lows', 'Only on Fridays', 'Never near swing points'], correctIndex: 1 },
      { question: 'A Fair Value Gap is identified using:', options: ['A single candle', 'Two candles', 'Three candles', 'The daily close only'], correctIndex: 2 },
      { question: 'Confluence in trading means:', options: ['Using one indicator only', 'Multiple signals agreeing', 'Ignoring the higher timeframe', 'Trading every setup'], correctIndex: 1 },
      { question: 'An order block is best described as:', options: ['A random candle', 'The last opposing candle before a strong impulsive move', 'A news release', 'A type of pip'], correctIndex: 1 },
    ],
  },
  {
    id: 'smc',
    title: 'Smart Money Concepts (SMC)',
    level: 'Advanced',
    emoji: '🏦',
    summary: 'Understand how institutional participants move price and how to trade alongside them.',
    lessons: [
      { id: 'smc-intro', title: 'Core SMC Ideas', content: `Smart Money Concepts (SMC) frames price action as the footprint of large institutional participants rather than random noise. Core building blocks: market structure (BOS/CHOCH), liquidity pools, order blocks, and imbalance (FVGs).

The core thesis: retail-obvious levels (equal highs/lows, round numbers) attract liquidity that institutions use to fill large orders, often producing a sweep-and-reverse pattern.` },
      { id: 'smc-premium-discount', title: 'Premium and Discount Zones', content: `SMC traders split a trading range into premium (upper half, favorable for selling) and discount (lower half, favorable for buying) using the range's midpoint (50%).

Combining premium/discount zones with order blocks and liquidity sweeps narrows down high-probability entry areas instead of chasing price mid-range.` },
    ],
    quiz: [
      { question: 'Discount zone entries are generally used for:', options: ['Selling', 'Buying', 'Neither', 'Only on weekends'], correctIndex: 1 },
      { question: 'Equal highs/lows often act as:', options: ['Random noise', 'Liquidity pools', 'Guaranteed reversals', 'Spread indicators'], correctIndex: 1 },
    ],
  },
  {
    id: 'ict',
    title: 'ICT Concepts',
    level: 'Advanced',
    emoji: '🧭',
    summary: 'Time-based and price-delivery concepts popularized by the ICT methodology.',
    lessons: [
      { id: 'ict-killzones', title: 'Killzones and Session Timing', content: `ICT methodology emphasizes that not all hours are equal: "killzones" (e.g. the London open and New York AM session) see the highest probability of a directional move, because liquidity and volatility are elevated.

Trading the same setup during a low-liquidity Asian range often produces different (usually worse) results than during a killzone.` },
      { id: 'ict-po3', title: 'Power of Three', content: `Power of Three describes a recurring daily cycle: accumulation (range-bound), manipulation (a false move / liquidity sweep), and distribution (the real directional move). Recognizing which phase the market is in helps avoid being trapped by the manipulation leg.` },
    ],
    quiz: [
      { question: 'Killzones refer to:', options: ['Random hours', 'High-probability, high-liquidity trading windows', 'Broker fees', 'Weekend sessions'], correctIndex: 1 },
      { question: 'The "manipulation" phase in Power of Three usually is:', options: ['The real trend move', 'A false move that sweeps liquidity', 'The daily close', 'A news blackout'], correctIndex: 1 },
    ],
  },
  {
    id: 'price-action',
    title: 'Price Action',
    level: 'Intermediate',
    emoji: '🕯️',
    summary: 'Trade what the candles are telling you, without relying on lagging indicators.',
    lessons: [
      { id: 'pa-basics', title: 'Reading Raw Price Action', content: `Price action trading uses the shape, size and sequence of candles — plus structure and key levels — instead of indicators. A strong-bodied candle closing near its high/low signals conviction; long wicks signal rejection.

Combine candle behavior with the surrounding structure (is this candle at a key support/resistance level, or in the middle of nowhere?) for real signal.` },
      { id: 'pa-momentum', title: 'Momentum and Exhaustion', content: `A series of expanding-range candles in one direction signals momentum; a series of shrinking-range candles or long opposing wicks signals exhaustion, often preceding a pullback or reversal.` },
    ],
    quiz: [
      { question: 'A long wick usually signals:', options: ['Strong conviction', 'Rejection of that price', 'A gap', 'Nothing meaningful'], correctIndex: 1 },
      { question: 'Price action trading primarily relies on:', options: ['Lagging indicators only', 'Candle behavior and structure', 'News headlines only', 'Broker recommendations'], correctIndex: 1 },
    ],
  },
  {
    id: 'candlestick-patterns',
    title: 'Candlestick Patterns',
    level: 'Beginner',
    emoji: '🕯️',
    summary: 'Recognize the classic reversal and continuation candlestick patterns.',
    lessons: [
      { id: 'reversal-patterns', title: 'Reversal Patterns', content: `Common bullish reversal patterns: hammer (small body, long lower wick after a downtrend), bullish engulfing (a large green candle fully engulfing the prior red candle). Bearish equivalents: shooting star and bearish engulfing.

These patterns carry far more weight when they form at a key support/resistance level rather than in open space.` },
      { id: 'continuation-patterns', title: 'Continuation Patterns', content: `Doji candles (open ≈ close) signal indecision and often appear before a continuation or reversal — context decides which. Inside bars (a candle fully contained within the prior candle's range) often precede a breakout in the direction of the larger trend.` },
    ],
    quiz: [
      { question: 'A hammer pattern after a downtrend suggests:', options: ['Continuation down', 'Possible bullish reversal', 'No signal', 'A news event'], correctIndex: 1 },
      { question: 'A doji candle indicates:', options: ['Strong trend', 'Indecision', 'Guaranteed reversal', 'High spread'], correctIndex: 1 },
    ],
  },
  {
    id: 'support-resistance',
    title: 'Support & Resistance',
    level: 'Beginner',
    emoji: '📏',
    summary: 'Map the horizontal levels where price has repeatedly reacted.',
    lessons: [
      { id: 'sr-basics', title: 'Identifying Key Levels', content: `Support is a price area where buying pressure has historically overcome selling pressure, halting declines. Resistance is the opposite. The more times a level has been tested, the more traders watch it — though each retest can also weaken it.

Once broken, resistance frequently becomes new support (and vice versa) — a concept called "role reversal."` },
      { id: 'sr-trading', title: 'Trading Around S&R', content: `Common approaches: fade the level (buy at support, sell at resistance) in ranging markets, or trade the breakout (enter once the level is decisively broken with a retest) in trending markets.

Always place stops beyond the level, not exactly on it, to avoid being stopped out by normal noise.` },
    ],
    quiz: [
      { question: 'Once resistance is broken, it often becomes:', options: ['Irrelevant', 'New support', 'A pip', 'A spread'], correctIndex: 1 },
      { question: 'Where should a stop loss sit relative to a support level you are buying at?', options: ['Exactly on it', 'Beyond it, with a buffer', 'Above the entry', 'It does not matter'], correctIndex: 1 },
    ],
  },
  {
    id: 'supply-demand',
    title: 'Supply & Demand',
    level: 'Intermediate',
    emoji: '⚖️',
    summary: 'Trade the zones where large imbalances between buyers and sellers formed.',
    lessons: [
      { id: 'sd-zones', title: 'Identifying Zones', content: `A demand zone forms where a sharp rally began — evidence that buyers overwhelmed sellers there. A supply zone forms where a sharp decline began. Unlike single support/resistance lines, these are drawn as zones (a price range).

Fresh zones (untested since formation) tend to react more reliably than zones that have already been retested multiple times.` },
      { id: 'sd-trading', title: 'Trading the Zones', content: `Traders wait for price to return to a zone and look for a lower-timeframe confirmation (rejection candle, small structure break) before entering, rather than blindly buying/selling the instant price touches the zone.` },
    ],
    quiz: [
      { question: 'A demand zone marks an area where:', options: ['Sellers overwhelmed buyers', 'Buyers overwhelmed sellers', 'No trading occurred', 'Spread was widest'], correctIndex: 1 },
      { question: 'Fresh (untested) zones tend to:', options: ['React less reliably', 'React more reliably', 'Never get tested again', 'Only work on Fridays'], correctIndex: 1 },
    ],
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci',
    level: 'Intermediate',
    emoji: '🔢',
    summary: 'Use Fibonacci retracement and extension levels to anticipate pullbacks and targets.',
    lessons: [
      { id: 'fib-retracement', title: 'Retracement Levels', content: `Fibonacci retracement levels (23.6%, 38.2%, 50%, 61.8%, 78.6%) are drawn between a swing low and swing high (or vice versa) to identify likely pullback zones within a trend. The 61.8% level ("golden ratio") is the most closely watched.` },
      { id: 'fib-extension', title: 'Extension Levels', content: `Extension levels (127.2%, 161.8%, 261.8%) project likely take-profit zones beyond the original move, useful for setting realistic targets once a retracement completes and the trend resumes.` },
    ],
    quiz: [
      { question: 'The "golden ratio" Fibonacci retracement level is:', options: ['23.6%', '50%', '61.8%', '100%'], correctIndex: 2 },
      { question: 'Fibonacci extensions are mainly used to:', options: ['Find entries only', 'Project take-profit targets', 'Calculate spread', 'Set leverage'], correctIndex: 1 },
    ],
  },
  {
    id: 'elliott-wave',
    title: 'Elliott Wave',
    level: 'Advanced',
    emoji: '🌊',
    summary: 'Understand the 5-3 wave cycle that describes crowd psychology in price.',
    lessons: [
      { id: 'ew-impulse', title: 'The Five-Wave Impulse', content: `Elliott Wave theory holds that trending markets move in a five-wave impulse (waves 1-5) in the direction of the trend, followed by a three-wave corrective sequence (A-B-C) against it. Waves 1, 3 and 5 move with the trend; waves 2 and 4 are corrections.

Wave 3 is typically the longest and most powerful of the impulse waves and is never the shortest.` },
      { id: 'ew-correction', title: 'The Corrective Wave', content: `The A-B-C correction retraces part of the preceding impulse. Once complete, a new five-wave impulse typically begins, continuing the larger trend. Wave counting is subjective and works best combined with other confirmation (structure, Fibonacci).` },
    ],
    quiz: [
      { question: 'How many waves make up an Elliott impulse move?', options: ['3', '5', '7', '2'], correctIndex: 1 },
      { question: 'Which impulse wave is typically the longest?', options: ['Wave 1', 'Wave 3', 'Wave 5', 'Wave 2'], correctIndex: 1 },
    ],
  },
  {
    id: 'ema-strategy',
    title: 'EMA Strategy',
    level: 'Beginner',
    emoji: '📈',
    summary: 'A practical trend-following approach using moving average crossovers.',
    lessons: [
      { id: 'ema-cross', title: 'EMA Crossover Basics', content: `A common approach uses two EMAs (e.g. 50 and 200): when the faster EMA crosses above the slower one, it signals a potential bullish trend shift ("golden cross"); crossing below signals a bearish shift ("death cross").

These crossovers lag the actual turn in price, so they work best as a trend filter combined with a faster entry trigger rather than a standalone signal.` },
      { id: 'ema-pullback', title: 'Trading Pullbacks to the EMA', content: `In a strong trend, price often pulls back to touch a key EMA (e.g. the 21 or 50) before continuing. Waiting for this pullback, plus a rejection candle, offers a better risk/reward entry than chasing the initial move.` },
    ],
    quiz: [
      { question: 'A "golden cross" is when:', options: ['Fast EMA crosses below slow EMA', 'Fast EMA crosses above slow EMA', 'Price crosses zero', 'RSI hits 50'], correctIndex: 1 },
      { question: 'EMA crossovers are best used as:', options: ['A standalone perfect signal', 'A trend filter combined with other confirmation', 'A replacement for stop losses', 'A news calendar'], correctIndex: 1 },
    ],
  },
  {
    id: 'scalping',
    title: 'Scalping',
    level: 'Advanced',
    emoji: '⚡',
    summary: 'Very short-term trading aiming for small, frequent gains.',
    lessons: [
      { id: 'scalping-basics', title: 'Scalping Fundamentals', content: `Scalping targets small price moves over minutes, using low timeframes (1-5 min) and requiring tight spreads, fast execution and strict discipline. Position sizes are often larger to compensate for small pip targets, so precise risk management is critical.

Because of the frequency of trades, transaction costs (spread + commission) matter much more to a scalper's edge than to a swing trader's.` },
      { id: 'scalping-risk', title: 'Risk Control While Scalping', content: `Scalpers should predefine max daily loss and max trades per session to avoid revenge trading after a string of losses — the fast pace makes emotional decisions easy and costly.` },
    ],
    quiz: [
      { question: 'Scalping typically uses which timeframes?', options: ['Weekly/Monthly', '1-5 minute charts', 'Yearly charts', 'No chart at all'], correctIndex: 1 },
      { question: 'Why do transaction costs matter more for scalpers?', options: ['They trade less often', 'They trade very frequently', 'Spreads do not apply to them', 'They avoid brokers'], correctIndex: 1 },
    ],
  },
  {
    id: 'swing-trading',
    title: 'Swing Trading',
    level: 'Intermediate',
    emoji: '🌉',
    summary: 'Hold trades for days to weeks, capturing larger directional moves.',
    lessons: [
      { id: 'swing-basics', title: 'Swing Trading Fundamentals', content: `Swing trading captures multi-day to multi-week moves using 4H/Daily charts, requiring far less screen time than scalping. Wider stops (to survive normal daily noise) are paired with wider targets, often keeping a similar risk/reward profile to shorter-term styles.` },
      { id: 'swing-holding', title: 'Managing an Open Swing Trade', content: `Because trades are held overnight and across news events, swing traders must account for swap/rollover costs and check the economic calendar for events that could gap the market against an open position.` },
    ],
    quiz: [
      { question: 'Swing trades are typically held for:', options: ['Seconds', 'Days to weeks', 'Years only', 'Exactly one hour'], correctIndex: 1 },
      { question: 'Swing traders should watch out for:', options: ['Pip size', 'Swap costs and overnight news gaps', 'Only Asian session', 'Nothing extra'], correctIndex: 1 },
    ],
  },
  {
    id: 'risk-management',
    title: 'Risk Management',
    level: 'Beginner',
    emoji: '🛡️',
    summary: 'The single most important skill for staying in the game long-term.',
    lessons: [
      { id: 'rm-position-sizing', title: 'Position Sizing', content: `Never risk more than a small, fixed percentage of your account per trade (commonly 1-2%). Position size should be derived from your stop loss distance and risk percentage — not picked arbitrarily.

Formula: Position Size = (Account Balance × Risk %) ÷ (Stop Loss in Pips × Pip Value).` },
      { id: 'rm-rr-drawdown', title: 'Risk/Reward and Drawdown', content: `Aim for a minimum 1:2 risk/reward ratio so that winning less than half your trades can still be profitable. Track your maximum drawdown (peak-to-trough decline) — large drawdowns are exponentially harder to recover from (a 50% drawdown requires a 100% gain just to break even).` },
    ],
    quiz: [
      { question: 'A commonly recommended max risk per trade is:', options: ['20-30%', '1-2%', '50%', '100%'], correctIndex: 1 },
      { question: 'To recover from a 50% drawdown you need a gain of:', options: ['50%', '75%', '100%', '10%'], correctIndex: 2 },
    ],
  },
  {
    id: 'trading-psychology',
    title: 'Trading Psychology',
    level: 'Intermediate',
    emoji: '🧠',
    summary: 'Master the mindset that determines whether a good strategy actually gets followed.',
    lessons: [
      { id: 'psych-emotions', title: 'Fear, Greed and Discipline', content: `Fear causes traders to exit winners too early or hesitate on valid setups; greed causes oversized positions and ignoring stop losses. A written trading plan, followed mechanically, removes many in-the-moment emotional decisions.` },
      { id: 'psych-routine', title: 'Building a Sustainable Routine', content: `Consistent traders review their journal regularly, set process-based goals (follow the plan) rather than outcome-based goals (make $X today), and accept that losses are a normal cost of doing business, not a personal failure.` },
    ],
    quiz: [
      { question: 'Greed often leads to:', options: ['Smaller position sizes', 'Oversized positions and ignored stops', 'Better discipline', 'Lower risk'], correctIndex: 1 },
      { question: 'A process-based goal looks like:', options: ['"Make $500 today"', '"Follow my trading plan on every setup"', '"Never lose a trade"', '"Trade as much as possible"'], correctIndex: 1 },
    ],
  },
]

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id)
}
