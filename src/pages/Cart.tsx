import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { PageIntro } from '@/components/layout/PageIntro'
import { OrderSummary, PROMO_CODE } from '@/components/shop/OrderSummary'
import { QuantityStepper } from '@/components/shop/QuantityStepper'
import { EmptyState, useToast } from '@/components/ui'
import { formatPrice } from '@/lib/format'
import { useLocalState } from '@/lib/useLocalState'
import { useStore } from '@/lib/store'

export default function Cart() {
  const { bag, bagCount, subtotal, setQty, removeFromBag } = useStore()
  const toast = useToast()
  const [promoApplied, setPromoApplied] = useLocalState('store:promo', false)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')

  const applyPromo = (e: FormEvent) => {
    e.preventDefault()
    if (code.trim().toUpperCase() !== PROMO_CODE) return setCodeError('That code is not valid')
    setCodeError('')
    setCode('')
    setPromoApplied(true)
    toast('Promo applied: 10% off')
  }

  return (
    <div className="container-page pb-20">
      <PageIntro crumbs={[{ label: 'Bag' }]} title="Your" accent="bag">
        {bagCount > 0 && `${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
      </PageIntro>

      {bag.length === 0 ? (
        <div className="rounded-card border border-white/10 bg-surface">
          <EmptyState
            icon={<ShoppingBag />}
            title="Your bag is empty"
            description="Find something you like and it will show up here."
            action={<Link to="/shop" className="mt-2 flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-neutral-900 hover:bg-primary-hover">Start shopping</Link>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <ul className="divide-y divide-white/10 rounded-card border border-white/10 bg-surface">
            {bag.map((item) => (
              <li key={item.id} className="flex gap-4 p-4 sm:p-5">
                <Link to={item.href ?? '#'} className="size-20 shrink-0 overflow-hidden rounded-2xl bg-surface-2 sm:size-24">
                  {item.image && <img src={item.image} alt="" className="size-full object-cover" />}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={item.href ?? '#'} className="font-display text-[17px] font-semibold tracking-tight hover:underline hover:underline-offset-4">{item.name}</Link>
                      {item.detail && <p className="mt-0.5 text-[13px] text-muted">{item.detail}</p>}
                    </div>
                    <span className="shrink-0 text-sm font-semibold">{formatPrice(item.price * item.qty)}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <QuantityStepper size="sm" value={item.qty} onChange={(q) => setQty(item.id, q)} />
                    <button
                      type="button"
                      onClick={() => {
                        removeFromBag(item.id)
                        toast(`${item.name} removed`, 'info')
                      }}
                      className="flex items-center gap-1.5 text-[13px] font-semibold text-muted hover:text-danger cursor-pointer"
                    >
                      <Trash2 className="size-4" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="lg:sticky lg:top-24">
            <OrderSummary subtotal={subtotal} promoApplied={promoApplied}>
              {!promoApplied && (
                <form onSubmit={applyPromo} noValidate className="mt-5">
                  <div className="flex gap-2">
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      aria-invalid={!!codeError}
                      className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-transparent px-4 text-sm uppercase outline-none placeholder:text-muted placeholder:normal-case focus:border-white/60"
                    />
                    <button type="submit" className="h-11 rounded-full border border-white/15 px-5 text-sm font-semibold hover:border-white/60 cursor-pointer">Apply</button>
                  </div>
                  {codeError ? <p role="alert" className="mt-2 text-xs text-danger">{codeError}</p> : <p className="mt-2 text-xs text-muted">Try {PROMO_CODE} for 10% off.</p>}
                </form>
              )}
              <Link to="/checkout" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-neutral-900 transition-colors hover:bg-primary-hover">
                Checkout <ArrowRight className="size-4" />
              </Link>
              <Link to="/shop" className="mt-3 block text-center text-[13px] font-semibold text-muted hover:text-text">Continue shopping</Link>
            </OrderSummary>
          </div>
        </div>
      )}
    </div>
  )
}
