import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocalState } from './useLocalState'

/** A bag line stores a snapshot, so catalogue products and custom PC builds share one shape. */
export interface BagItem {
  id: string
  name: string
  price: number
  qty: number
  image?: string
  detail?: string
  href?: string
}

interface StoreValue {
  bag: BagItem[]
  bagCount: number
  subtotal: number
  addToBag: (item: Omit<BagItem, 'qty'>, qty?: number) => void
  setQty: (id: string, qty: number) => void
  removeFromBag: (id: string) => void
  clearBag: () => void
  wishlist: string[]
  isWished: (productId: string) => boolean
  toggleWish: (productId: string) => boolean
}

export const FREE_SHIPPING_OVER = 999
export const SHIPPING_FEE = 99
export const MAX_QTY = 10

const StoreContext = createContext<StoreValue | null>(null)

/** Bag + wishlist, persisted to localStorage so they survive reloads. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useLocalState<BagItem[]>('store:bag', [])
  const [wishlist, setWishlist] = useLocalState<string[]>('store:wishlist', [])

  const addToBag = useCallback(
    (item: Omit<BagItem, 'qty'>, qty = 1) =>
      setBag((items) => {
        const existing = items.find((i) => i.id === item.id)
        return existing
          ? items.map((i) => (i.id === item.id ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
          : [...items, { ...item, qty: Math.min(MAX_QTY, qty) }]
      }),
    [setBag],
  )

  const setQty = useCallback(
    (id: string, qty: number) =>
      setBag((items) => items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : i))),
    [setBag],
  )

  const removeFromBag = useCallback((id: string) => setBag((items) => items.filter((i) => i.id !== id)), [setBag])
  const clearBag = useCallback(() => setBag([]), [setBag])

  const toggleWish = useCallback(
    (productId: string) => {
      const adding = !wishlist.includes(productId)
      setWishlist((ids) => (adding ? [...ids, productId] : ids.filter((id) => id !== productId)))
      return adding
    },
    [wishlist, setWishlist],
  )

  const value = useMemo<StoreValue>(
    () => ({
      bag,
      bagCount: bag.reduce((n, i) => n + i.qty, 0),
      subtotal: bag.reduce((sum, i) => sum + i.price * i.qty, 0),
      addToBag,
      setQty,
      removeFromBag,
      clearBag,
      wishlist,
      isWished: (id) => wishlist.includes(id),
      toggleWish,
    }),
    [bag, wishlist, addToBag, setQty, removeFromBag, clearBag, toggleWish],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
