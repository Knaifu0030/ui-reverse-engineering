import { Star } from 'lucide-react'
import { formatCount } from '@/lib/format'
import { cn } from '@/lib/cn'

/** Star + numeric rating; pass `reviews` to append the review count. */
export function Rating({ value, reviews, className }: { value: number; reviews?: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs text-muted', className)} aria-label={`Rated ${value} out of 5`}>
      <Star className="size-3.5 fill-warning text-warning" />
      <span className="font-semibold text-text">{value.toFixed(1)}</span>
      {reviews !== undefined && <span>({formatCount(reviews)})</span>}
    </span>
  )
}
