import { BarChart3, FolderKanban, LayoutDashboard, Settings, Users, type LucideIcon } from 'lucide-react'

/** Edit these to match the reference site's navigation exactly (labels, order, icons). */
export const siteName = 'nexora'

export const announcement = 'Welcome to NEXORA – UI Reverse Engineering Challenge. Good luck!'

/** Top navbar links. "Shop" is rendered separately as a dropdown of categories. */
export const publicNav = [
  { label: 'New in', to: '/new-in' },
  { label: 'PC Builder', to: '/pc-builder' },
  { label: 'Offers', to: '/offers' },
]

export interface AppNavItem {
  label: string
  to: string
  icon: LucideIcon
  badge?: string
}

export const appNav: { section?: string; items: AppNavItem[] }[] = [
  {
    items: [
      { label: 'Dashboard', to: '/app', icon: LayoutDashboard },
      { label: 'Projects', to: '/app/projects', icon: FolderKanban, badge: '3' },
      { label: 'Team', to: '/app/team', icon: Users },
      { label: 'Reports', to: '/app/reports', icon: BarChart3 },
    ],
  },
  { section: 'Account', items: [{ label: 'Settings', to: '/app/settings', icon: Settings }] },
]
