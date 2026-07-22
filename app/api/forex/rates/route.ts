import { NextResponse } from 'next/server'

export const revalidate = 30

interface UpstreamResponse {
  result: string
  rates: Record<string, number>
  time_last_update_utc?: string
}

export async function GET() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      next: { revalidate: 30 },
    })
    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream rate provider unavailable' }, { status: 502 })
    }
    const data = (await res.json()) as UpstreamResponse
    if (data.result !== 'success') {
      return NextResponse.json({ error: 'Upstream rate provider returned an error' }, { status: 502 })
    }
    return NextResponse.json({
      rates: data.rates,
      updatedAt: data.time_last_update_utc ?? new Date().toISOString(),
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch live rates' }, { status: 502 })
  }
}
