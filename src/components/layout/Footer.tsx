import { Link } from 'react-router-dom'
import { categories } from '@/data/categories'
import { siteName } from '@/data/nav'

const columns = [
  { title: 'Shop', links: categories.map((c) => ({ label: c.name, to: `/shop/${c.slug}` })) },
  {
    title: 'Explore',
    links: [
      { label: 'New in', to: '/new-in' },
      { label: 'Offers', to: '/offers' },
      { label: 'PC Builder', to: '/pc-builder' },
      { label: 'All products', to: '/shop' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', to: '/login' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Bag', to: '/cart' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="theme-dark overflow-hidden bg-[#111113]">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteName} home`}>
            <span className="flex size-9 items-center justify-center rounded-[0.65rem] bg-text text-lg font-extrabold text-bg">N</span>
            <span className="text-lg font-semibold tracking-tight lowercase">{siteName}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">Phones, laptops, audio and everything that plugs into them. Engineered picks, honest prices.</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[13px] font-semibold tracking-[0.16em] text-muted uppercase">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-text/85 transition-colors hover:text-secondary hover:underline hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-text/10">
        <p className="container-page flex flex-col justify-between gap-2 py-5 text-[13px] text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {siteName}. Demo store built for the UI Reverse Engineering Challenge.</span>
          <span>Product photos: Unsplash</span>
        </p>
      </div>
      <p
        aria-hidden
        className="silver-text -mb-[0.08em] text-center font-display text-[clamp(5rem,23vw,22rem)] leading-none font-semibold tracking-[-0.05em] lowercase select-none"
      >
        {siteName}
      </p>
    </footer>
  )
}
