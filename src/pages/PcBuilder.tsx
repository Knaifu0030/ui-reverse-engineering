import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, RotateCcw, ShoppingBag } from 'lucide-react'
import { PageIntro } from '@/components/layout/PageIntro'
import { useToast } from '@/components/ui'
import { partSteps, presets } from '@/data/pcParts'
import { formatPrice } from '@/lib/format'
import { useLocalState } from '@/lib/useLocalState'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/cn'

/** Step key → chosen option id. */
type Build = Record<string, string>

export default function PcBuilder() {
  const [build, setBuild] = useLocalState<Build>('store:pc-build', {})
  const [justAdded, setJustAdded] = useState(false)
  const { addToBag } = useStore()
  const toast = useToast()
  const navigate = useNavigate()

  const chosen = partSteps.map((step) => ({ step, option: step.options.find((o) => o.id === build[step.key]) }))
  const picked = chosen.filter((c) => c.option).length
  const total = chosen.reduce((sum, c) => sum + (c.option?.price ?? 0), 0)
  const complete = picked === partSteps.length

  const choose = (stepKey: string, optionId: string) => {
    setJustAdded(false)
    setBuild((b) => ({ ...b, [stepKey]: optionId }))
  }

  const applyPreset = (tier: number) => {
    setJustAdded(false)
    setBuild(Object.fromEntries(partSteps.map((s) => [s.key, s.options[tier].id])))
  }

  const addBuild = () => {
    addToBag({
      id: `pc-build:${chosen.map((c) => c.option!.id).join('+')}`,
      name: 'Custom PC build',
      price: total,
      image: '/images/products/pc1.jpg',
      detail: chosen.map((c) => c.option!.name).join(' · '),
      href: '/pc-builder',
    })
    setJustAdded(true)
    toast('Your custom build is in the bag')
  }

  return (
    <div className="container-page pb-20">
      <PageIntro crumbs={[{ label: 'PC Builder' }]} title="Build your" accent="own PC">
        Choose one part at each step. We assemble it by hand, test it for 24 hours and ship it in 5 days.
      </PageIntro>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted">Quick start:</span>
        {presets.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => applyPreset(p.tier)}
            className="h-10 rounded-full border border-white/15 px-4 text-sm font-semibold transition-colors hover:border-white/60 cursor-pointer"
          >
            {p.name} <span className="font-normal text-muted">· {p.note}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <ol className="space-y-5">
          {chosen.map(({ step, option }, i) => {
            const Icon = step.icon
            return (
              <li key={step.key} className="rounded-card border border-white/10 bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className={cn('flex size-10 items-center justify-center rounded-full border', option ? 'border-info bg-info/15 text-info' : 'border-white/15')}>
                    {option ? <Check className="size-5" /> : <Icon className="size-5" strokeWidth={1.6} />}
                  </span>
                  <h2 className="font-display text-xl font-semibold tracking-tight">
                    <span className="mr-2 font-serif font-normal text-muted">{i + 1}</span>
                    {step.label}
                  </h2>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={step.label}>
                  {step.options.map((o) => {
                    const selected = option?.id === o.id
                    return (
                      <label
                        key={o.id}
                        className={cn('flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors', selected ? 'border-info bg-info/10' : 'border-white/15 hover:border-white/40')}
                      >
                        <input type="radio" name={step.key} checked={selected} onChange={() => choose(step.key, o.id)} className="sr-only" />
                        <span className="text-sm font-semibold">{o.name}</span>
                        <span className="mt-1 text-xs text-muted">{o.detail}</span>
                        <span className="mt-3 text-sm font-semibold">{formatPrice(o.price)}</span>
                      </label>
                    )
                  })}
                </div>
              </li>
            )
          })}
        </ol>

        <aside className="rounded-card border border-white/10 bg-surface p-6 lg:sticky lg:top-24" aria-label="Your build">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl">
            <img src="/images/products/pc1.jpg" alt="Gaming PC with blue lighting" className="size-full object-cover" />
          </div>
          <div className="mt-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold tracking-tight">Your build</h2>
            <span className="text-sm text-muted">{picked} / {partSteps.length} parts</span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={partSteps.length} aria-valuenow={picked}>
            <div className="h-full rounded-full bg-info transition-[width] duration-500" style={{ width: `${(picked / partSteps.length) * 100}%` }} />
          </div>
          <ul className="mt-5 space-y-2.5 text-sm">
            {chosen.map(({ step, option }) => (
              <li key={step.key} className="flex items-baseline justify-between gap-3">
                <span className="text-muted">{step.label}</span>
                <span className={cn('truncate text-right', !option && 'text-muted/60')}>{option?.name ?? 'Not chosen'}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
            <span className="text-sm text-muted">Total</span>
            <span className="font-display text-2xl font-semibold tracking-tight">{formatPrice(total)}</span>
          </div>
          {justAdded ? (
            <button type="button" onClick={() => navigate('/cart')} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-info text-sm font-semibold text-neutral-950 cursor-pointer">
              <Check className="size-4.5" /> Added. View bag
            </button>
          ) : (
            <button
              type="button"
              disabled={!complete}
              onClick={addBuild}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-neutral-900 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ShoppingBag className="size-4.5" /> {complete ? 'Add build to bag' : `Choose ${partSteps.length - picked} more`}
            </button>
          )}
          {picked > 0 && (
            <button type="button" onClick={() => { setBuild({}); setJustAdded(false) }} className="mt-3 flex w-full items-center justify-center gap-1.5 text-[13px] font-semibold text-muted hover:text-text cursor-pointer">
              <RotateCcw className="size-3.5" /> Start over
            </button>
          )}
        </aside>
      </div>
    </div>
  )
}
