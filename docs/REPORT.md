# Implementation Report — UI Reverse Engineering Challenge

**Project:** NEXORA storefront recreation
**Team:** _team name — members_
**Live demo:** _deployment URL_
**Repository:** https://github.com/Knaifu0030/ui-reverse-engineering
**Screenshots:** [docs/SCREENSHOTS.md](SCREENSHOTS.md) (source images in [`/screenshots`](../screenshots))

![Home hero — Headphones](../screenshots/hero-03-headphones.jpg)

## 1. Technologies & tools

| Area | Choice | Why |
|---|---|---|
| Framework | React 19 + TypeScript | Component model, type safety |
| Build tool | Vite | Instant dev server, fast production builds |
| Styling | Tailwind CSS v4 + design tokens (`src/index.css`) | The whole UI re-themes from one file |
| Animation | CSS 3D transforms, CSS keyframes, `@property` colour tweening, a small `requestAnimationFrame` loop | No animation library needed; smooth and light |
| Routing | React Router 7 | Multi-screen navigation, protected routes |
| Icons | lucide-react | Consistent icon set |
| Fonts | Inter (UI), Inter Tight (hero copy), Instrument Serif italic (accent word, numerals) | Closest match to the reference typography, chosen by description since the font name was not visible |
| State | React context + `localStorage` | Bag, wishlist, PC build and session survive reloads without a backend |
| Images | Unsplash stock photos, stored locally | Free to use; no hot-linking at run time |
| Screenshots / QA | Playwright (`npm run screenshots`) | Captures every screen at 3 breakpoints + each hero state |
| AI assistant | Claude Code | Turning written descriptions and hand sketches into code |
| Hosting | _Vercel / Netlify_ | Static hosting with SPA rewrites |

## 2. Development steps

1. **Project setup** — Vite + React + TypeScript + Tailwind starter with design tokens, reusable UI primitives,
   routing and a screenshot script.
2. **Observation protocol** — the reference site is only visible on a separate laptop, so each screen was
   described in writing and with hand sketches (see [DESCRIBE.md](DESCRIBE.md)), then built from that description.
3. **Design system** — theme tokens (background, surfaces, text, radii, pill buttons) and the six
   category colour pairs (`src/data/categories.ts`). The store is light (white background, near-black text);
   a `theme-dark` scope flips the same tokens for the hero, so one set of components serves both.
4. **Header** — announcement strip and navbar (logo, Shop dropdown, links, search, wishlist, bag, sign in).
5. **Home hero** — category copy, 3D card ring with photos, floor plate and glow, numbered category rail with a
   timed progress line, drag hint and scroll cue; then two rounds of fixes from reference feedback.
6. **Catalogue and state** — typed product data (35 products, 6 categories), bag and wishlist stored in
   `localStorage`, single price formatter.
7. **Store pages** — home sections, product listing with filters, product detail, bag, checkout, wishlist,
   PC Builder, sign in / create account, footer and 404.
8. **Verification loop** — after each change: production build, automated screenshots at 1440 / 768 / 390 px,
   scripted browser tests of the hero and of the full shopping flow, and a sideways-overflow check at phone width.
9. **Deployment and final screenshots.**

## 3. Key features implemented

### Header and footer
- Announcement strip with status dot.
- Sticky navbar: logo, **Shop** dropdown listing the six categories, New in, PC Builder, Offers, working search,
  wishlist and bag icons with live count badges, and Sign in (or an account menu with Sign out when signed in).
- Below 1024 px the links and search move into a toggle menu.
- The navbar slides away while you scroll down and returns on the first scroll up.
- Dark footer with shop, explore and account links, closing on a large brushed-silver "nexora" wordmark.
- **Circle cursor** — a solid dot replaces the pointer on mouse devices (black on white pages, white on the dark
  hero and footer) and turns purple over anything clickable; touch devices are left alone.
- **Two themes from one token set** — the hero is dark, the rest of the store is white. The strip and navbar are
  dark while they sit over the hero and turn white once you scroll past it or open any other page.
- **Purple hover** — solid buttons turn purple with a soft glow; outlined buttons, nav links and icon buttons pick
  up a purple edge or tint.

### Home
- **Hero** — per-category counter, label, two-line headline (sans + italic serif), tagline and "Shop …" button.
- **3D card ring** — photo cards on a level glowing plate, each leaning slightly and floating; three visible at a
  time; the ring turns the shortest way to the selected card and scales to fit the space available.
- **Colour switching** — card outline, plate, glow, label, button arrow and watermark tween to the active
  category's colour (purple, navy, gold, turquoise, pink, sky blue).
- **Glossy cards** — fixed sheen, a light band that sweeps across on hover, a glare that follows the pointer, a
  lift on hover; non-active cards are dimmed.
- **Category rail** — the active item's line fills over 6 seconds in its colour, then the hero advances.
  Hovering the rail holds the current item; clicking selects one and its line restarts when the mouse leaves.
