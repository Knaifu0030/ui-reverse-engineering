# How to describe the reference site (prompt playbook)

We can't share a URL or screenshots with the AI — only text. The quality of the
recreation depends on how precisely the person at the **viewing laptop** describes
what they see. Use these templates, one screen at a time, and paste them as prompts.

> Tip: one teammate reads the reference out loud, another types the prompt.
> Describe **top → bottom, left → right**. Numbers beat adjectives.

---

## 1. First prompt — global design system (send this before any screen)

```
GLOBAL STYLE
- Overall vibe: (e.g. clean SaaS dashboard / dark crypto app / colourful e-commerce)
- Light or dark theme? Any dark-mode toggle?
- Page background colour: #______ (or "very light grey", "pure white", "near-black navy")
- Card/panel background: #______   Border colour: #______  (visible borders? yes/no)
- Primary brand colour (main buttons, links, active nav): #______
- Secondary/accent colours: #______
- Success / warning / danger colours if visible: #______
- Text: headings colour #______, body #______, muted/secondary #______
- Font: (name if known — Inter, Poppins, Roboto, Montserrat…) else describe: geometric / rounded / serif
- Base text size feels: small (14px) / normal (16px)
- Corner roundness: sharp / slightly rounded (4–6px) / rounded (8–12px) / pill
- Shadows: none / subtle / strong
- Spacing feel: compact / normal / airy
- Logo: text or icon? colour? (we'll make a placeholder)
```

**How to get exact values (if allowed by organisers):** right-click → *Inspect* on the
viewing laptop → *Computed* tab shows `color`, `background-color`, `font-family`,
`font-size`, `border-radius`, `padding`. Reading values is observation, not copying code.
Ask an organiser first if unsure. Otherwise a colour-picker browser extension or
best guesses ("Tailwind blue-600-ish") are fine.

---

## 2. Site map prompt

```
SITE MAP
- Pages/screens (with URL path if visible):
  1. /login — login page
  2. /dashboard — ...
  3. ...
- Which pages need login?
- Navigation type: top navbar / left sidebar / both / bottom tabs on mobile
- Nav items in order (with icons if any): ...
- What happens after login? (redirect to …)
- Logout location: ...
```

---

## 3. Per-screen prompt (repeat for each screen)

```
SCREEN: <name>  (path: /...)
LAYOUT: (e.g. sidebar 260px left + main content; content max width ~1200px centred)

SECTIONS top → bottom:
1. <Section name> — layout (row/grid of N columns), background, height feel
   - Contents: exact text of headings/buttons/labels, icons, images
   - Sizes: heading looks ~32px bold, button ~40px tall, etc.
2. ...

COMPONENTS on this screen:
- Buttons: text, colour, filled/outline, icon left/right, rounded?
- Inputs: label above or placeholder only? icon? 
- Cards: what's inside, how many per row
- Tables: columns (in order), sample rows, sortable? pagination? row actions?
- Charts: type (line/bar/donut), what data, colours
- Badges/tags/status pills: colours per status

INTERACTIONS (very important — 15% of score is functional accuracy):
- Hover effects: (button darkens, card lifts, row highlights…)
- Clicks: (opens modal X, navigates to Y, toggles Z, dropdown with items A/B/C)
- Forms: validation messages (exact text), success message/toast, what changes after submit
- Search/filter/sort: what does it filter?
- Tabs / accordions / carousels / tooltips
- Loading states, empty states

RESPONSIVE (shrink the browser window or use DevTools device mode):
- At tablet width: (sidebar collapses? grid 3 → 2 columns?)
- At mobile width: (hamburger menu? stacked cards? table scrolls?)
```

---

## 4. Fix-up prompts (after we build a screen)

After each build I'll capture screenshots of *our* version and describe them back.
Compare with the reference and send corrections like:

```
FIXES for <screen>:
- Header is taller in the reference (~72px not 64px)
- Primary button is more rounded (pill)
- Card titles are not bold, they're medium weight and grey
- Table rows have zebra striping
- Gap between stat cards is bigger
```

Small, specific deltas → fastest convergence.
