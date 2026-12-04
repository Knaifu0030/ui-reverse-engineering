# NEXORA — UI Reverse Engineering Challenge

A recreation of the NEXORA reference storefront, built during the UI Reverse Engineering Challenge.

**Live demo:** _add deployment URL_ · **Report:** [docs/REPORT.md](docs/REPORT.md) · **Screenshots:** [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md)

![Home hero](screenshots/hero-03-headphones.jpg)

| Smartphones | Tablets | Mobile |
|---|---|---|
| ![Smartphones](screenshots/hero-01-smartphones.jpg) | ![Tablets](screenshots/hero-05-tablets.jpg) | <img src="screenshots/home-mobile.jpg" alt="Mobile" width="180"> |

## Tech stack
React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · lucide-react · CSS 3D transforms · Playwright (screenshots)

## Getting started
```bash
npm install
npm run dev          # http://localhost:5173
```

Other scripts:
```bash
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build
npm run screenshots  # build first; captures every screen at desktop/tablet/mobile + each hero colour state into screenshots/
```
First time running screenshots on a new machine: `npx playwright install chromium`.

Demo sign-in: any email + a password of 4 or more characters. No payment is taken at checkout.

## Project structure
```
src/
  index.css              design tokens (colours, fonts, radii, shadows) via Tailwind @theme
  App.tsx                route map
  data/                  categories (colours, hero copy), products, PC parts, navigation
  lib/                   store (bag + wishlist), auth (demo), price formatting, storage helpers
  components/hero/       Hero, RingCarousel (3D card ring), CategoryRail (timed list), hero.css
  components/home/       sections below the hero
  components/shop/       ProductCard, ProductGrid, Price, Rating, QuantityStepper, OrderSummary
  components/layout/     AnnouncementBar, Navbar, Footer, PublicLayout, PageIntro
  components/ui/         reusable primitives (Button, Input, Dropdown, Tabs, Toast, …)
  pages/                 Home, Shop, Product, Cart, Checkout, Wishlist, PcBuilder, Login, NotFound
public/images/           product and hero photos (Unsplash)
scripts/screenshot.mjs   Playwright screenshot capture
screenshots/             captured images of our build
docs/REPORT.md           implementation report
docs/SCREENSHOTS.md      screenshot gallery
docs/DESCRIBE.md         how we describe the reference site in prompts
```

## Pages
`/` home · `/shop` and `/shop/:category` listing with filters · `/new-in` · `/offers` · `/product/:id` ·
`/pc-builder` · `/wishlist` · `/cart` · `/checkout` · `/login`

Promo code for the bag: `NEXORA10`.

## Deployment
- **Vercel:** import the repo → framework "Vite" → deploy (`vercel.json` handles SPA routing).
- **Netlify:** build `npm run build`, publish `dist` (`public/_redirects` handles SPA routing).
