import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export interface Crumb {
  label: string
  to?: string
}

/** Breadcrumb + page title block used at the top of every inner store page. */
export function PageIntro({
  crumbs,
  title,
  accent,
  children,
}: {
  crumbs: Crumb[]
  title: string
  accent?: string
  children?: ReactNode
}) {
  return (
    <header className="pt-8 pb-8 sm:pt-12 sm:pb-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
        <Link to="/" className="hover:text-text">Home</Link>
        {crumbs.map((c) => (
          <span key={c.label} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5" />
            {c.to ? <Link to={c.to} className="hover:text-text">{c.label}</Link> : <span className="text-text">{c.label}</span>}
          </span>
        ))}
      </nav>
      <h1 className="mt-4 font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-none font-semibold tracking-[-0.035em]">
        {title} {accent && <span className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">{accent}</span>}
      </h1>
      {children && <div className="mt-3 max-w-2xl text-[15px] text-muted">{children}</div>}
    </header>
  )
}
