import { discountOf, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/cn'

/** Current price, with the struck-through original and % off when discounted. */
export function Price({ product, size = 'md', className }: { product: Product; size?: 'md' | 'lg'; className?: string }) {
  const off = discountOf(product)
  return (
    <span className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
      <span className={cn('font-semibold', size === 'lg' ? 'text-3xl tracking-tight' : 'text-base')}>{formatPrice(product.price)}</span>
      {product.compareAt && (
        <>
          <s className={cn('text-muted', size === 'lg' ? 'text-base' : 'text-xs')}>{formatPrice(product.compareAt)}</s>
          <span className={cn('font-semibold text-success', size === 'lg' ? 'text-sm' : 'text-xs')}>{off}% off</span>
        </>
      )}
    </span>
  )
}
