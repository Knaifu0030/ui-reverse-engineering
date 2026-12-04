import { ProductGrid } from '@/components/shop/ProductGrid'
import { SectionHeading } from '@/components/ui'
import type { Product } from '@/data/products'

interface ProductSectionProps {
  index: string
  eyebrow: string
  title: string
  accent: string
  products: Product[]
  action: { label: string; to: string }
}

export function ProductSection({ products, ...heading }: ProductSectionProps) {
  return (
    <section className="container-page py-16 sm:py-20">
      <SectionHeading {...heading} />
      <ProductGrid products={products} />
    </section>
  )
}
