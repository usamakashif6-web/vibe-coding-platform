'use client'

import { useEffect, useRef } from 'react'

export function TradingViewEmbed({
  scriptSrc,
  config,
  height = 500,
  className,
}: {
  scriptSrc: string
  config: Record<string, unknown>
  height?: number | string
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ''

    const widgetDiv = document.createElement('div')
    widgetDiv.className = 'tradingview-widget-container__widget'
    container.appendChild(widgetDiv)

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.src = scriptSrc
    script.async = true
    script.text = JSON.stringify(config)
    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scriptSrc, JSON.stringify(config)])

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height }}
    />
  )
}
