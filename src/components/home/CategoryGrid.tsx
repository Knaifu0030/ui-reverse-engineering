import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui'
import { categories, pad2 } from '@/data/categories'
import { productsIn } from '@/data/products'

/** Six category tiles; each glows in its own colour on hover. */
export function CategoryGrid() {
  return (
    <section className="container-page py-16 sm:py-24">
      <SectionHeading index="01" eyebrow="Categories" title="Shop by" accent="category" action={{ label: 'Browse everything', to: '/shop' }} />
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {categories.map((c, i) => (
          <li key={c.slug}>
            <Link
              to={`/shop/${c.slug}`}
              style={{ '--tint': c.accent, '--tint-2': c.accent2 } as CSSProperties}
              className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-card border border-white/10 p-4 text-white transition-[border-color,box-shadow] duration-500 hover:border-(--tint) hover:shadow-[0_0_60px_-18px_var(--tint)] sm:aspect-[4/3] sm:p-6"
            >
              <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/40" />
              <span className="absolute inset-0 bg-linear-to-tr from-(--tint-2)/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative flex items-center justify-between">
                <span className="font-serif text-lg">{pad2(i + 1)}</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-neutral-900">
                  <ArrowUpRight className="size-4.5" />
                </span>
              </span>
              <span className="relative">
                <span className="block font-display text-xl font-semibold tracking-tight sm:text-2xl">{c.name}</span>
                <span className="block text-[13px] text-white/70">{productsIn(c.slug).length} products</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
