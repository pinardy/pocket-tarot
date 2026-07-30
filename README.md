# 🌙 Pocket Tarot

A cute watercolour tarot deck as an installable Progressive Web App.
All 22 Major Arcana are drawn in code as SVG — kawaii characters painted
with watercolour-style filters (displaced brush edges, pigment bleed,
paper grain). Draw a single card or a Past · Present · Future spread,
flip the cards, and read upright/reversed meanings.

Built with **Vite + React + TypeScript + Tailwind CSS v4 + vite-plugin-pwa**.

## Run it

```bash
npm install
npm run dev        # local dev server
```

## Build & preview the PWA

```bash
npm run build      # type-checks, bundles, generates sw.js + manifest
npm run preview    # serves dist/ — test installability here
```

Service workers only register on `localhost` or HTTPS, and the install
prompt appears in `preview`/production builds (not `dev`). Deploy the
`dist/` folder to any static host (Netlify, Vercel, GitHub Pages, nginx).

## PWA features

- **Installable** — manifest with 192/512 + maskable icons, standalone display
- **Offline** — precached app shell + self-hosted fonts (@fontsource); fully offline from first load
- **Auto-update** — new deploys refresh the service worker automatically

## Project layout

```
src/App.tsx                  main UI: tabs, spreads, question prompt, meaning panel
src/deck.ts                  card types + all 22 Major Arcana meanings
src/palette.ts               shared colours
src/motifs.tsx               SVG art: kawaii faces, card illustrations, watercolour filters
src/components/Card.tsx      CardFront / CardBack rendering
src/components/FlipCard.tsx  3D flip interaction
src/components/Gallery.tsx   browse-the-deck grid + detail dialog
src/index.css                self-hosted fonts, Tailwind, keyframes, focus + reduced-motion rules
vite.config.ts               PWA manifest + workbox config
public/icons/                generated app icons
```

## Tuning the watercolour look

In `src/App.tsx` → `WCDefs`:
- `wc-*` filter `scale` (7): brush-edge raggedness
- `bleed-*` filter `scale` (18) + the `opacity` where it's used (0.4): pigment spread
- `grain-*` `opacity` (0.45): paper texture strength

For cozy reflection, not prediction. ✨
