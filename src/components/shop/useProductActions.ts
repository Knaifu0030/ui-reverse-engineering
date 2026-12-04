import { type Product, type ProductColor } from '@/data/products'
import { useStore } from '@/lib/store'
import { useToast } from '@/components/ui'

/** Add-to-bag / wishlist handlers that also show a toast. Shared by cards and the product page. */
export function useProductActions() {
  const { addToBag, toggleWish, isWished } = useStore()
  const toast = useToast()

  const add = (product: Product, color: ProductColor = product.colors[0], qty = 1) => {
    addToBag(
      {
        id: `${product.id}:${color.name}`,
        name: product.name,
        price: product.price,
        image: product.image,
        detail: color.name,
        href: `/product/${product.id}`,
      },
      qty,
    )
    toast(`${product.name} added to your bag`)
  }

  const wish = (product: Product) => {
    const added = toggleWish(product.id)
    toast(added ? `${product.name} saved to your wishlist` : `${product.name} removed from your wishlist`, 'info')
  }

  return { add, wish, isWished }
}
