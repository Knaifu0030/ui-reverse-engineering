import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PageIntro } from '@/components/layout/PageIntro'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { EmptyState } from '@/components/ui'
import { products } from '@/data/products'
import { useStore } from '@/lib/store'

export default function Wishlist() {
  const { wishlist } = useStore()
  const saved = products.filter((p) => wishlist.includes(p.id))

  return (
    <div className="container-page pb-20">
      <PageIntro crumbs={[{ label: 'Wishlist' }]} title="Your" accent="wishlist">
        {saved.length > 0 && `${saved.length} saved ${saved.length === 1 ? 'item' : 'items'}`}
      </PageIntro>
      {saved.length > 0 ? (
        <ProductGrid products={saved} />
      ) : (
        <div className="rounded-card border border-white/10 bg-surface">
          <EmptyState
            icon={<Heart />}
            title="Nothing saved yet"
            description="Tap the heart on any product to keep it here for later."
            action={<Link to="/shop" className="mt-2 flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-neutral-900 hover:bg-primary-hover">Browse products</Link>}
          />
        </div>
      )}
    </div>
  )
}
