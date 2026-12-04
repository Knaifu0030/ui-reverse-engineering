import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

/** Section title in the hero's voice: small numbered eyebrow, sans title with an italic serif accent word. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  action,
  children,
}: {
  index?: string
  eyebrow: string
  title: string
  accent?: string
  action?: { label: string; to: string }
  children?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-10">
      <div>
        <p className="flex items-center gap-3 text-[13px]">
          {index && <span className="font-serif text-base">{index}</span>}
          <span className="h-px w-10 bg-white/40" />
          <span className="font-semibold tracking-[0.16em] text-muted uppercase">{eyebrow}</span>
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.035em]">
          {title} {accent && <span className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">{accent}</span>}
        </h2>
        {children && <p className="mt-3 max-w-xl text-[15px] text-muted">{children}</p>}
      </div>
      {action && (
        <Link to={action.to} className="group inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
          {action.label}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  )
}
