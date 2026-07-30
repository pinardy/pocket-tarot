# 🌙 Pocket Tarot

A cute watercolour tarot deck as an installable Progressive Web App.
All 78 cards are drawn in code as SVG — kawaii Major Arcana characters
and parametric Minor Arcana pips (teacups, star wands, tiny swords,
lucky coins) painted with watercolour-style filters (displaced brush
edges, pigment bleed, paper grain). Cut the deck, draw one of five
spreads (single, Yes/No, Past·Present·Future, Situation·Obstacle·Advice,
Mind·Body·Spirit), flip the cards, read upright/reversed meanings, save
readings to a local journal, or export them as a shareable PNG.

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
src/App.tsx                    main UI: tabs, spreads, cut-the-deck, question, meaning panel
src/deck.ts                    card types + all 78 card meanings
src/palette.ts                 shared colours + suit tints
src/motifs.tsx                 SVG art: kawaii faces, major motifs, minor pips, watercolour filters
src/journal.ts                 localStorage reading journal
src/shareImage.ts              reading → PNG canvas export
src/components/Card.tsx        CardFront / CardBack rendering
src/components/FlipCard.tsx    3D flip interaction
src/components/Gallery.tsx     browse-the-deck grid (by suit) + detail dialog
src/components/JournalView.tsx saved readings list
src/index.css                  self-hosted fonts, Tailwind, keyframes, focus + reduced-motion rules
vite.config.ts                 PWA manifest + workbox config
public/icons/                  generated app icons
```

## Tuning the watercolour look

In `src/App.tsx` → `WCDefs`:
- `wc-*` filter `scale` (7): brush-edge raggedness
- `bleed-*` filter `scale` (18) + the `opacity` where it's used (0.4): pigment spread
- `grain-*` `opacity` (0.45): paper texture strength

For cozy reflection, not prediction. ✨
