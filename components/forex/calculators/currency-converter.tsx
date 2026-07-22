'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { NumberField, ResultCard, fmt, Field } from './shared'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CURRENCIES } from '@/lib/forex/pairs'
import { useFxRates } from '@/lib/forex/use-fx-rates'
import { Button } from '@/components/ui/button'
import { ArrowLeftRight } from 'lucide-react'

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1000)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const { rates, updatedAt } = useFxRates()

  let converted: number | undefined
  if (rates?.[from] && rates?.[to]) {
    converted = (amount / rates[from]) * rates[to]
  }

  return (
    <Card>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="Amount" value={amount} onChangeAction={setAmount} />
          <Field label="From">
            <Select value={from} onValueChange={setFrom}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <Button variant="outline" size="icon" onClick={() => { setFrom(to); setTo(from) }} className="mb-0.5">
          <ArrowLeftRight className="size-4" />
        </Button>
        <Field label="To">
          <Select value={to} onValueChange={setTo}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <ResultCard
        label={`${fmt(amount)} ${from} =`}
        value={converted !== undefined ? `${fmt(converted, 4)} ${to}` : 'Loading…'}
        highlight
      />
      {updatedAt && (
        <p className="text-xs text-muted-foreground">Rates updated {new Date(updatedAt).toLocaleString()}</p>
      )}
    </Card>
  )
}
