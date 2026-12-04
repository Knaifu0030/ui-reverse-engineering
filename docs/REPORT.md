# Implementation Report — UI Reverse Engineering Challenge

**Project:** NEXORA storefront recreation
**Team:** _team name — members_
**Live demo:** _deployment URL_
**Repository:** https://github.com/Knaifu0030/ui-reverse-engineering
**Screenshots:** [docs/SCREENSHOTS.md](SCREENSHOTS.md) (source images in [`/screenshots`](../screenshots))

![Home hero — Headphones](../screenshots/hero-03-headphones.png)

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
| Screenshots / QA | Playwright (`npm run screenshots`) | Captures every screen at 3 breakpoints + each hero state |
| AI assistant | Claude Code | Turning written descriptions and hand sketches into code |
| Hosting | _Vercel / Netlify_ | Static hosting with SPA rewrites |

## 2. Development steps

1. **Project setup** — Vite + React + TypeScript + Tailwind starter with design tokens, reusable UI primitives
   (button, input, modal, dropdown, tabs, table, toast), layouts, routing and a screenshot script.
2. **Observation protocol** — the reference site is only visible on a separate laptop, so each screen was
   described in writing and with hand sketches (see [DESCRIBE.md](DESCRIBE.md)), then built from that description.
3. **Design system** — dark theme tokens (background, surfaces, text, radii, pill buttons) and the six
   category colour pairs (`src/data/categories.ts`).
4. **Header** — announcement strip and navbar (logo, Shop dropdown, links, search, wishlist, bag, sign in),
   collapsing to a menu on tablet/mobile.
5. **Home hero** — category copy, 3D card ring, floor ring and glow, numbered category rail with a timed
   progress line, drag hint and scroll cue.
6. **Interaction logic** — autoplay, hover-hold, click-to-select, drag-to-rotate, colour switching.
7. **Verification loop** — after each change: production build, automated screenshots at 1440 / 768 / 390 px,
   a scripted browser test of the interactions, then comparison against the reference and fix-up prompts.
8. **Deployment and final screenshots.**

## 3. Key features implemented

### Header
- Announcement strip with status dot.
- Sticky navbar: logo, **Shop** dropdown listing the six categories, New in, PC Builder, Offers, search field,
  wishlist, bag and Sign in button.
- Below 1024 px the links and search move into a toggle menu.

### Home hero
- **Per-category content** — counter (`03 / 06`), category label, two-line headline (bold sans + italic serif),
  tagline and "Shop …" button all change with the active category, with a staggered rise-in transition.
- **3D card ring** — cards sit on a level glowing plate in 3D space, each leaning slightly and gently floating;
  three are visible at a time and the ring turns the shortest way to the selected card. The ring scales to
  fit the space available (width and height).
- **Colour switching** — card outline, floor ring, glow, label, button arrow and watermark tween to the active
  category's colour (purple, navy, gold, turquoise, pink, sky blue).
- **Glossy cards** — fixed sheen, a light band that sweeps across on hover, a glare that follows the pointer,
  and a lift on hover. Non-active cards are dimmed.
- **Category rail** — six numbered items; the active item's line fills over 6 seconds in its colour, then the
  hero advances. Inactive items are grey.
- **Hover-hold** — while the mouse is over the rail nothing advances; clicking an item selects it and holds it,
  and its line starts loading from zero once the mouse leaves.
- **Drag the ring** — drag horizontally (mouse or touch) to rotate; it snaps to the nearest card. Side cards
  can also be clicked.
- **Scroll cue** — thin vertical line with a looping fill animation.
- **Watermark** — large, very faint lowercase "nexora" lettering centred behind the rail, fading in from the
  left and tinted with the active colour.

### Sign in
- Email/password form with inline validation messages, show/hide password, loading state and a
  session stored in `localStorage` (demo auth).

### Responsiveness
- Desktop: copy left, ring right, rail along the bottom.
- Tablet / mobile: copy stacks above a scaled-down ring; the rail becomes a 3 × 2 grid; navbar collapses.
- Honors `prefers-reduced-motion` (floating animations off).

### Code quality
- Typed data model for categories; content and colours live in data files, not in components.
- Small focused components (`Hero`, `RingCarousel`, `CategoryRail`) with documented props.
- Autoplay is driven by the progress line's CSS animation (`animationend`), so the visual timer and the
  logic can never drift apart; pausing is just `animation-play-state`.
- Ring transforms are written directly to the DOM from one animation loop (no per-frame React re-render).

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
| Verifying animation-heavy UI quickly | Scripted Playwright run that checks auto-advance timing, hover-hold, drag and click, plus per-state screenshots |

## 5. Screenshots

Full gallery: [docs/SCREENSHOTS.md](SCREENSHOTS.md).

| Desktop | Tablet | Mobile |
|---|---|---|
| ![Desktop](../screenshots/home-desktop.png) | ![Tablet](../screenshots/home-tablet.png) | ![Mobile](../screenshots/home-mobile.png) |

## 6. Status

| Screen / part | Status |
|---|---|
| Header (announcement + navbar) | Done |
| Home — hero | Done; real product images and final copy for 5 categories still to be added |
| Sign in | Functional; styling not yet matched to the reference |
| Home — sections below the hero | Not started |
| Shop / New in / PC Builder / Offers / Wishlist / Bag | Placeholder pages |
