import { Cable, Headphones, Laptop, Smartphone, Tablet, Watch, type LucideIcon } from 'lucide-react'

/**
 * The six hero categories, in display order.
 * `accent` / `accent2` drive the card outline, floor ring and glow while that category is active.
 * `image` is the photo shown on the hero ring card and the category tile.
 */
export interface Category {
  slug: string
  name: string
  icon: LucideIcon
  /** Photo shown on the ring card and category tile (falls back to the icon). */
  image?: string
  accent: string
  accent2: string
  headline: string
  headlineAccent: string
  tagline: string
}

export const categories: Category[] = [
  {
    slug: 'smartphones',
    image: '/images/hero/smartphones.jpg',
    name: 'Smartphones',
    icon: Smartphone,
    accent: '#a855f7',
    accent2: '#6d28d9',
    headline: 'Power,',
    headlineAccent: 'pocketed',
    tagline: 'Flagship speed that fits in the palm of your hand',
  },
  {
    slug: 'laptops',
    image: '/images/hero/laptops.jpg',
    name: 'Laptops',
    icon: Laptop,
    accent: '#4c6ef5',
    accent2: '#1e2f8f',
    headline: 'Work,',
    headlineAccent: 'unbound',
    tagline: 'Thin where it counts. Fast where it matters',
  },
  {
    slug: 'headphones',
    image: '/images/hero/headphones.jpg',
    name: 'Headphones',
    icon: Headphones,
    accent: '#f0a92b',
    accent2: '#d9730d',
    headline: 'Silence,',
    headlineAccent: 'engineered',
    tagline: 'Quiet when you want it. Detail when you need it',
  },
  {
    slug: 'smartwatches',
    image: '/images/hero/smartwatches.jpg',
    name: 'Smartwatches',
    icon: Watch,
    accent: '#2dd4bf',
    accent2: '#059669',
    headline: 'Time,',
    headlineAccent: 'reimagined',
    tagline: 'Health, calls and focus. All on your wrist',
  },
  {
    slug: 'tablets',
    image: '/images/hero/tablets.jpg',
    name: 'Tablets',
    icon: Tablet,
    accent: '#f472b6',
    accent2: '#db2777',
    headline: 'Canvas,',
    headlineAccent: 'unfolded',
    tagline: 'A bigger screen for your biggest ideas',
  },
  {
    slug: 'accessories',
    image: '/images/hero/accessories.jpg',
    name: 'Accessories',
    icon: Cable,
    accent: '#38bdf8',
    accent2: '#0284c7',
    headline: 'Details,',
    headlineAccent: 'perfected',
    tagline: 'The small things that complete your setup',
  },
]

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const categoryBySlug = (slug?: string) => categories.find((c) => c.slug === slug)
