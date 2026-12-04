import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="font-serif text-8xl italic">404</p>
      <h1 className="font-display text-3xl font-semibold tracking-[-0.03em]">This page went missing</h1>
      <p className="max-w-sm text-[15px] text-muted">The link may be broken, or the product may have sold out.</p>
      <div className="mt-2 flex gap-3">
        <Link to="/" className="flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-neutral-900 hover:bg-primary-hover">Go home</Link>
        <Link to="/shop" className="flex h-11 items-center rounded-full border border-white/15 px-6 text-sm font-semibold hover:border-white/60">Browse the shop</Link>
      </div>
    </div>
  )
}
