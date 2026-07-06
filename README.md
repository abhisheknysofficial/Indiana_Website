# Indiana Indian Restaurant — Website

An awards-style, single-page marketing site for Indiana Indian Restaurant (Bangkok), built with Next.js.

## Stack

- **Next.js 14** (Pages Router) — file-based routing, `next/font` for optimized Google Fonts, fast dev/build.
- **Framer Motion** — scroll-triggered reveals, hero parallax, animated menu tab transitions.
- **lucide-react** — icon set (highlights, nav, contact, reviews).
- Plain CSS Modules + CSS custom properties for the brand color system — no CSS framework.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Where to Edit Content

All business content lives in two data files — edit these, not the components:

- **[data/siteData.js](data/siteData.js)** — business name, address, phone, rating, highlights, about copy, testimonials, hours, gallery captions, social links.
- **[data/menuData.js](data/menuData.js)** — the full menu, grouped by category. Each item has `name`, `description`, and `price` (THB).

Text wrapped in `[PLACEHOLDER COPY]` or `[PLACEHOLDER TESTIMONIAL]` is filler and should be replaced with real brand voice / real reviews before launch.

## Real Media

- **Logo**: `public/assets/logo.png` (nav/footer wordmark, cropped from the source art to remove excess transparent margin) and `public/assets/logo-circular.png` (used as the favicon). If `logo.png` is ever missing, the [Logo](components/Logo.jsx) component automatically falls back to a styled text wordmark instead of showing a broken image.
- **Gallery photos**: ten real dishes live in `public/assets/gallery/`, listed in the `gallery` array in `data/siteData.js`. The grid layout ([Gallery.module.css](components/Gallery.module.css)) uses a repeating 6-tile editorial pattern (`nth-child(6n + …)`), so it automatically extends for any number of photos — just add a file and an entry (with matching `width`/`height`, used by `next/image`).
- **About photo**: uses `public/assets/gallery/dal-makhani.jpg`. Change the `src` in [components/About.jsx](components/About.jsx) to use a different image.
- **Behind the Scenes videos**: six dish-preparation clips live in `public/assets/videos/`, listed in the `videos` array in `data/siteData.js` and rendered by [components/BehindTheScenes.jsx](components/BehindTheScenes.jsx). Click a card to play/pause (only one plays at a time). To add more, drop an `.mp4` into `public/assets/videos/` and add an entry to the `videos` array.
- All images render through `next/image`, which automatically resizes/compresses them on request — the source files can stay full resolution.
- **Map**: the Location section has a placeholder in [components/Location.jsx](components/Location.jsx) marked `[MAP PLACEHOLDER]`. Swap it for a Google Maps embed `<iframe>` once an API key / embed URL is available.

## Raw Source Assets (not tracked in git)

The original design/photo files (`.ai`/`.pdf`/`.svg` logo exports, plus the untouched WhatsApp photo originals) live in `assets-source/` at the project root, one level above `public/`. That folder is git-ignored — it's for local reference only and is never served by the site or built into the bundle.

## Brand Colors

Defined once as CSS custom properties in [styles/globals.css](styles/globals.css) and used throughout via `var(--color-*)`:

| Variable | Color | Usage |
|---|---|---|
| `--color-primary` | Deep Maroon `#6B0F1A` | Backgrounds, headers |
| `--color-accent` | Antique Gold `#C89B3C` | CTAs, dividers, highlights |
| `--color-base` | Warm Ivory `#F5EFE6` | Light sections, text on dark |
| `--color-ink` | Near-Black `#1A1310` | Body text, footer |
| `--color-pop` | Saffron `#E8A33D` | Badges, hover states, rating stars |

## Structure

```
pages/            _app.js, _document.js, index.js (assembles all sections)
components/       one component + CSS module per section (Hero, Menu, Gallery, etc.)
data/             siteData.js, menuData.js — all editable content
styles/           globals.css — brand colors, base styles, custom cursor
public/assets/    logo.png, logo-circular.png, gallery/ (photos), videos/ (dish-making clips)
assets-source/    raw .ai/.pdf/original photos — git-ignored, local reference only
```

## Notes

- No ordering, cart, payment, or CMS/database integration — this is a display-only marketing site by design.
- "Reserve a Table" and "Call to Reserve" are `tel:` links to the restaurant's phone number, not a booking system.
- Respects `prefers-reduced-motion` — animations are disabled for users who request it.
