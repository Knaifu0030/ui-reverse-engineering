import { useEffect, useRef } from 'react'

const CLICKABLE = 'a, button, [role="button"], [role="tab"], [role="menuitem"], input, select, textarea, label, summary'

/**
 * Circle cursor: a solid dot that replaces the pointer and turns purple over anything clickable.
 * It is black on the white pages and white on dark areas (`theme-dark`). Mouse/trackpad only;
 * touch devices keep their normal behaviour. The position is written straight to the DOM.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = root.current
    if (!el) return

    let x = -100
    let y = -100
    const read = (target: Element | null) => {
      el.dataset.hover = String(!!target?.closest(CLICKABLE))
      el.dataset.dark = String(!!target?.closest('.theme-dark'))
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      x = e.clientX
      y = e.clientY
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      el.dataset.visible = 'true'
      read(e.target as Element | null)
    }
    // The page can move under a still pointer, so re-check what is beneath it after scrolling.
    const onScroll = () => read(document.elementFromPoint(x, y))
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
    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={root} className="site-cursor" aria-hidden>
      <span className="site-cursor__dot" />
    </div>
  )
}
