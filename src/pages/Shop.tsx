import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SearchX, SlidersHorizontal, X } from 'lucide-react'
import { PageIntro, type Crumb } from '@/components/layout/PageIntro'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { Button, EmptyState } from '@/components/ui'
import { categories, categoryBySlug } from '@/data/categories'
import { brands, maxPrice, products, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/cn'
import NotFound from './NotFound'

type Preset = 'all' | 'new' | 'offers'

const sorts = {
  featured: { label: 'Featured', compare: () => 0 },
  'price-asc': { label: 'Price: low to high', compare: (a: Product, b: Product) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', compare: (a: Product, b: Product) => b.price - a.price },
  rating: { label: 'Top rated', compare: (a: Product, b: Product) => b.rating - a.rating || b.reviews - a.reviews },
} as const
type SortKey = keyof typeof sorts

const presetCopy: Record<Preset, { title: string; accent: string; blurb: string; base: string }> = {
  all: { title: 'All', accent: 'products', blurb: 'Every device and accessory we stock, in one place.', base: '/shop' },
  new: { title: 'New', accent: 'in', blurb: 'Fresh arrivals, added this month.', base: '/new-in' },
  offers: { title: 'Current', accent: 'offers', blurb: 'Limited-time prices on favourites. When they are gone, they are gone.', base: '/offers' },
}

const PRICE_STEP = 5000
const priceCeiling = Math.ceil(maxPrice / PRICE_STEP) * PRICE_STEP

/**
 * Product listing for /shop, /shop/:category, /new-in and /offers.
 * Every filter lives in the URL (?q, ?brand, ?max, ?sort) so results can be shared and survive reloads.
 */
export default function Shop({ preset = 'all' }: { preset?: Preset }) {
  const { category: slug } = useParams()
  const category = categoryBySlug(slug)
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = params.get('q')?.trim() ?? ''
  const activeBrands = params.get('brand')?.split(',').filter(Boolean) ?? []
  const max = Number(params.get('max')) || priceCeiling
  const sort = (params.get('sort') ?? 'featured') in sorts ? ((params.get('sort') ?? 'featured') as SortKey) : 'featured'

  const setParam = (key: string, value: string | null) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )

  const toggleBrand = (brand: string) => {
    const next = activeBrands.includes(brand) ? activeBrands.filter((b) => b !== brand) : [...activeBrands, brand]
    setParam('brand', next.join(',') || null)
  }

  const results = useMemo(() => {
    const q = query.toLowerCase()
    return products
      .filter((p) => !slug || p.category === slug)
      .filter((p) => preset !== 'new' || p.isNew)
      .filter((p) => preset !== 'offers' || p.compareAt)
      .filter((p) => !q || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q))
      .filter((p) => activeBrands.length === 0 || activeBrands.includes(p.brand))
      .filter((p) => p.price <= max)
      .sort(sorts[sort].compare)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, preset, query, params.get('brand'), max, sort])

  if (slug && !category) return <NotFound />

  const copy = presetCopy[preset]
  const filterCount = activeBrands.length + (max < priceCeiling ? 1 : 0) + (query ? 1 : 0)
  const clearFilters = () => setParams(sort === 'featured' ? {} : { sort }, { replace: true })
  const crumbs: Crumb[] = category ? [{ label: 'Shop', to: '/shop' }, { label: category.name }] : [{ label: preset === 'all' ? 'Shop' : `${copy.title} ${copy.accent}` }]

  return (
    <div className="container-page pb-20">
      <PageIntro crumbs={crumbs} title={category ? category.name : copy.title} accent={category ? undefined : copy.accent}>
        {query ? (
          <>
            Results for <span className="font-semibold text-text">“{query}”</span>
          </>
        ) : category ? (
          category.tagline
        ) : (
          copy.blurb
        )}
      </PageIntro>

      {preset === 'all' && (
        <nav aria-label="Categories" className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ slug: '', name: 'All' }, ...categories].map((c) => {
            const active = (slug ?? '') === c.slug
            return (
              <Link
                key={c.slug}
                to={{ pathname: c.slug ? `/shop/${c.slug}` : '/shop', search: params.toString() }}
                className={cn(
                  'h-10 shrink-0 rounded-full border px-4 text-sm leading-10 font-semibold transition-colors',
                  active ? 'border-white bg-white text-neutral-900' : 'border-white/15 text-white/80 hover:border-white/50 hover:text-white',
                )}
              >
                {c.name}
              </Link>
            )
          })}
        </nav>
      )}

      <div className="mb-6 flex items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          <span className="font-semibold text-text">{results.length}</span> {results.length === 1 ? 'product' : 'products'}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold hover:border-white/50 lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="size-4" /> Filters{filterCount > 0 && ` (${filterCount})`}
          </button>
          <label className="flex items-center gap-2 text-sm text-muted">
            <span className="hidden sm:inline">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value === 'featured' ? null : e.target.value)}
              className="h-10 rounded-full border border-white/15 bg-bg px-4 text-sm font-semibold text-text outline-none hover:border-white/50 cursor-pointer"
            >
              {Object.entries(sorts).map(([key, s]) => (
                <option key={key} value={key}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className={cn('h-fit rounded-card border border-white/10 bg-surface p-5 lg:sticky lg:top-24 lg:block', !filtersOpen && 'hidden')} aria-label="Filters">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Filters</h2>
            {filterCount > 0 && (
              <button type="button" onClick={clearFilters} className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-text cursor-pointer">
                <X className="size-3.5" /> Clear all
              </button>
            )}
          </div>

          <fieldset className="mt-5">
            <legend className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Brand</legend>
            <div className="mt-3 space-y-2.5">
              {brands.map((brand) => (
                <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input type="checkbox" checked={activeBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="size-4 accent-white" />
                  {brand}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="max-price" className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              Max price <span className="text-sm tracking-normal text-text normal-case">{formatPrice(max)}</span>
            </label>
            <input
              id="max-price"
              type="range"
              min={PRICE_STEP}
              max={priceCeiling}
              step={PRICE_STEP}
              value={max}
              onChange={(e) => setParam('max', Number(e.target.value) >= priceCeiling ? null : e.target.value)}
              className="mt-3 w-full accent-white"
            />
          </div>
        </aside>

        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="rounded-card border border-white/10 bg-surface">
            <EmptyState
              icon={<SearchX />}
              title="No products match"
              description="Try removing a filter or searching for something else."
              action={<Button onClick={clearFilters}>Clear filters</Button>}
            />
          </div>
        )}
      </div>
    </div>
  )
}
