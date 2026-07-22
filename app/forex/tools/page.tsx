'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { PageHeader } from '@/components/forex/page-header'
import { SimpleTabs } from '@/components/forex/simple-tabs'
import { PipCalculator } from '@/components/forex/calculators/pip-calculator'
import { LotSizeCalculator } from '@/components/forex/calculators/lot-size-calculator'
import { PositionSizeCalculator } from '@/components/forex/calculators/position-size-calculator'
import { RiskManagementCalculator } from '@/components/forex/calculators/risk-management-calculator'
import { RiskRewardCalculator } from '@/components/forex/calculators/risk-reward-calculator'
import { MarginCalculator } from '@/components/forex/calculators/margin-calculator'
import { ProfitCalculator } from '@/components/forex/calculators/profit-calculator'
import { CurrencyConverter } from '@/components/forex/calculators/currency-converter'
import { SpreadCalculator } from '@/components/forex/calculators/spread-calculator'
import { SwapCalculator } from '@/components/forex/calculators/swap-calculator'
import { DrawdownCalculator } from '@/components/forex/calculators/drawdown-calculator'
import { CompoundCalculator } from '@/components/forex/calculators/compound-calculator'

const TABS = [
  { value: 'position', label: '🧮 Position Size' },
  { value: 'risk', label: '💰 Risk Management' },
  { value: 'pip', label: '📊 Pip' },
  { value: 'lot', label: '💱 Lot Size' },
  { value: 'rr', label: '🎯 Risk/Reward' },
  { value: 'margin', label: 'Margin' },
  { value: 'profit', label: 'Profit' },
  { value: 'convert', label: 'Currency Converter' },
  { value: 'spread', label: 'Spread' },
  { value: 'swap', label: 'Swap' },
  { value: 'drawdown', label: 'Drawdown' },
  { value: 'compound', label: 'Compound' },
]

function ToolsPageInner() {
  const searchParams = useSearchParams()
  const initial = searchParams.get('tab') ?? 'position'
  const [tab, setTab] = useState(initial)

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <PageHeader emoji="🧮" title="Trading Tools" description="A full calculator suite for sizing and managing trades." />
      <SimpleTabs tabs={TABS} value={tab} onChangeAction={setTab} className="mb-4" />
      {tab === 'position' && <PositionSizeCalculator />}
      {tab === 'risk' && <RiskManagementCalculator />}
      {tab === 'pip' && <PipCalculator />}
      {tab === 'lot' && <LotSizeCalculator />}
      {tab === 'rr' && <RiskRewardCalculator />}
      {tab === 'margin' && <MarginCalculator />}
      {tab === 'profit' && <ProfitCalculator />}
      {tab === 'convert' && <CurrencyConverter />}
      {tab === 'spread' && <SpreadCalculator />}
      {tab === 'swap' && <SwapCalculator />}
      {tab === 'drawdown' && <DrawdownCalculator />}
      {tab === 'compound' && <CompoundCalculator />}
    </div>
  )
}

export default function ToolsPage() {
  return (
    <Suspense fallback={null}>
      <ToolsPageInner />
    </Suspense>
  )
}
