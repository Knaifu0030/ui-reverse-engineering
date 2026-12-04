import { pad2, type Category } from '@/data/categories'

interface CategoryRailProps {
  items: Category[]
  active: number
  /** Changes whenever the progress line must restart from zero. */
  cycle: number
  paused: boolean
  onSelect: (index: number) => void
  onComplete: () => void
  onHoverChange: (hovering: boolean) => void
}

/**
 * Numbered category list under the hero. The active item's line fills over the
 * slide duration (pure CSS animation); when it finishes, `onComplete` advances the hero.
 * Hovering the list with a mouse holds the current item.
 */
export function CategoryRail({ items, active, cycle, paused, onSelect, onComplete, onHoverChange }: CategoryRailProps) {
  return (
    <ul
      className="grid min-w-0 flex-1 grid-cols-3 gap-x-4 gap-y-5 lg:grid-cols-6 lg:gap-x-3 xl:gap-x-6"
      onPointerEnter={(e) => e.pointerType === 'mouse' && onHoverChange(true)}
      onPointerLeave={() => onHoverChange(false)}
    >
      {items.map((item, i) => {
        const isActive = i === active
        return (
          <li key={item.slug}>
            <button type="button" className="rail-item" aria-current={isActive} onClick={() => onSelect(i)}>
              <span className="rail-track">
                {isActive && (
                  <span
                    key={cycle}
                    className="rail-fill"
                    style={{ background: item.accent, animationPlayState: paused ? 'paused' : 'running' }}
                    onAnimationEnd={onComplete}
                  />
                )}
              </span>
              <span className="rail-num" style={isActive ? { color: item.accent } : undefined}>
                {pad2(i + 1)}
              </span>
              <span className="mt-0.5 block text-[13px] font-bold sm:text-sm xl:text-[15px]">{item.name}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
