import { announcement } from '@/data/nav'

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/70 bg-black/30">
      <p className="container-page flex min-h-9 items-center justify-center gap-2.5 py-1.5 text-center text-[13px] font-medium sm:text-sm">
        <span className="size-2 shrink-0 rounded-full bg-secondary shadow-[0_0_10px_var(--color-secondary)]" />
        {announcement}
      </p>
    </div>
  )
}
