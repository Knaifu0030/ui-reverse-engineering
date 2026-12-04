/**
 * Demo catalogue. Brands and products are fictional; photos are free-to-use stock images
 * stored in /public/images/products.
 */
export type Badge = 'New' | 'Sale' | 'Bestseller'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: number
  /** Original price when the product is discounted. */
  compareAt?: number
  image: string
  rating: number
  reviews: number
  badge?: Badge
  isNew?: boolean
  blurb: string
  specs: [label: string, value: string][]
  colors: ProductColor[]
}

const palettes: ProductColor[][] = [
  [
    { name: 'Midnight', hex: '#1f2430' },
    { name: 'Silver', hex: '#d4d4d8' },
    { name: 'Sand', hex: '#d4b483' },
  ],
  [
    { name: 'Graphite', hex: '#3f3f46' },
    { name: 'Ocean', hex: '#3b82f6' },
    { name: 'Rose', hex: '#f9a8d4' },
  ],
  [
    { name: 'Onyx', hex: '#18181b' },
    { name: 'Mint', hex: '#5eead4' },
  ],
]

const img = (name: string) => `/images/products/${name}.jpg`

type Row = [
  id: string,
  name: string,
  brand: string,
  category: string,
  price: number,
  compareAt: number | null,
  image: string,
  rating: number,
  reviews: number,
  badge: Badge | null,
  blurb: string,
  specs: string,
]

