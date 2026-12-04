import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { partSteps } from '@/data/pcParts'

/** Teaser for the PC Builder: photo on the left, the build steps on the right. */
export function BuilderPromo() {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-white/10">
          <img src="/images/products/pc1.jpg" alt="Custom gaming PC with blue lighting" loading="lazy" className="size-full object-cover" />
          <span className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
          <p className="absolute bottom-5 left-5 rounded-full bg-black/60 px-4 py-2 text-[13px] font-semibold backdrop-blur">
            Built, tested and shipped in 5 days
          </p>
        </div>
        <div>
          <p className="flex items-center gap-3 text-[13px]">
            <span className="font-serif text-base">04</span>
            <span className="h-px w-10 bg-white/40" />
            <span className="font-semibold tracking-[0.16em] text-muted uppercase">PC Builder</span>
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.035em]">
            Your rig, <span className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">your rules</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15px] text-muted">
            Pick every part in {partSteps.length} quick steps. We check compatibility, assemble it by hand and stress-test it before it ships.
          </p>
          <ol className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
            {partSteps.map(({ key, label, icon: Icon }, i) => (
              <li key={key} className="flex items-center gap-2.5 text-sm font-medium">
                <span className="flex size-9 items-center justify-center rounded-full border border-white/15 text-info">
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </span>
                <span>
                  <span className="mr-1.5 font-serif text-muted">{i + 1}</span>
                  {label}
                </span>
              </li>
            ))}
          </ol>
          <Link
            to="/pc-builder"
            className="group mt-9 inline-flex h-12 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-semibold text-neutral-900 transition-transform hover:-translate-y-0.5"
          >
            Start building
            <span className="flex size-9 items-center justify-center rounded-full bg-info text-white transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
