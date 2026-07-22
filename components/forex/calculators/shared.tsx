'use client'

import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ALL_PAIRS } from '@/lib/forex/pairs'
import { cn } from '@/lib/utils'

export function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}

export function NumberField({
  label,
  value,
  onChangeAction,
  step = 'any',
  placeholder,
}: {
  label: string
  value: number | string
  onChangeAction: (value: number) => void
  step?: string
  placeholder?: string
}) {
  return (
    <Field label={label}>
      <Input
        type="number"
        step={step}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChangeAction(e.target.valueAsNumber)}
      />
    </Field>
  )
}

export function PairSelect({
  label = 'Currency Pair',
  value,
  onChangeAction,
}: {
  label?: string
  value: string
  onChangeAction: (value: string) => void
}) {
  return (
    <Field label={label}>
      <Select value={value} onValueChange={onChangeAction}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ALL_PAIRS.map((pair) => (
            <SelectItem key={pair} value={pair}>
              {pair.slice(0, 3)}/{pair.slice(3, 6)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

export function ResultCard({
  label,
  value,
  highlight,
  className,
}: {
  label: string
  value: string
  highlight?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-md border border-border px-3 py-2.5 flex items-center justify-between gap-3',
        highlight && 'border-ring bg-accent',
        className
      )}
    >
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-medium">{value}</span>
    </div>
  )
}

export function fmt(n: number, digits = 2) {
  if (!Number.isFinite(n)) return '—'
  return n.toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: 0 })
}
