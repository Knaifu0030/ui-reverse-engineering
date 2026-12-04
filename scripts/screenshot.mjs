/**
 * Capture screenshots of every route at desktop / tablet / mobile widths.
 * Used for (a) the submission's required screenshots and (b) visually checking the build.
 *
 *   npm run build && npm run screenshots              -> serves dist/ via `vite preview`
 *   BASE_URL=http://localhost:5173 npm run screenshots -> uses an already-running dev server
 *   ROUTES=/,/login npm run screenshots                -> only these routes
 *
 * First time on a new laptop: npx playwright install chromium
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

// Keep in sync with src/App.tsx. Only screens recreated from the reference are listed.
// `heroStates: true` also captures the home hero once per category (desktop viewport only).
const ALL_ROUTES = [
  { path: '/', name: 'home', heroStates: true },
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

try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: Number(process.env.SCALE ?? 1),
    })
    // Seed a mock session so protected routes render (matches src/lib/auth.tsx).
    await ctx.addInitScript(() => {
      if (!location.pathname.startsWith('/login')) {
        localStorage.setItem('auth:user', JSON.stringify({ id: 'u1', name: 'Demo User', email: 'demo@example.com' }))
      }
    })
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    for (const r of routes) {
      await page.goto(base + r.path, { waitUntil: 'networkidle' })
      await page.waitForTimeout(300)
      const file = `${OUT}/${r.name}-${vp.name}.png`
      await page.screenshot({ path: file, fullPage: true })
      console.log('✓', file)

      if (r.heroStates && vp.name === 'desktop') {
        const items = page.locator('.rail-item')
        for (let i = 0; i < (await items.count()); i++) {
          const label = (await items.nth(i).innerText()).split('\n').pop().trim().toLowerCase()
          await items.nth(i).click()
          await page.mouse.move(vp.width / 2, 320) // leave the rail so the progress line runs
          await page.waitForTimeout(1800)
          const shot = `${OUT}/hero-${String(i + 1).padStart(2, '0')}-${label}.png`
          await page.screenshot({ path: shot })
          console.log('✓', shot)
        }
      }
    }
    if (errors.length) console.warn(`  console errors @ ${vp.name}:\n   - ` + errors.join('\n   - '))
    await ctx.close()
  }
} finally {
  await browser.close()
  server?.kill()
}
