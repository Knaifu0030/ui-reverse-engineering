/**
 * Capture screenshots of every screen at desktop / tablet / mobile widths.
 * Used for (a) the submission's required screenshots and (b) visually checking the build.
 *
 *   npm run build && npm run screenshots               -> serves dist/ via `vite preview`
 *   BASE_URL=http://localhost:5173 npm run screenshots -> uses an already-running dev server
 *   ROUTES=/,/cart npm run screenshots                 -> only these routes
 *
 * First time on a new laptop: npx playwright install chromium
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

// Demo state so the bag, checkout, wishlist and builder screens are not empty (keys match src/lib/store.tsx).
const bagItem = (id, name, price, image, detail, qty = 1) => ({ id: `${id}:${detail}`, name, price, image: `/images/products/${image}.jpg`, detail, href: `/product/${id}`, qty })
const SEED = {
  'store:bag': [
    bagItem('pulse-anc-700', 'Pulse ANC 700', 24999, 'head7', 'Onyx'),
    bagItem('kairo-watch-9', 'Kairo Watch 9', 41999, 'watch2', 'Onyx'),
    bagItem('nimbus-charge-65', 'Nimbus Charge 65', 3499, 'acc3', 'Onyx', 2),
  ],
  'store:wishlist': ['aeris-x1-pro', 'aeris-studio-16', 'onyx-quiet-45', 'aeris-tab-pro-12'],
  'store:pc-build': { cpu: 'cpu-8', board: 'board-x', gpu: 'gpu-12', ram: 'ram-32', storage: 'ssd-1' },
}

// Keep in sync with src/App.tsx.
// `heroStates` also captures the home hero once per category (desktop only); `seed` loads the demo state first.
const ALL_ROUTES = [
  { path: '/', name: 'home', heroStates: true },
  { path: '/shop', name: 'shop' },
  { path: '/shop/headphones', name: 'category' },
  { path: '/product/pulse-anc-700', name: 'product' },
  { path: '/offers', name: 'offers' },
  { path: '/pc-builder', name: 'pc-builder', seed: true },
  { path: '/wishlist', name: 'wishlist', seed: true },
  { path: '/cart', name: 'cart', seed: true },
  { path: '/checkout', name: 'checkout', seed: true },
  { path: '/login', name: 'login' },
]

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
]

const PORT = 4173
const OUT = 'screenshots'
const only = process.env.ROUTES?.split(',')
const routes = only ? ALL_ROUTES.filter((r) => only.includes(r.path)) : ALL_ROUTES
const jpeg = { type: 'jpeg', quality: 82 }

let server
let base = process.env.BASE_URL
if (!base) {
  base = `http://localhost:${PORT}`
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
  for (let i = 0; i < 50; i++) {
    try { await fetch(base); break } catch { await new Promise((r) => setTimeout(r, 200)) }
  }
}

// Cloud containers ship Chromium at this path; on a laptop Playwright's own download is used.
const executablePath = process.env.CHROME_PATH ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined)
const browser = await chromium.launch(executablePath ? { executablePath } : {})
mkdirSync(OUT, { recursive: true })

/** Scroll through the page once so lazy-loaded images are present in full-page shots. */
const loadLazyImages = (page) =>
  page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto'
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
    await Promise.all([...document.images].map((img) => img.complete || new Promise((r) => (img.onload = img.onerror = r))))
  })

try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: Number(process.env.SCALE ?? 1),
    })
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(base)

    for (const r of routes) {
      await page.evaluate(
        ([seed, state]) => {
          localStorage.clear()
          if (seed) for (const [key, value] of Object.entries(state)) localStorage.setItem(key, JSON.stringify(value))
        },
        [!!r.seed, SEED],
      )
      await page.goto(base + r.path, { waitUntil: 'networkidle' })
      await loadLazyImages(page)
      await page.waitForTimeout(400)
      const file = `${OUT}/${r.name}-${vp.name}.jpg`
      await page.screenshot({ path: file, fullPage: true, ...jpeg })
      console.log('✓', file)

      if (r.heroStates && vp.name === 'desktop') {
        const items = page.locator('.rail-item')
        for (let i = 0; i < (await items.count()); i++) {
          const label = (await items.nth(i).innerText()).split('\n').pop().trim().toLowerCase()
          await items.nth(i).click()
          await page.mouse.move(vp.width / 2, 130) // leave the rail so the progress line runs
          await page.waitForTimeout(1800)
          const shot = `${OUT}/hero-${String(i + 1).padStart(2, '0')}-${label}.jpg`
          await page.screenshot({ path: shot, ...jpeg })
          console.log('✓', shot)
        }
      }
    }
    if (errors.length) console.warn(`  console errors @ ${vp.name}:\n   - ` + [...new Set(errors)].join('\n   - '))
    await ctx.close()
  }
} finally {
  await browser.close()
  server?.kill()
}
