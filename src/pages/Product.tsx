import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Check, Heart, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { PageIntro } from '@/components/layout/PageIntro'
import { Price } from '@/components/shop/Price'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { QuantityStepper } from '@/components/shop/QuantityStepper'
import { Rating } from '@/components/shop/Rating'
import { useProductActions } from '@/components/shop/useProductActions'
import { SectionHeading, Tabs } from '@/components/ui'
import { categoryBySlug } from '@/data/categories'
import { productById, productsIn } from '@/data/products'
import { cn } from '@/lib/cn'
import NotFound from './NotFound'

/** The same photo framed three ways, standing in for a multi-angle gallery. */
const views = [
  { label: 'Full view', className: 'scale-100' },
  { label: 'Close-up', className: 'scale-150' },
  { label: 'Detail', className: 'scale-[2] origin-[40%_62%]' },
]

const reviews = [
  { name: 'Ananya R.', stars: 5, text: 'Exactly as described and delivered a day early. Build quality is excellent.' },
  { name: 'Karthik S.', stars: 5, text: 'Easily the best upgrade I have made this year. Setup took five minutes.' },
  { name: 'Meera J.', stars: 4, text: 'Great value. Battery life is even better than the listing claims.' },
]

type TabKey = 'overview' | 'specs' | 'reviews'

export default function ProductPage() {
  const { id } = useParams()
  // Remount on product change so colour, quantity and tab reset.
  return <ProductDetail key={id} id={id} />
}

function ProductDetail({ id }: { id?: string }) {
  const product = productById(id)
  const { add, wish, isWished } = useProductActions()
  const [view, setView] = useState(0)
  const [colorIndex, setColorIndex] = useState(0)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<TabKey>('overview')

  if (!product) return <NotFound />

  const category = categoryBySlug(product.category)
  const color = product.colors[colorIndex]
  const wished = isWished(product.id)
  const related = productsIn(product.category).filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <div className="container-page pb-20">
      <PageIntro
        crumbs={[{ label: 'Shop', to: '/shop' }, { label: category?.name ?? 'Products', to: `/shop/${product.category}` }, { label: product.name }]}
        title={product.name}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="aspect-square overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface">
            <img src={product.image} alt={`${product.name}, ${views[view].label.toLowerCase()}`} className={cn('size-full object-cover transition-transform duration-500', views[view].className)} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setView(i)}
                aria-label={v.label}
                aria-pressed={view === i}
                className={cn('aspect-[4/3] overflow-hidden rounded-2xl border transition-colors cursor-pointer', view === i ? 'border-white' : 'border-white/10 hover:border-white/40')}
              >
                <img src={product.image} alt="" className={cn('size-full object-cover', v.className)} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-semibold tracking-[0.16em] uppercase" style={{ color: category?.accent }}>{product.brand}</span>
            <Rating value={product.rating} reviews={product.reviews} className="text-sm" />
          </div>
          <Price product={product} size="lg" className="mt-4" />
          <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>
          <p className="mt-5 max-w-lg text-[15px] text-white/85">{product.blurb}</p>

          <fieldset className="mt-7">
            <legend className="text-sm text-muted">
              Colour: <span className="font-semibold text-text">{color.name}</span>
            </legend>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIndex(i)}
                  aria-label={c.name}
                  aria-pressed={colorIndex === i}
                  className={cn('flex size-10 items-center justify-center rounded-full border-2 transition-colors cursor-pointer', colorIndex === i ? 'border-white' : 'border-transparent hover:border-white/40')}
                >
                  <span className="size-7 rounded-full border border-white/20" style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} />
            <button
              type="button"
              onClick={() => add(product, color, qty)}
              className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-sm font-semibold text-neutral-900 transition-colors hover:bg-primary-hover sm:flex-none cursor-pointer"
            >
              <ShoppingBag className="size-4.5" /> Add to bag
            </button>
            <button
              type="button"
              onClick={() => wish(product)}
              aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={wished}
              className="flex size-12 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/50 cursor-pointer"
            >
              <Heart className={cn('size-5', wished && 'fill-danger text-danger')} />
            </button>
          </div>

          <ul className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-sm sm:grid-cols-3">
            {[
              [Truck, 'Free delivery in 2–4 days'],
              [ShieldCheck, '2-year warranty'],
              [RotateCcw, '30-day returns'],
            ].map(([Icon, text]) => (
              <li key={text as string} className="flex items-center gap-2.5 text-white/85">
                <Icon className="size-4.5 shrink-0 text-muted" strokeWidth={1.6} /> {text as string}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-14">
        <Tabs<TabKey>
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'overview', label: 'Overview' },
            { value: 'specs', label: 'Specifications' },
            { value: 'reviews', label: 'Reviews', count: reviews.length },
          ]}
        />
        <div className="max-w-3xl pt-6" role="tabpanel">
          {tab === 'overview' && (
            <div className="space-y-4 text-[15px] text-white/85">
              <p>{product.blurb} Designed by {product.brand} and checked by our team before it ships.</p>
              <ul className="space-y-2">
                {product.specs.map(([label, value]) => (
                  <li key={label} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4.5 shrink-0 text-success" />
                    <span>
                      <span className="text-muted">{label}:</span> {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === 'specs' && (
            <dl className="divide-y divide-white/10 rounded-card border border-white/10">
              {[['Brand', product.brand], ...product.specs, ['Colours', product.colors.map((c) => c.name).join(', ')]].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 px-5 py-3.5 text-sm">
                  <dt className="text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab === 'reviews' && (
            <ul className="space-y-4">
              {reviews.map((r) => (
                <li key={r.name} className="rounded-card border border-white/10 bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{r.name}</span>
                    <Rating value={r.stars} />
                  </div>
                  <p className="mt-2 text-sm text-white/85">{r.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading eyebrow="Keep exploring" title="You may also" accent="like" action={{ label: `All ${category?.name.toLowerCase()}`, to: `/shop/${product.category}` }} />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
