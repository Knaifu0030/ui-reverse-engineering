import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useCountdownToMidnight } from '@/lib/useCountdown'

/** Sale banner with a live countdown to midnight. */
export function OfferBanner() {
  const time = useCountdownToMidnight()
  const units: [string, string][] = [
    [time.hours, 'Hours'],
    [time.minutes, 'Minutes'],
    [time.seconds, 'Seconds'],
  ]

  return (
    <section className="container-page py-8">
      <div className="relative grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface lg:grid-cols-2">
        <div className="relative z-10 p-7 sm:p-12">
          <p className="text-[13px] font-semibold tracking-[0.16em] text-accent uppercase">Today only</p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.95] font-semibold tracking-[-0.035em]">
            Up to 25% off <span className="block font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">sound &amp; wearables</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] text-muted">
            Headphones, earbuds and smartwatches at their lowest prices of the season. Ends at midnight.
          </p>
          <div className="mt-7 flex gap-3" role="timer" aria-label="Offer ends in">
            {units.map(([value, label]) => (
              <div key={label} className="w-20 rounded-2xl border border-white/10 bg-black/30 py-3 text-center">
                <span className="block font-display text-3xl font-semibold tabular-nums">{value}</span>
                <span className="block text-[11px] tracking-widest text-muted uppercase">{label}</span>
              </div>
            ))}
          </div>
          <Link
            to="/offers"
            className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-semibold text-neutral-900 transition-transform hover:-translate-y-0.5"
          >
            Shop the offers
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4.5" />
            </span>
          </Link>
        </div>
        <div className="relative min-h-64 lg:min-h-0">
          <img src="/images/products/head5.jpg" alt="Over-ear headphones" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-linear-to-r from-surface via-surface/40 to-transparent max-lg:bg-linear-to-b" />
        </div>
      </div>
    </section>
  )
}
