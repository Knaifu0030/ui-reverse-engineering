import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui'
import { publicNav, siteName } from '@/data/nav'

/** Marketing-style shell: sticky navbar (with mobile menu) + footer. */
export function PublicLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur">
        <div className="container-page flex h-topbar items-center justify-between gap-6">
          <Link to="/" className="text-lg font-bold text-text">
            {siteName}
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {publicNav.map((n) => (
              <NavLink key={n.label} to={n.to} className="text-sm font-medium text-muted transition-colors hover:text-text">
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/login">
              <Button>Get started</Button>
            </Link>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="border-t border-border bg-surface md:hidden animate-fade-in">
            <div className="container-page flex flex-col gap-1 py-3">
              {publicNav.map((n) => (
                <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className="rounded-btn px-3 py-2 text-sm font-medium hover:bg-surface-2">
                  {n.label}
                </Link>
              ))}
              <Link to="/login" onClick={() => setOpen(false)}>
                <Button fullWidth className="mt-2">Get started</Button>
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text">Privacy</a>
            <a href="#" className="hover:text-text">Terms</a>
            <a href="#" className="hover:text-text">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
