'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ClipLoader } from 'react-spinners'
import { Upload } from 'lucide-react'
import type { ChartScanResult } from '@/lib/forex/scan-schema'

const SCAN_TYPES = [
  'EMA Cross',
  'RSI',
  'MACD',
  'Bollinger Bands',
  'Breakout',
  'BOS',
  'CHOCH',
  'Fair Value Gap',
  'Order Block',
  'Liquidity Grab',
  'Support & Resistance',
  'Trendline Break',
]

export default function ScannerPage() {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null)
  const [question, setQuestion] = useState('')
  const [focusAreas, setFocusAreas] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ChartScanResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setImageDataUrl(reader.result as string)
      setResult(null)
      setError(null)
    }
    reader.readAsDataURL(file)
  }

  function toggleFocus(area: string) {
    setFocusAreas((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]))
  }

  async function analyze() {
    if (!imageDataUrl) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/forex/analyze-chart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl, question: question || undefined, focusAreas }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Analysis failed')
      setResult(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <PageHeader
        emoji="🔍"
        title="AI Chart Scanner"
        description="Upload a chart screenshot and let AI scan it for trend, patterns and structure."
      />

      <Card>
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            const file = e.dataTransfer.files?.[0]
            if (file) handleFile(file)
          }}
          className="cursor-pointer rounded-md border-2 border-dashed border-border hover:border-ring transition-colors flex flex-col items-center justify-center gap-2 py-10 text-center"
        >
          {imageDataUrl ? (
            <Image src={imageDataUrl} alt="Uploaded chart" width={640} height={360} className="max-h-64 w-auto rounded-md object-contain" unoptimized />
          ) : (
            <>
              <Upload className="size-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Click or drag & drop a chart screenshot</p>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Scan focus (optional)</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SCAN_TYPES.map((type) => (
              <label key={type} className="flex items-center gap-2 text-xs">
                <Checkbox checked={focusAreas.includes(type)} onCheckedChange={() => toggleFocus(type)} />
                {type}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Ask something specific (optional)</Label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Is this buy or sell? Where should stop loss go?"
            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm min-h-16"
          />
        </div>

        <Button onClick={analyze} disabled={!imageDataUrl || loading} className="w-full">
          {loading ? <ClipLoader size={16} color="currentColor" /> : 'Analyze Chart'}
        </Button>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </Card>

      {result && (
        <Card>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={result.bias === 'buy' ? 'default' : result.bias === 'sell' ? 'destructive' : 'secondary'}>
              {result.bias === 'buy' ? '🟢 BUY bias' : result.bias === 'sell' ? '🔴 SELL bias' : '⚪ Neutral'}
            </Badge>
            <Badge variant="outline">Trend: {result.trend}</Badge>
            <Badge variant="outline">Confidence: {result.confidence}%</Badge>
          </div>

          <p className="text-sm">{result.summary}</p>

          {result.patternsDetected.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Patterns Detected</p>
              <div className="flex flex-wrap gap-1.5">
                {result.patternsDetected.map((p, i) => (
                  <Badge key={i} variant="secondary">{p}</Badge>
                ))}
              </div>
            </div>
          )}

          {result.keyObservations.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Key Observations</p>
              <ul className="text-sm list-disc pl-5 space-y-0.5">
                {result.keyObservations.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-md border border-border p-3">
              <p className="text-xs font-medium text-muted-foreground mb-1">Stop Loss Guidance</p>
              {result.stopLossGuidance}
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="text-xs font-medium text-muted-foreground mb-1">Take Profit Guidance</p>
              {result.takeProfitGuidance}
            </div>
          </div>

          <p className="text-xs text-muted-foreground border-t border-border pt-3">⚠️ {result.riskWarning}</p>
        </Card>
      )}
    </div>
  )
}
