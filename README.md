# NEXORA — UI Reverse Engineering Challenge

A recreation of the NEXORA reference storefront, built during the UI Reverse Engineering Challenge.

**Live demo:** _add deployment URL_ · **Report:** [docs/REPORT.md](docs/REPORT.md) · **Screenshots:** [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md)

![Home hero](screenshots/hero-03-headphones.png)

| Smartphones | Tablets | Mobile |
|---|---|---|
| ![Smartphones](screenshots/hero-01-smartphones.png) | ![Tablets](screenshots/hero-05-tablets.png) | <img src="screenshots/home-mobile.png" alt="Mobile" width="180"> |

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

Demo login: any email + a password of 4 or more characters.

## Project structure
```
src/
  index.css              design tokens (colours, fonts, radii, shadows) via Tailwind @theme
  App.tsx                route map
  data/categories.ts     the six categories: names, colours, hero copy, images
  data/nav.ts            site name, announcement text, navbar links
  components/hero/       Hero, RingCarousel (3D card ring), CategoryRail (timed list), hero.css
  components/layout/     AnnouncementBar, Navbar, PublicLayout, AppLayout, ProtectedRoute
  components/ui/         reusable primitives (Button, Input, Modal, Dropdown, Table, Tabs, Toast, …)
  pages/                 one file per screen
  lib/                   auth (demo), storage helpers, utilities
scripts/screenshot.mjs   Playwright screenshot capture
screenshots/             captured images of our build
docs/REPORT.md           implementation report
docs/SCREENSHOTS.md      screenshot gallery
docs/DESCRIBE.md         how we describe the reference site in prompts
```

## Deployment
- **Vercel:** import the repo → framework "Vite" → deploy (`vercel.json` handles SPA routing).
- **Netlify:** build `npm run build`, publish `dist` (`public/_redirects` handles SPA routing).
