# UI Reverse Engineering Challenge — working notes for Claude

Context: competition to recreate a reference website (NEXORA, a dark-themed electronics store). The team sees the site on a
separate laptop and can only give **text descriptions** (no URL, no screenshots).
Judging: visual similarity + functionality 40%, layout/components 20%, functional
accuracy 15%, responsiveness 10%, typography/colour/spacing 10%, code quality 5%.
Time-boxed (9:00–16:00), so speed and incremental, always-deployable progress matter.

## Stack
Vite + React 19 + TypeScript, Tailwind CSS v4, React Router 7, lucide-react icons.
Import alias `@/` → `src/`.

## Where things live
- `src/index.css` — **design tokens** (`@theme`). Change colours/fonts/radii/shadows here first.
  Font `<link>` is in `index.html`.
- `src/data/nav.ts` — site name, public nav, sidebar nav. `src/data/mock.ts` — mock content.
- `src/components/ui/` — primitives (Button, Input, Card, Badge, Modal, Dropdown, Tabs, Table, Toggle, Toast, Avatar, EmptyState, Spinner). Reuse/restyle before creating new ones.
- `src/components/layout/` — PublicLayout (navbar+footer), AppLayout (sidebar+topbar+mobile drawer), ProtectedRoute, PageHeader.
- `src/data/categories.ts` — the six Nexora categories (name, icon/image, accent colours, hero copy).
- `src/components/hero/` — home hero: `Hero` (state: step/cycle/paused), `RingCarousel` (3D draggable card ring, rAF-driven), `CategoryRail` (numbered list, 6s CSS progress line drives autoplay via `animationend`), `hero.css`. Don't name a class `ring` — it collides with Tailwind's `ring` utility (use `orbit-*`).
- `src/components/layout/Navbar.tsx`, `AnnouncementBar.tsx` — storefront header.
- `src/pages/` — one file per screen. `Placeholder` keeps unbuilt nav links working.
- `src/lib/auth.tsx` — mock auth (localStorage). `useLocalState` — persisted state for mock CRUD.
- `scripts/screenshot.mjs` — screenshots recreated screens at 1440/768/390 plus one hero shot per category. Add each newly recreated screen to its ROUTES.
- `docs/REPORT.md` (implementation report, incl. status table) and `docs/SCREENSHOTS.md` (gallery) are submission deliverables.

## Workflow per description prompt
1. Update tokens if global style info was given.
2. Build/adjust the screen using existing primitives; real text from the description.
3. Make every described interaction work (modals, dropdowns, filters, validation, toasts).
4. Check responsive behaviour (mobile nav, stacking grids, scrollable tables).
5. `npm run build` must pass, then `ROUTES=/path npm run screenshots` and look at the PNGs;
   describe our result back to the user so they can compare against the reference.
6. After each finished screen/feature: run `npm run build && npm run screenshots`, commit the refreshed
   PNGs, and update `docs/REPORT.md` (features, challenges, status table) and `docs/SCREENSHOTS.md`.
7. Commit small and often; push to the working branch.

## Rules
- Original code only (no copying reference source). Placeholder images/logos.
- Don't leave broken links: unbuilt routes → `Placeholder`.
