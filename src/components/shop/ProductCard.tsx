import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { categoryBySlug } from '@/data/categories'
import type { Product } from '@/data/products'
import { cn } from '@/lib/cn'
import { Price } from './Price'
import { Rating } from './Rating'
import { useProductActions } from './useProductActions'

const badgeTone = {
  New: 'bg-primary text-primary-fg',
  Sale: 'bg-danger text-white',
  Bestseller: 'bg-accent text-neutral-950',
} as const

/** Catalogue tile: photo, badge, wishlist toggle, quick add. Hover tint uses the category colour. */
export function ProductCard({ product }: { product: Product }) {
  const { add, wish, isWished } = useProductActions()
  const wished = isWished(product.id)
  const accent = categoryBySlug(product.category)?.accent ?? '#fff'

  return (
    <article
      className="group relative flex flex-col rounded-card border border-text/10 bg-bg p-3 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-(--tint) hover:shadow-[0_18px_40px_-22px_var(--tint)]"
      style={{ '--tint': accent } as CSSProperties}
    >
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden rounded-[0.9rem] bg-surface-2">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className={cn('absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-bold', badgeTone[product.badge])}>
            {product.badge}
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={() => wish(product)}
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={wished}
        className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75 cursor-pointer"
      >
        <Heart className={cn('size-4.5', wished && 'fill-danger text-danger')} />
      </button>

      <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">{product.brand}</span>
          <Rating value={product.rating} />
        </div>
        <h3 className="mt-1 font-display text-[17px] leading-snug font-semibold tracking-tight">
          <Link to={`/product/${product.id}`} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Price product={product} />
          <button
            type="button"
            onClick={() => add(product)}
            aria-label={`Add ${product.name} to bag`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full btn-primary hover:scale-110 cursor-pointer"
          >
            <ShoppingBag className="size-4.5" />
          </button>
        </div>
      </div>
    </article>
  )
}
