import type { ReactNode } from 'react'
import { formatPrice } from '@/lib/format'
import { FREE_SHIPPING_OVER, SHIPPING_FEE } from '@/lib/store'

export const PROMO_CODE = 'NEXORA10'
export const PROMO_RATE = 0.1

export function orderTotals(subtotal: number, promoApplied: boolean) {
  const discount = promoApplied ? Math.round(subtotal * PROMO_RATE) : 0
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE
  return { discount, shipping, total: subtotal - discount + shipping }
}

/** Price breakdown card shared by the bag and checkout. */
export function OrderSummary({ subtotal, promoApplied, children }: { subtotal: number; promoApplied: boolean; children?: ReactNode }) {
  const { discount, shipping, total } = orderTotals(subtotal, promoApplied)
  return (
    <div className="rounded-card border border-white/10 bg-surface p-6">
      <h2 className="font-display text-xl font-semibold tracking-tight">Order summary</h2>
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-success">
            <dt>Promo {PROMO_CODE}</dt>
            <dd>−{formatPrice(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-white/10 pt-4 text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      {children}
    </div>
  )
}
