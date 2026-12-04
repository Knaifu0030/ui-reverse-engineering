import { Lock, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

const perks = [
  { icon: Truck, title: 'Free delivery', text: 'On orders over ₹999' },
  { icon: ShieldCheck, title: '2-year warranty', text: 'On every device' },
  { icon: RotateCcw, title: '30-day returns', text: 'No questions asked' },
  { icon: Lock, title: 'Secure checkout', text: 'Cards, UPI and COD' },
]

export function Perks() {
  return (
    <section aria-label="Why shop with us" className="border-y border-white/10">
      <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-6 py-7 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15">
              <Icon className="size-5" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block text-sm font-semibold">{title}</span>
              <span className="block text-[13px] text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