- **Drag the ring** (mouse or touch, snaps to the nearest card), clickable side cards, animated scroll cue,
  faint lowercase "nexora" watermark.
- **Sections below the hero** — perks strip, category tiles that glow in their own colour, new arrivals,
  offer banner with a live countdown to midnight, best sellers, PC Builder teaser, newsletter sign-up with validation.

### Shop
- `/shop`, `/shop/:category`, `/new-in`, `/offers` share one listing page.
- Category pills, brand checkboxes, max-price slider, sort (featured, price up/down, top rated) and text search.
- Every filter lives in the URL, so results survive a reload and can be shared. Empty state with "Clear filters".
- Product cards: photo, badge (New / Sale / Bestseller), rating, price with discount, wishlist heart, quick add.

### Product detail
- Gallery with three views, brand, rating, price and % off, colour swatches, quantity stepper, Add to bag, wishlist.
- Tabs for overview, specifications and reviews; related products.

### Bag and checkout
- Bag: line items with quantity steppers, remove, promo code (`NEXORA10`, with an error for wrong codes),
  free-delivery rule, order summary. Persists across reloads.
- Checkout: delivery form with per-field validation, payment method choice, order summary, and an
  order-confirmed screen that empties the bag.

### Wishlist, PC Builder, account
- Wishlist: saved products grid with empty state.
- PC Builder: seven steps with three options each, one-click presets, live total and progress, and
  "Add build to bag" once every part is chosen. The build is remembered between visits.
- Sign in / create account with inline validation, show/hide password and a demo session.

### Responsiveness
- Every page checked at 1440, 768 and 390 px; no sideways scrolling at phone width.
- Hero stacks copy above a scaled ring; grids drop from 4 to 3 to 2 columns; filters collapse behind a button;
  summaries move below the content.
- Honors `prefers-reduced-motion`.

### Code quality
- Typed data model; content, colours and prices live in data files, not in components.
- Small focused components with documented props; shared pieces (`ProductCard`, `OrderSummary`, `PageIntro`,
  `SectionHeading`) reused across pages.
- One store context for bag and wishlist; one formatter for currency.
- Hero autoplay is driven by the progress line's CSS animation (`animationend`), so the visual timer and the
  logic cannot drift apart. Ring transforms are written straight to the DOM from one animation loop.

## 4. Challenges faced

| Challenge | How we solved it |
|---|---|
| The AI assistant could not see the reference site (no URL, no screenshots) | A structured description protocol plus hand sketches, and a question template sent back after each build to close the gaps |
| Three cards looked too thin on a true 6-card circle | Compressed the angular spacing (50°) and placed each card by its shortest signed distance from the front, hiding the ones facing away |
| Colours inside gradients do not animate in CSS | Registered the accent colours with `@property` so gradients, borders and glows tween together |
| Glow shadows on 3D-transformed cards rendered as hard-edged boxes | Replaced outer box-shadows with a radial-gradient halo layer behind each card |
| A class named `ring` drew an unexpected white box | It collided with Tailwind's `ring` utility; renamed the component classes to `orbit-*` |
| Keeping the 6-second timer, hover-hold and click behaviour in sync | Single source of truth: the CSS progress animation; React only stores step, restart key and paused flag |
| Ring had to stay clear of the text and category list at every screen size | The ring measures its container (`ResizeObserver`) and scales to fit both width and height |
| The hero is dark but every other section and page is white | Tokens default to light; a `theme-dark` class re-declares them for the hero. The announcement strip and navbar take that class only while the hero is under them, then turn white |
| Client-side navigation crashed on one route | `window.scrollTo` returns a Promise in current Chrome; an effect was returning it. Found with a scripted flow test and fixed |
| Verifying animation-heavy UI quickly | Scripted Playwright run that checks auto-advance timing, hover-hold, drag and click, plus per-state screenshots |

## 5. Screenshots

Full gallery: [docs/SCREENSHOTS.md](SCREENSHOTS.md).

| Desktop | Tablet | Mobile |
|---|---|---|
| ![Desktop](../screenshots/home-desktop.jpg) | ![Tablet](../screenshots/home-tablet.jpg) | ![Mobile](../screenshots/home-mobile.jpg) |

## 6. Status

| Screen / part | Status |
|---|---|
| Header, footer | Done |
| Home — hero | Done, matched to the reference through two feedback rounds; five categories still use our own headline copy |
| Home — sections below the hero | Done (our own design; the reference was not described) |
| Shop, category, new in, offers | Done (our own design) |
| Product detail | Done (our own design) |
| Bag, checkout | Done (our own design; demo only, no payment is taken) |
| Wishlist, PC Builder, sign in | Done (our own design) |

Catalogue: brands and products are fictional. Photos are free-to-use stock images from Unsplash, stored in
`public/images`.
