import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface Tab<T extends string> {
  value: T
  label: ReactNode
  count?: number
}

/** Controlled tab bar. Variant "underline" or "pill" — pick whichever matches the reference. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  variant = 'underline',
  className,
}: {
  tabs: Tab<T>[]
  value: T
  onChange: (v: T) => void
  variant?: 'underline' | 'pill'
  className?: string
}) {
  return (
    <div
      role="tablist"
      className={cn(
        'flex gap-1 overflow-x-auto',
        variant === 'underline' ? 'border-b border-border' : 'rounded-btn bg-surface-2 p-1',
        className,
      )}
    >
      {tabs.map((t) => {
        const active = t.value === value
        return (
          <button
            key={t.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.value)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer',
              variant === 'underline'
                ? cn('-mb-px border-b-2', active ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text')
                : cn('rounded-btn', active ? 'bg-surface text-text shadow-card' : 'text-muted hover:text-text'),
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">{t.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
