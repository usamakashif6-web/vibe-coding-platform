'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export function Certificate({
  traderName,
  courseTitle,
  date,
  score,
}: {
  traderName: string
  courseTitle: string
  date: string
  score: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = 1000
    const H = 700
    canvas.width = W
    canvas.height = H

    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, W, H)

    ctx.strokeStyle = '#a1a1a1'
    ctx.lineWidth = 4
    ctx.strokeRect(30, 30, W - 60, H - 60)
    ctx.lineWidth = 1
    ctx.strokeRect(45, 45, W - 90, H - 90)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#fafafa'
    ctx.font = '600 18px Geist, sans-serif'
    ctx.fillText('📈 FOREXAI', W / 2, 110)

    ctx.font = '700 42px Geist, sans-serif'
    ctx.fillText('Certificate of Completion', W / 2, 190)

    ctx.font = '400 18px Geist, sans-serif'
    ctx.fillStyle = '#a1a1a1'
    ctx.fillText('This certifies that', W / 2, 250)

    ctx.font = '700 36px Geist, sans-serif'
    ctx.fillStyle = '#fafafa'
    ctx.fillText(traderName || 'Trader', W / 2, 310)

    ctx.font = '400 18px Geist, sans-serif'
    ctx.fillStyle = '#a1a1a1'
    ctx.fillText('has successfully completed', W / 2, 360)

    ctx.font = '700 28px Geist, sans-serif'
    ctx.fillStyle = '#fafafa'
    ctx.fillText(courseTitle, W / 2, 405)

    ctx.font = '400 16px Geist, sans-serif'
    ctx.fillStyle = '#a1a1a1'
    ctx.fillText(`Quiz score: ${score}%`, W / 2, 450)

    ctx.font = '400 14px Geist, sans-serif'
    ctx.fillText(`Issued ${date}`, W / 2, 620)
    ctx.font = '400 12px Geist, sans-serif'
    ctx.fillText('Educational certificate — not a regulatory or professional qualification.', W / 2, 645)
  }, [traderName, courseTitle, date, score])

  function download() {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `${courseTitle.replace(/\s+/g, '-')}-certificate.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} className="w-full h-auto rounded-md border border-border" />
      <Button onClick={download} className="w-full">
        <Download className="size-4" /> Download Certificate
      </Button>
    </div>
  )
}
