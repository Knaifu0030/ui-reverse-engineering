import { cn } from '@/lib/cn'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')

export function Avatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  return src ? (
    <img src={src} alt={name} className={cn('size-9 rounded-full object-cover', className)} />
  ) : (
    <span
      aria-label={name}
      className={cn('inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary', className)}
    >
      {initials(name)}
    </span>
  )
}
