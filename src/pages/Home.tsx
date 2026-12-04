import { Hero } from '@/components/hero/Hero'
import { BuilderPromo } from '@/components/home/BuilderPromo'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { Newsletter } from '@/components/home/Newsletter'
import { OfferBanner } from '@/components/home/OfferBanner'
import { Perks } from '@/components/home/Perks'
import { ProductSection } from '@/components/home/ProductSection'
import { products } from '@/data/products'

const newIn = products.filter((p) => p.isNew).slice(0, 4)
const bestsellers = products.filter((p) => p.badge === 'Bestseller').slice(0, 4)

export default function Home() {
  return (
    <>
      <Hero />
      <div id="explore">
        <Perks />
        <CategoryGrid />
        <ProductSection index="02" eyebrow="Just landed" title="New" accent="arrivals" products={newIn} action={{ label: 'See all new in', to: '/new-in' }} />
        <OfferBanner />
        <ProductSection index="03" eyebrow="Most loved" title="Best" accent="sellers" products={bestsellers} action={{ label: 'Shop all', to: '/shop?sort=rating' }} />
        <BuilderPromo />
        <Newsletter />
      </div>
    </>
  )
}
