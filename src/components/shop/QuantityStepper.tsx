import { Minus, Plus } from 'lucide-react'
import { MAX_QTY } from '@/lib/store'
import { cn } from '@/lib/cn'

export function QuantityStepper({
  value,
  onChange,
  size = 'md',
}: {
  value: number
  onChange: (qty: number) => void
  size?: 'sm' | 'md'
}) {
  const button = cn(
    'flex items-center justify-center rounded-full text-text transition-colors hover:bg-secondary/15 hover:text-primary-hover disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-default',
    size === 'sm' ? 'size-7' : 'size-9',
  )
  return (
    <div className={cn('inline-flex items-center rounded-full border border-border', size === 'sm' ? 'p-0.5' : 'p-1')}>
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus className="size-4" />
      </button>
      <span className={cn('text-center text-sm font-semibold tabular-nums', size === 'sm' ? 'w-7' : 'w-9')} aria-live="polite">
        {value}
      </span>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </button>
    </div>
  )
}