/** Specs are written as "Label: value | Label: value" to keep the table readable. */
const rows: Row[] = [
  // Smartphones
  ['aeris-x1-pro', 'Aeris X1 Pro', 'Aeris', 'smartphones', 89999, 99999, 'phone6', 4.8, 2140, 'Bestseller', 'Titanium frame, a 120 Hz display and a camera that loves the dark.', 'Display: 6.7" LTPO OLED, 120 Hz | Chip: A1 Fusion | Camera: 50 MP triple | Battery: 5000 mAh, 65 W'],
  ['lumen-note-12', 'Lumen Note 12', 'Lumen', 'smartphones', 34999, null, 'phone3', 4.5, 986, 'New', 'A big, bright screen and two-day battery at a friendly price.', 'Display: 6.6" AMOLED, 120 Hz | Chip: Helix 7 | Camera: 108 MP dual | Battery: 5200 mAh, 45 W'],
  ['volt-s24', 'Volt S24', 'Volt', 'smartphones', 64999, null, 'phone1', 4.6, 1312, null, 'Compact flagship with all-day speed and a flat, glare-free display.', 'Display: 6.1" OLED, 120 Hz | Chip: Volt V3 | Camera: 50 MP dual | Battery: 4300 mAh, 45 W'],
  ['kairo-one', 'Kairo One', 'Kairo', 'smartphones', 24999, 29999, 'phone8', 4.3, 754, 'Sale', 'Clean software, soft colours and a camera that just works.', 'Display: 6.4" OLED, 90 Hz | Chip: Helix 6 | Camera: 50 MP | Battery: 4600 mAh, 33 W'],
  ['aeris-x1', 'Aeris X1', 'Aeris', 'smartphones', 69999, null, 'phone4', 4.7, 1620, null, 'The everyday flagship: fast, light and built to last five years.', 'Display: 6.3" OLED, 120 Hz | Chip: A1 | Camera: 50 MP dual | Battery: 4500 mAh, 45 W'],
  ['lumen-lite-5g', 'Lumen Lite 5G', 'Lumen', 'smartphones', 17999, null, 'phone5', 4.2, 431, null, '5G speed and a pocketable build for less.', 'Display: 6.5" LCD, 90 Hz | Chip: Helix 5 | Camera: 48 MP | Battery: 5000 mAh, 25 W'],
  // Laptops
  ['aeris-studio-16', 'Aeris Studio 16', 'Aeris', 'laptops', 189999, null, 'laptop6', 4.9, 412, 'New', 'A 16-inch creator laptop with a mini-LED display and silent cooling.', 'Display: 16" mini-LED, 120 Hz | Chip: A1 Max, 12-core | Memory: 32 GB | Storage: 1 TB SSD'],
  ['volt-book-air-14', 'Volt Book Air 14', 'Volt', 'laptops', 94999, null, 'laptop3', 4.7, 1088, 'Bestseller', 'Fanless, 1.2 kg and good for an 18-hour day.', 'Display: 14" IPS, 2.8K | Chip: Volt V3 | Memory: 16 GB | Storage: 512 GB SSD'],
  ['nimbus-flex-13', 'Nimbus Flex 13', 'Nimbus', 'laptops', 74999, 84999, 'laptop5', 4.4, 623, 'Sale', 'An edge-to-edge 13-inch ultrabook that fits any bag.', 'Display: 13.4" IPS, FHD+ | Chip: Core 7 | Memory: 16 GB | Storage: 512 GB SSD'],
  ['onyx-blade-15', 'Onyx Blade 15', 'Onyx', 'laptops', 139999, null, 'laptop4', 4.6, 377, null, 'Desktop-class graphics in a 15-inch aluminium body.', 'Display: 15.6" QHD, 240 Hz | Graphics: RTX-class 8 GB | Memory: 32 GB | Storage: 1 TB SSD'],
  ['kairo-book-14', 'Kairo Book 14', 'Kairo', 'laptops', 54999, null, 'laptop1', 4.3, 540, null, 'A dependable 14-inch laptop for study and work.', 'Display: 14" IPS, FHD | Chip: Core 5 | Memory: 8 GB | Storage: 512 GB SSD'],
  // Headphones
  ['pulse-anc-700', 'Pulse ANC 700', 'Pulse', 'headphones', 24999, 29999, 'head7', 4.8, 3204, 'Bestseller', 'Adaptive noise cancelling with 40 hours of battery.', 'Type: Over-ear, wireless | ANC: Adaptive, 8 mics | Battery: 40 h | Charging: USB-C, 5 min = 4 h'],
  ['onyx-quiet-45', 'Onyx Quiet 45', 'Onyx', 'headphones', 27999, null, 'head5', 4.7, 918, 'New', 'Studio-tuned sound and the softest ear cushions we stock.', 'Type: Over-ear, wireless | ANC: Hybrid | Battery: 45 h | Codec: LDAC, AAC'],
  ['pulse-studio', 'Pulse Studio', 'Pulse', 'headphones', 14999, null, 'head1', 4.5, 1476, null, 'Punchy, balanced sound for long listening sessions.', 'Type: Over-ear, wireless | ANC: Standard | Battery: 30 h | Weight: 250 g'],
  ['lumen-air-max', 'Lumen Air Max', 'Lumen', 'headphones', 19999, null, 'head8', 4.4, 702, null, 'Lightweight on-ears in soft, warm tones.', 'Type: On-ear, wireless | ANC: Standard | Battery: 28 h | Weight: 215 g'],
  ['volt-monitor-pro', 'Volt Monitor Pro', 'Volt', 'headphones', 8999, null, 'head2', 4.3, 389, null, 'Wired reference headphones for mixing and editing.', 'Type: Over-ear, wired | Driver: 45 mm | Impedance: 38 Ω | Cable: 3 m detachable'],
  ['nimbus-h3', 'Nimbus H3', 'Nimbus', 'headphones', 21999, 25999, 'head3', 4.6, 811, 'Sale', 'Quiet commutes, clear calls and a case that folds flat.', 'Type: Over-ear, wireless | ANC: Hybrid | Battery: 35 h | Mics: 6, beam-forming'],
  // Smartwatches
  ['kairo-watch-9', 'Kairo Watch 9', 'Kairo', 'smartwatches', 41999, null, 'watch2', 4.8, 1980, 'New', 'Brighter display, faster chip and a full day of health tracking.', 'Case: 45 mm aluminium | Display: LTPO OLED, 2000 nits | Battery: 36 h | Water: 50 m'],
  ['kairo-watch-se', 'Kairo Watch SE', 'Kairo', 'smartwatches', 24999, 29999, 'watch3', 4.6, 2412, 'Sale', 'The essentials: fitness, calls and payments on your wrist.', 'Case: 44 mm aluminium | Display: OLED | Battery: 18 h | Water: 50 m'],
  ['volt-active-2', 'Volt Active 2', 'Volt', 'smartwatches', 21999, null, 'watch5', 4.5, 866, 'Bestseller', 'Built for training, with dual-band GPS and a week of battery.', 'Case: 46 mm polymer | GPS: Dual-band | Battery: 7 days | Water: 100 m'],
  ['pulse-fit-pro', 'Pulse Fit Pro', 'Pulse', 'smartwatches', 12999, null, 'watch7', 4.3, 1204, null, 'A light sports watch with a breathable band.', 'Case: 42 mm | Sensors: HR, SpO2 | Battery: 5 days | Water: 50 m'],
  ['onyx-chrono', 'Onyx Chrono', 'Onyx', 'smartwatches', 17999, null, 'watch8', 4.4, 512, null, 'Matte black, sapphire glass and an always-on face.', 'Case: 44 mm steel | Glass: Sapphire | Battery: 4 days | Water: 50 m'],
  ['lumen-band-classic', 'Lumen Band Classic', 'Lumen', 'smartwatches', 6999, null, 'watch1', 4.1, 298, null, 'A minimalist hybrid watch with a 30-day battery.', 'Case: 40 mm | Type: Hybrid | Battery: 30 days | Strap: Silicone, 20 mm'],
  // Tablets
  ['aeris-tab-pro-12', 'Aeris Tab Pro 12', 'Aeris', 'tablets', 84999, null, 'tab1', 4.8, 1422, 'Bestseller', 'A 12.9-inch canvas with a laptop-class chip.', 'Display: 12.9" mini-LED, 120 Hz | Chip: A1 Max | Storage: 256 GB | Pen: Supported'],
  ['aeris-tab-air', 'Aeris Tab Air', 'Aeris', 'tablets', 54999, null, 'tab3', 4.7, 1105, 'New', 'Thin, colourful and powerful enough for real work.', 'Display: 11" IPS, 60 Hz | Chip: A1 | Storage: 128 GB | Pen: Supported'],
  ['nimbus-pad-11', 'Nimbus Pad 11', 'Nimbus', 'tablets', 39999, 46999, 'tab6', 4.4, 640, 'Sale', 'A do-everything tablet with a keyboard-ready stand.', 'Display: 11" IPS, 90 Hz | Chip: Helix 7 | Storage: 128 GB | Speakers: Quad'],
  ['kairo-pad-mini', 'Kairo Pad Mini', 'Kairo', 'tablets', 44999, null, 'tab4', 4.5, 388, null, 'One-handed size, full-size performance.', 'Display: 8.3" IPS | Chip: Helix 7 | Storage: 128 GB | Weight: 295 g'],
  ['volt-canvas-10', 'Volt Canvas 10', 'Volt', 'tablets', 29999, null, 'tab5', 4.2, 276, null, 'A paper-like screen for notes and sketches.', 'Display: 10.3" matte | Pen: Included | Storage: 64 GB | Battery: 2 weeks'],
  ['lumen-slate', 'Lumen Slate', 'Lumen', 'tablets', 19999, null, 'tab7', 4.1, 512, null, 'An easy-going tablet for reading and streaming.', 'Display: 10.1" IPS | Chip: Helix 5 | Storage: 64 GB | Battery: 12 h'],
  // Accessories
  ['pulse-buds-pro', 'Pulse Buds Pro', 'Pulse', 'accessories', 18999, null, 'acc5', 4.7, 4120, 'Bestseller', 'Tiny earbuds with big noise cancelling.', 'Type: In-ear, wireless | ANC: Adaptive | Battery: 6 h + 24 h case | Rating: IPX4'],
  ['onyx-glide-mouse', 'Onyx Glide Mouse', 'Onyx', 'accessories', 5999, null, 'acc8', 4.6, 932, 'New', 'A 59 g wireless mouse with a 26K sensor.', 'Sensor: 26,000 DPI | Weight: 59 g | Battery: 90 h | Connection: 2.4 GHz, Bluetooth'],
  ['volt-keys-slim', 'Volt Keys Slim', 'Volt', 'accessories', 7499, null, 'acc2', 4.4, 588, null, 'A low-profile keyboard that pairs with three devices.', 'Layout: Full size | Keys: Scissor | Battery: 4 months | Connection: Bluetooth'],
  ['nimbus-charge-65', 'Nimbus Charge 65', 'Nimbus', 'accessories', 3499, 4499, 'acc3', 4.5, 1310, 'Sale', 'One 65 W charger for your laptop, tablet and phone.', 'Output: 65 W GaN | Ports: 2 USB-C, 1 USB-A | Cable: 2 m included | Weight: 110 g'],
  ['pulse-buds-neo', 'Pulse Buds Neo', 'Pulse', 'accessories', 6999, null, 'acc7', 4.3, 2044, null, 'Everyday earbuds with a low-latency game mode.', 'Type: In-ear, wireless | Latency: 45 ms | Battery: 7 h + 28 h case | Rating: IPX4'],
  ['kairo-pods-case', 'Kairo Pods Case', 'Kairo', 'accessories', 1499, null, 'acc6', 4.2, 367, null, 'Shock-proof cases with a carabiner, in three finishes.', 'Fit: Kairo & Pulse buds | Material: Polycarbonate | Charging: Wireless-ready | Clip: Aluminium'],
]

export const products: Product[] = rows.map(
  ([id, name, brand, category, price, compareAt, image, rating, reviews, badge, blurb, specs], i) => ({
    id,
    name,
    brand,
    category,
    price,
    compareAt: compareAt ?? undefined,
    image: img(image),
    rating,
    reviews,
    badge: badge ?? undefined,
    isNew: badge === 'New',
    blurb,
    specs: specs.split(' | ').map((s) => s.split(': ') as [string, string]),
    colors: palettes[i % palettes.length],
  }),
)

export const brands = [...new Set(products.map((p) => p.brand))].sort()
export const maxPrice = Math.max(...products.map((p) => p.price))

export const productById = (id?: string) => products.find((p) => p.id === id)
export const productsIn = (category: string) => products.filter((p) => p.category === category)
export const discountOf = (p: Product) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0)
