import { useCallback, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { categories, pad2 } from '@/data/categories'
import { CategoryRail } from './CategoryRail'
import { RingCarousel } from './RingCarousel'
import './hero.css'

const N = categories.length
const SLIDE_SECONDS = 6
const mod = (x: number) => ((x % N) + N) % N

/**
 * Home hero: category copy on the left, draggable 3D card ring on the right,
 * numbered rail with a 6s progress line along the bottom.
 * `step` counts moves without wrapping so the ring always turns the short way.
 */
export function Hero() {
  const [step, setStep] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [railHover, setRailHover] = useState(false)
  const [dragging, setDragging] = useState(false)

  const active = mod(step)
  const current = categories[active]

  const shift = useCallback((delta: number) => {
    setStep((s) => s + delta)
    setCycle((c) => c + 1)
  }, [])

  const select = useCallback((index: number) => {
    setStep((s) => {
      let delta = mod(index - s)
      if (delta > N / 2) delta -= N
      return s + delta
    })
    setCycle((c) => c + 1)
  }, [])

  const next = useCallback(() => shift(1), [shift])

  return (
    <section
      className="hero theme-dark bg-bg"
      style={{ '--accent': current.accent, '--accent-2': current.accent2, '--rail-duration': `${SLIDE_SECONDS}s` } as CSSProperties}
    >
      <span className="hero-watermark" aria-hidden>
        nexora
      </span>

      <div className="container-page relative grid flex-1 items-center gap-y-2 pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-4">
        <div key={active} className="hero-rise relative z-10 font-display lg:-mt-16" aria-live="polite">
          <p className="flex items-center gap-3 text-[13px]">
            <span className="font-serif text-base tracking-wide">
              {pad2(active + 1)} <span className="text-muted">/ {pad2(N)}</span>
            </span>
            <span className="h-px w-14 bg-white/40 sm:w-20" />
            <span className="font-semibold tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
              {current.name}
            </span>
          </p>

          <h1 className="mt-3 text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.94] font-semibold tracking-[-0.035em]">
            {current.headline}
            <span className="block pb-2 font-serif text-[1.06em] font-normal italic tracking-[-0.02em]">{current.headlineAccent}</span>
          </h1>

          <p className="mt-2 text-[15px] font-medium text-balance text-muted sm:text-base lg:whitespace-nowrap">{current.tagline}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 whitespace-nowrap lg:flex-nowrap">
            <Link
              to={`/shop/${current.slug}`}
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-semibold text-neutral-900 transition-transform hover:-translate-y-0.5"
            >
              Shop {current.name}
              <span
                className="flex size-9 items-center justify-center rounded-full text-white transition-transform group-hover:translate-x-0.5"
                style={{ background: 'var(--accent)' }}
              >
                <ArrowRight className="size-4.5" />
              </span>
            </Link>
            <Link to="/shop" className="text-sm font-semibold underline-offset-4 hover:underline">
              Browse all {N} categories
            </Link>
          </div>
        </div>

        <div className="relative h-84 sm:h-104 lg:h-auto lg:min-h-104 lg:translate-x-8 lg:self-stretch">
          <RingCarousel items={categories} step={step} onShift={shift} onSelect={select} onDragChange={setDragging} />
        </div>
      </div>

      <div className="container-page relative z-10 flex items-end gap-6 pt-4 pb-7 xl:gap-12">
        <CategoryRail
          items={categories}
          active={active}
          cycle={cycle}
          paused={railHover || dragging}
          onSelect={select}
          onComplete={next}
          onHoverChange={setRailHover}
        />
        <p className="drag-hint hidden shrink-0 items-center gap-2 pb-1 text-xs font-semibold tracking-[0.14em] text-muted uppercase md:flex">
          <MousePointer2 className="size-4 text-white" />
          Drag the ring
        </p>
        <a href="#explore" className="hidden shrink-0 items-end gap-3 text-xs font-semibold tracking-[0.2em] text-muted uppercase transition-colors hover:text-text md:flex">
          <span className="scroll-cue__line" />
          <span className="pb-1">Scroll</span>
        </a>
      </div>
    </section>
  )
}
