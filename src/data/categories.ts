import { Cable, Headphones, Laptop, Smartphone, Tablet, Watch, type LucideIcon } from 'lucide-react'

/**
 * The six hero categories, in display order.
 * `accent` / `accent2` drive the card outline, floor ring and glow while that category is active.
 * Replace headline / tagline copy and add `image` (product cut-out) once the real content is known.
 */
export interface Category {
  slug: string
  name: string
  icon: LucideIcon
  /** Optional product image shown on the ring card instead of the icon. */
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
