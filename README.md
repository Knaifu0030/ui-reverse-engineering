# UI Reverse Engineering Challenge

A recreation of the reference website, built during the UI Reverse Engineering Challenge.

**Live demo:** _add deployment URL_ · **Report:** [docs/REPORT.md](docs/REPORT.md) · **Screenshots:** [screenshots/](screenshots/)

## Tech stack
React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · lucide-react · Playwright (screenshots)

## Getting started
```bash
npm install
npm run dev          # http://localhost:5173
```

Other scripts:
```bash
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build
npm run screenshots  # build first; captures every route at desktop/tablet/mobile into screenshots/
```
First time running screenshots on a new machine: `npx playwright install chromium`.

Demo login: any email + a password of 4 or more characters.

## Project structure
```
src/
  index.css            design tokens (colours, fonts, radii, shadows) via Tailwind @theme
  App.tsx              route map
  components/ui/       reusable primitives (Button, Input, Modal, Table, Tabs, Toast, …)
  components/layout/   PublicLayout, AppLayout (sidebar + topbar), ProtectedRoute
  pages/               one file per screen
  data/                navigation config + mock data
  lib/                 auth (mock), storage helpers, utilities
scripts/screenshot.mjs Playwright screenshot capture
docs/DESCRIBE.md       how we describe the reference site in prompts
docs/REPORT.md         implementation report
```

## Deployment
- **Vercel:** import the repo → framework "Vite" → deploy (`vercel.json` handles SPA routing).
- **Netlify:** build `npm run build`, publish `dist` (`public/_redirects` handles SPA routing).
