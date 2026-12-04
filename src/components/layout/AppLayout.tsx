import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Menu, Search, Settings, User, X } from 'lucide-react'
import { Avatar, Button, Dropdown } from '@/components/ui'
import { appNav, siteName } from '@/data/nav'
import { useAuth } from '@/lib/auth'
import { cn } from '@/lib/cn'

/** Dashboard shell: fixed sidebar on desktop, slide-in drawer on mobile, top bar with search + user menu. */
export function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [drawer, setDrawer] = useState(false)

  useEffect(() => setDrawer(false), [pathname])

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-topbar items-center justify-between px-5">
        <Link to="/app" className="text-lg font-bold">{siteName}</Link>
        <button className="lg:hidden text-muted cursor-pointer" onClick={() => setDrawer(false)} aria-label="Close menu">
          <X className="size-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {appNav.map((group, gi) => (
          <div key={gi} className="space-y-1">
            {group.section && <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">{group.section}</p>}
            {group.items.map(({ label, to, icon: Icon, badge }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/app'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-btn px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-surface-2 hover:text-text',
                  )
                }
              >
                <Icon className="size-4.5" />
                <span className="flex-1">{label}</span>
                {badge && <span className="rounded-full bg-primary px-2 text-xs text-primary-fg">{badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </div>
  )

  return (
    <div className="min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-sidebar border-r border-border bg-surface lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] bg-surface shadow-pop animate-pop-in">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-sidebar">
        <header className="sticky top-0 z-20 flex h-topbar items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu />
          </Button>
          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              placeholder="Search…"
              className="h-10 w-full rounded-input border border-border bg-surface-2 pr-3 pl-9 text-sm outline-none focus:border-primary focus:bg-surface"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <Bell className="size-5" />
              <span className="absolute top-2 right-2 size-2 rounded-full bg-danger" />
            </Button>
            <Dropdown
              trigger={
                <button className="flex items-center gap-2 rounded-btn p-1 hover:bg-surface-2 cursor-pointer">
                  <Avatar name={user?.name ?? 'User'} className="size-8" />
                  <span className="hidden text-sm font-medium md:block">{user?.name}</span>
                </button>
              }
              items={[
                { label: 'Profile', icon: <User />, onClick: () => navigate('/app/settings') },
                { label: 'Settings', icon: <Settings />, onClick: () => navigate('/app/settings') },
                { divider: true, label: '' },
                { label: 'Log out', icon: <LogOut />, danger: true, onClick: () => { logout(); navigate('/login') } },
              ]}
            />
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
