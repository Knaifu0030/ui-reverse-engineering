import { useEffect, useRef } from 'react'

const CLICKABLE = 'a, button, [role="button"], [role="tab"], [role="menuitem"], input, select, textarea, label, summary'

/**
 * Circle cursor: a dot that tracks the pointer and a ring that trails it. Both turn purple over anything clickable.
 * Mouse/trackpad only; touch devices keep their normal behaviour. Positions are written straight to the DOM.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLSpanElement>(null)
  const dot = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = root.current
    if (!el) return

    let x = -100, y = -100, rx = x, ry = y, raf = 0, last = performance.now()
    const place = (node: HTMLElement | null, px: number, py: number) => {
      if (node) node.style.transform = `translate3d(${px}px, ${py}px, 0)`
    }
    const frame = (now: number) => {
      const k = 1 - Math.exp(-(now - last) / 70)
      last = now
      rx += (x - rx) * k
      ry += (y - ry) * k
      place(ring.current, rx, ry)
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      if (el.dataset.visible !== 'true') {
        rx = e.clientX
        ry = e.clientY
        el.dataset.visible = 'true'
      }
      x = e.clientX
      y = e.clientY
      place(dot.current, x, y)
      el.dataset.hover = String(!!(e.target as Element | null)?.closest?.(CLICKABLE))
    }
    // The page can move under a still pointer, so re-check what is beneath it after scrolling.
    const onScroll = () => {
      el.dataset.hover = String(!!document.elementFromPoint(x, y)?.closest(CLICKABLE))
    }
    const onLeave = () => {
      el.dataset.visible = 'false'
    }
    const onDown = () => {
      el.dataset.down = 'true'
    }
    const onUp = () => {
      el.dataset.down = 'false'
    }

    document.documentElement.classList.add('custom-cursor')
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(frame)
    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={root} className="site-cursor" aria-hidden>
      <span ref={ring} className="site-cursor__slot">
        <span className="site-cursor__ring" />
      </span>
      <span ref={dot} className="site-cursor__slot">
        <span className="site-cursor__dot" />
      </span>
    </div>
  )
}
