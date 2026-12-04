import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { useToast } from '@/components/ui'

export function Newsletter() {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address')
    setError('')
    setEmail('')
    toast("You're on the list. Welcome to nexora.")
  }

  return (
    <section className="container-page pb-20 sm:pb-28">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
        <span className="pointer-events-none absolute -top-40 left-1/2 size-96 -translate-x-1/2 rounded-full bg-secondary/25 blur-3xl" />
        <h2 className="relative font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.035em]">
          First to know, <span className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">first to save</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-[15px] text-muted">Launches, restocks and member-only offers. One email a week, no noise.</p>
        <form onSubmit={onSubmit} noValidate className="relative mx-auto mt-8 max-w-md">
          <div className="flex items-center rounded-full border border-white/15 bg-black/30 p-1.5 focus-within:border-white/50">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address"
              aria-invalid={!!error}
              className="h-10 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-muted"
            />
            <button type="submit" className="flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-primary-hover cursor-pointer">
              Subscribe <ArrowRight className="size-4" />
            </button>
          </div>
          {error && <p role="alert" className="mt-2 text-left text-xs text-danger">{error}</p>}
        </form>
      </div>
    </section>
  )
}
