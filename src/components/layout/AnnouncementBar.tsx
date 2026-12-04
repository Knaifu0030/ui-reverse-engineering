import { announcement } from '@/data/nav'

export function AnnouncementBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? 'theme-dark border-b border-white/70 bg-[#131315]' : 'border-b border-text/10 bg-surface'}>
      <p className="container-page flex min-h-9 items-center justify-center gap-2.5 py-1.5 text-center text-[13px] font-medium sm:text-sm">
        <span className="size-2 shrink-0 rounded-full bg-secondary shadow-[0_0_10px_var(--color-secondary)]" />
        {announcement}
      </p>
    </div>
  )
}
