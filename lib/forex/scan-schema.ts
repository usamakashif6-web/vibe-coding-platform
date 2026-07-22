import { z } from 'zod'

export const chartScanSchema = z.object({
  trend: z.enum(['uptrend', 'downtrend', 'ranging', 'unclear']),
  bias: z.enum(['buy', 'sell', 'neutral']),
  confidence: z.number().min(0).max(100),
  patternsDetected: z.array(z.string()).describe('Chart patterns / signals visibly detected'),
  keyObservations: z.array(z.string()),
  stopLossGuidance: z.string(),
  takeProfitGuidance: z.string(),
  riskWarning: z.string(),
  summary: z.string(),
})

export type ChartScanResult = z.infer<typeof chartScanSchema>
