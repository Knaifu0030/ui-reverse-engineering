import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Heart, LogOut, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { Avatar, Dropdown, useToast } from '@/components/ui'
import { categories } from '@/data/categories'
import { publicNav, siteName } from '@/data/nav'
import { useAuth } from '@/lib/auth'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/cn'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn('text-base font-bold transition-colors hover:text-white', isActive ? 'text-white' : 'text-white/85')

const iconButton =
  'relative flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 cursor-pointer'

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-neutral-950">
      {count > 99 ? '99+' : count}
    </span>
  )
}

function SearchField({ className }: { className?: string }) {
  const navigate = useNavigate()
  const { search } = useLocation()
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q')?.toString().trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
  }
  return (
    <form role="search" onSubmit={onSubmit} key={search} className={cn('relative', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-white" />
      <input
        name="q"
        type="search"
        defaultValue={new URLSearchParams(search).get('q') ?? ''}
        placeholder="Search devices, brands…"
        aria-label="Search devices, brands"
        className="h-10 w-full rounded-full bg-white/15 pr-4 pl-10.5 text-sm text-white outline-none transition-colors placeholder:text-white/70 focus:bg-white/20 focus:ring-2 focus:ring-white/30"
      />
    </form>
  )
}

/** Store navbar: logo, Shop dropdown + links, search, wishlist, bag, sign in / account. Collapses to a menu below lg. */
export function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const { bagCount, wishlist } = useStore()
  const toast = useToast()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md">
      <div className="container-page flex h-topbar items-center gap-4 xl:gap-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${siteName} home`}>
          <span className="flex size-9 items-center justify-center rounded-[0.65rem] bg-white text-lg font-extrabold text-bg">N</span>
          <span className="text-lg font-semibold tracking-tight lowercase">{siteName}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:ml-2 xl:gap-9" aria-label="Main">
          <Dropdown
            align="left"
            trigger={
              <button className="flex items-center gap-1 text-base font-bold text-white/85 transition-colors hover:text-white cursor-pointer">
                Shop <ChevronDown className="size-4" strokeWidth={2.5} />
              </button>
            }
            items={categories.map((c) => ({
              label: c.name,
              icon: <span className="size-2 rounded-full" style={{ background: c.accent }} />,
              onClick: () => navigate(`/shop/${c.slug}`),
            }))}
          />
          {publicNav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <SearchField className="mr-1 hidden w-56 lg:block xl:w-72" />
          <Link to="/wishlist" aria-label="Wishlist" className={iconButton}>
            <Heart className="size-5.5" />
            <CountBadge count={wishlist.length} />
          </Link>
          <Link to="/cart" aria-label={`Bag, ${bagCount} items`} className={iconButton}>
            <ShoppingBag className="size-5.5" />
            <CountBadge count={bagCount} />
          </Link>
          {user ? (
            <Dropdown
              className="ml-1"
              trigger={
                <button className="flex rounded-full cursor-pointer" aria-label="Account menu">
                  <Avatar name={user.name} className="size-10 bg-white text-neutral-900" />
                </button>
              }
              items={[
                { label: <span className="font-semibold">{user.name}</span> },
                { divider: true, label: '' },
                { label: 'Wishlist', icon: <Heart />, onClick: () => navigate('/wishlist') },
                { label: 'Bag', icon: <ShoppingBag />, onClick: () => navigate('/cart') },
                { divider: true, label: '' },
                { label: 'Sign out', icon: <LogOut />, danger: true, onClick: () => { logout(); toast('Signed out', 'info') } },
              ]}
            />
          ) : (
            <Link
              to="/login"
              state={{ from: pathname }}
              className="ml-1 hidden h-10 items-center rounded-full bg-white px-5 text-sm font-bold text-neutral-900 transition-colors hover:bg-primary-hover sm:flex"
            >
              Sign in
            </Link>
          )}
          <button className={cn(iconButton, 'lg:hidden')} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-fade-in border-t border-white/10 bg-bg lg:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col gap-1 py-4">
            <SearchField className="mb-3" />
            <p className="px-3 pt-1 pb-1 text-xs font-semibold tracking-widest text-muted uppercase">Shop</p>
            <div className="grid grid-cols-2 gap-1">
              {categories.map((c) => (
                <Link key={c.slug} to={`/shop/${c.slug}`} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/10">
                  <span className="size-2 rounded-full" style={{ background: c.accent }} />
                  {c.name}
                </Link>
              ))}
            </div>
            <div className="my-2 h-px bg-white/10" />
            {publicNav.map((n) => (
              <Link key={n.to} to={n.to} className="rounded-xl px-3 py-2.5 text-base font-bold hover:bg-white/10">
                {n.label}
              </Link>
            ))}
            {!user && (
              <Link to="/login" className="mt-3 flex h-11 items-center justify-center rounded-full bg-white text-sm font-bold text-neutral-900 sm:hidden">
                Sign in
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
