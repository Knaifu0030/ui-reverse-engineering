import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Banknote, CreditCard, PackageCheck, Smartphone } from 'lucide-react'
import { PageIntro } from '@/components/layout/PageIntro'
import { OrderSummary, orderTotals } from '@/components/shop/OrderSummary'
import { Button, Input } from '@/components/ui'
import { useAuth } from '@/lib/auth'
import { formatPrice } from '@/lib/format'
import { load, remove } from '@/lib/storage'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/cn'

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', test: (v: string) => v.trim().length >= 2, error: 'Enter your full name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', test: (v: string) => /^\S+@\S+\.\S+$/.test(v), error: 'Enter a valid email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', test: (v: string) => /^\+?\d[\d\s]{8,13}$/.test(v.trim()), error: 'Enter a valid phone number' },
  { name: 'address', label: 'Address', autoComplete: 'street-address', test: (v: string) => v.trim().length >= 6, error: 'Enter your delivery address', wide: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2', test: (v: string) => v.trim().length >= 2, error: 'Enter your city' },
  { name: 'pin', label: 'PIN code', autoComplete: 'postal-code', test: (v: string) => /^\d{6}$/.test(v.trim()), error: 'Enter a 6-digit PIN code' },
] as const

type FieldName = (typeof fields)[number]['name']

const payments = [
  { id: 'card', label: 'Card', note: 'Credit or debit', icon: CreditCard },
  { id: 'upi', label: 'UPI', note: 'Pay with any UPI app', icon: Smartphone },
  { id: 'cod', label: 'Cash on delivery', note: 'Pay when it arrives', icon: Banknote },
]

export default function Checkout() {
  const { bag, subtotal, clearBag } = useStore()
  const { user } = useAuth()
  const promoApplied = load('store:promo', false)
  const [values, setValues] = useState<Record<FieldName, string>>({ name: user?.name ?? '', email: user?.email ?? '', phone: '', address: '', city: '', pin: '' })
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [payment, setPayment] = useState('card')
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<{ id: string; total: number } | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    for (const f of fields) if (!f.test(values[f.name])) next[f.name] = f.error
    setErrors(next)
    if (Object.keys(next).length) return

    setPlacing(true)
    await new Promise((r) => setTimeout(r, 900))
    setOrder({ id: `NX-${Date.now().toString().slice(-6)}`, total: orderTotals(subtotal, promoApplied).total })
    clearBag()
    remove('store:promo')
  }

  if (order) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
          <PackageCheck className="size-8" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.035em]">
          Order <span className="font-serif text-[1.06em] font-normal italic">confirmed</span>
        </h1>
        <p className="mt-3 max-w-md text-[15px] text-muted">
          Thanks, {values.name.split(' ')[0]}. Order <span className="font-semibold text-text">{order.id}</span> for {formatPrice(order.total)} is on its way. A confirmation was sent to {values.email}.
        </p>
        <Link to="/shop" className="mt-8 flex h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-neutral-900 hover:bg-primary-hover">Keep shopping</Link>
      </div>
    )
  }

  if (bag.length === 0) return <Navigate to="/cart" replace />

  return (
    <div className="container-page pb-20">
      <PageIntro crumbs={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} title="Secure" accent="checkout" />
      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-6">
          <section className="rounded-card border border-white/10 bg-surface p-6">
            <h2 className="font-display text-xl font-semibold tracking-tight">Delivery details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className={cn('wide' in f && f.wide && 'sm:col-span-2')}>
                  <Input
                    label={f.label}
                    type={'type' in f ? f.type : 'text'}
                    autoComplete={f.autoComplete}
                    value={values[f.name]}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    error={errors[f.name]}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-card border border-white/10 bg-surface p-6">
            <h2 className="font-display text-xl font-semibold tracking-tight">Payment</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
              {payments.map(({ id, label, note, icon: Icon }) => (
                <label
                  key={id}
                  className={cn('flex cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-colors', payment === id ? 'border-white bg-white/5' : 'border-white/15 hover:border-white/40')}
                >
                  <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} className="sr-only" />
                  <Icon className="size-5" strokeWidth={1.6} />
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="text-xs text-muted">{note}</span>
                </label>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">Demo store: no payment is taken.</p>
          </section>
        </div>

        <div className="lg:sticky lg:top-24">
          <OrderSummary subtotal={subtotal} promoApplied={promoApplied}>
            <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
              {bag.map((item) => (
                <li key={item.id} className="flex items-center gap-3 text-sm">
                  <span className="size-11 shrink-0 overflow-hidden rounded-xl bg-surface-2">{item.image && <img src={item.image} alt="" className="size-full object-cover" />}</span>
                  <span className="min-w-0 flex-1 truncate">{item.name}</span>
                  <span className="text-muted">× {item.qty}</span>
                </li>
              ))}
            </ul>
            <Button type="submit" fullWidth size="lg" loading={placing} className="mt-6">Place order</Button>
          </OrderSummary>
        </div>
      </form>
    </div>
  )
}
