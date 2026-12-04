# UI Reverse Engineering Challenge — working notes for Claude

Context: competition to recreate a reference website (NEXORA, an electronics store: dark hero, white everywhere else). The team sees the site on a
separate laptop and can only give **text descriptions** (no URL, no screenshots).
Judging: visual similarity + functionality 40%, layout/components 20%, functional
accuracy 15%, responsiveness 10%, typography/colour/spacing 10%, code quality 5%.
Time-boxed (9:00–16:00), so speed and incremental, always-deployable progress matter.

## Stack
Vite + React 19 + TypeScript, Tailwind CSS v4, React Router 7, lucide-react icons.
Import alias `@/` → `src/`.

## Where things live
- `src/index.css` — **design tokens** (`@theme`). Change colours/fonts/radii/shadows here first.
  Tokens default to the **light** theme; the class `theme-dark` flips them for a subtree (hero, and the
  announcement bar + navbar while the hero is under them — `useOverHero` in `PublicLayout`). `dark:` targets that scope.
  Don't hard-code `white`/`black` except on top of photos: use `text-text`, `border-text/10`, `bg-bg`, `bg-surface`.
  Buttons: `btn-primary` (solid pill, purple + glow on hover) and `btn-quiet` (outline, purple edge/text on hover).
  Font `<link>` is in `index.html`.
- `src/data/` — `categories.ts` (six categories: accent colours, hero copy, photo), `products.ts` (35 fictional
  products as compact rows), `pcParts.ts` (builder steps/presets), `nav.ts` (site name, announcement, links).
- `src/lib/` — `store.tsx` (bag + wishlist context, localStorage), `auth.tsx` (demo auth), `format.ts`
  (currency: change once here), `useLocalState`, `useCountdown`.
- `src/components/hero/` — home hero: `Hero` (state: step/cycle/paused), `RingCarousel` (3D draggable card ring, rAF-driven, scales to its container), `CategoryRail` (6s CSS progress line drives autoplay via `animationend`), `hero.css`. Don't name a class `ring` — it collides with Tailwind's `ring` utility (use `orbit-*`).
- `src/components/home/` — sections below the hero. `src/components/shop/` — ProductCard, ProductGrid, Price, Rating, QuantityStepper, OrderSummary, `useProductActions`.
- `src/components/layout/` — AnnouncementBar, Navbar (hides on scroll down, returns on scroll up), Footer (dark, silver wordmark), PublicLayout, PageIntro (breadcrumb + title), ScrollToTop.
- `src/components/ui/` — primitives (Button, Input, Dropdown, Tabs, Toast, Avatar, EmptyState, Spinner, SectionHeading, Cursor).
  `Cursor` is the solid circle pointer (mounted once in `App`; styles under `.site-cursor` in `index.css`); it goes purple over
  anything matching its `CLICKABLE` selector, so new clickable non-button elements need `role="button"`.
- `src/pages/` — one file per screen (Home, Shop, Product, Cart, Checkout, Wishlist, PcBuilder, Login, NotFound).
- `public/images/hero` (ring-card photos, named by category slug) and `public/images/products` — Unsplash photos.
  Only `images.unsplash.com` is reachable from the cloud session; `unsplash.com` search is not.
- `scripts/screenshot.mjs` — screenshots every screen at 1440/768/390 (JPEG) plus one hero shot per category; seeds demo bag/wishlist. Add each new screen to its ROUTES.
- `docs/REPORT.md` (implementation report, incl. status table) and `docs/SCREENSHOTS.md` (gallery) are submission deliverables.

## Gotchas
- An effect must not return a non-function: `useEffect(() => window.scrollTo(0, 0))` crashes in current Chrome
  (scrollTo returns a Promise). Always use braces in effect bodies.
- Parts of the site beyond the hero are our own design; the reference has only been described for the hero.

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
- Original code only (no copying reference source).
- Don't leave broken links: every nav/footer link must resolve to a real route.
