import { Link } from 'react-router-dom'
import { ArrowRight, Layers, ShieldCheck, Zap } from 'lucide-react'
import { Button, Card } from '@/components/ui'

/** Placeholder landing page — rebuild section by section from the reference description. */
const features = [
  { icon: Zap, title: 'Fast', text: 'Placeholder feature copy. Replace with text from the reference.' },
  { icon: ShieldCheck, title: 'Secure', text: 'Placeholder feature copy. Replace with text from the reference.' },
  { icon: Layers, title: 'Flexible', text: 'Placeholder feature copy. Replace with text from the reference.' },
]

export default function Home() {
  return (
    <>
      <section className="container-page py-20 text-center sm:py-28">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Hero headline goes here</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">Supporting sub-headline text from the reference site.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/login">
            <Button size="lg" rightIcon={<ArrowRight className="size-4" />}>Get started</Button>
          </Link>
          <Button size="lg" variant="outline">Learn more</Button>
        </div>
      </section>

      <section id="features" className="container-page grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="p-6">
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-btn bg-primary/10 text-primary">
              <Icon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </Card>
        ))}
      </section>
    </>
  )
}
