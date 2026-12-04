import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { pad2, type Category } from '@/data/categories'

const RADIUS = 330 // px, distance of each card from the ring centre
const SPACING = 50 // degrees between neighbouring cards
const PX_PER_STEP = 230 // drag distance that moves the ring by one card
const DRAG_THRESHOLD = 6
/** Design footprint of the ring at scale 1; the ring scales to fit its container. */
const FIT = { width: 660, height: 580, min: 0.5, max: 1.3 }

/** Wrap x into [-n/2, n/2) so each card takes the shortest way round. */
const wrap = (x: number, n: number) => ((((x + n / 2) % n) + n) % n) - n / 2

interface RingCarouselProps {
  items: Category[]
  /** Unbounded position counter; the active item is `step mod items.length`. */
  step: number
  onShift: (delta: number) => void
  onSelect: (index: number) => void
  onDragChange: (dragging: boolean) => void
}

/**
 * 3D ring of cards. The ring eases towards `step`; it can also be dragged
 * horizontally and snaps to the nearest card on release.
 * Transforms are written straight to the DOM from a rAF loop (no per-frame re-render).
 */
export function RingCarousel({ items, step, onShift, onSelect, onDragChange }: RingCarouselProps) {
  const n = items.length
  const active = ((step % n) + n) % n
  const root = useRef<HTMLDivElement>(null)
  const slots = useRef<(HTMLDivElement | null)[]>([])
  const pos = useRef(step)
  const target = useRef(step)
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    target.current = step
  }, [step])

  // Scale the whole ring to the space it is given (both width and height).
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const fit = () => {
      const { width, height } = el.getBoundingClientRect()
      const s = Math.min(FIT.max, Math.max(FIT.min, Math.min(width / FIT.width, height / FIT.height)))
      el.style.setProperty('--s', s.toFixed(3))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    let raf = 0
    let last = performance.now()
    let applied = NaN

    const apply = () => {
      slots.current.forEach((el, i) => {
        if (!el) return
        const angle = wrap(i - pos.current, n) * SPACING
        el.style.transform = `rotateY(${angle.toFixed(3)}deg) translateZ(${RADIUS}px)`
        el.style.visibility = Math.abs(angle) < 92 ? 'visible' : 'hidden'
      })
      applied = pos.current
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      const diff = target.current - pos.current
      const tau = drag.current?.moved ? 60 : 230
      pos.current = Math.abs(diff) < 0.0005 ? target.current : pos.current + diff * (1 - Math.exp(-dt / tau))
      if (pos.current !== applied) apply()
      raf = requestAnimationFrame(tick)
    }

    apply()
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [n])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    drag.current = { x: e.clientX, start: target.current, moved: false }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setDragging(true)
      onDragChange(true)
    }
    if (d.moved) target.current = d.start - dx / PX_PER_STEP
  }

  const endDrag = () => {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    const snapped = Math.round(target.current)
    target.current = snapped
    suppressClick.current = true
    setTimeout(() => (suppressClick.current = false))
    setDragging(false)
    onDragChange(false)
    onShift(snapped - step)
  }

  return (
    <div
      ref={root}
      className="orbit"
      data-dragging={dragging}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      aria-roledescription="carousel"
      aria-label="Product categories"
    >
      <div className="orbit-glow" />
      <div className="orbit-scene">
        <div className="orbit-tilt">
          <div className="orbit-floor" />
          <div className="orbit-floor-inner" />
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={item.slug} ref={(el) => void (slots.current[i] = el)} className="orbit-slot">
                <div className="orbit-float" data-active={i === active} style={{ '--i': i } as CSSProperties}>
                  <span className="orbit-halo" />
                  <button
                    type="button"
                    className={item.image ? 'orbit-card orbit-card--photo' : 'orbit-card'}
                    aria-label={`Show ${item.name}`}
                    onClick={() => !suppressClick.current && onSelect(i)}
                    onPointerMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect()
                      e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
                      e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
                    }}
                  >
                    <span className="orbit-card__index">{pad2(i + 1)}</span>
                    {item.image ? (
                      <>
                        <img className="orbit-card__img" src={item.image} alt="" draggable={false} />
                        <span className="orbit-card__shade" />
                      </>
                    ) : (
                      <Icon className="orbit-card__icon" strokeWidth={1.1} aria-hidden />
                    )}
                    <span className="orbit-card__label">{item.name}</span>
                    <span className="orbit-card__glare" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
