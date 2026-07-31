# 🌙 Pocket Tarot

A cute watercolour tarot deck as an installable Progressive Web App.
All 78 cards are drawn in code as SVG — kawaii Major Arcana characters
and parametric Minor Arcana pips (teacups, star wands, tiny swords,
lucky coins) painted with watercolour-style filters (displaced brush
edges, pigment bleed, paper grain). Cut the deck, draw one of six
spreads (single, Yes/No, Past·Present·Future, Situation·Obstacle·Advice,
Mind·Body·Spirit, Celtic Cross), flip the cards, read upright/reversed
meanings, save readings to a local journal, or export them as a
shareable PNG. Pull a Card of the Day, browse and search all 78 cards,
and test yourself in Learn mode — a flashcard quiz with a best-score
streak. A second deck — the 36-card Lenormand, with combination hints
and line spreads (no reversals, as tradition demands) — switches in
from the same draw and gallery views.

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
src/deck.ts                    card types + all 78 tarot card meanings
src/lenormand.ts               36 Lenormand cards with combo hints
src/lenormandMotifs.tsx        Lenormand symbol art
src/palette.ts                 shared colours + suit tints
src/motifs.tsx                 SVG art: kawaii faces, major motifs, minor pips, watercolour filters
src/journal.ts                 localStorage reading journal
src/yesno.ts                   hand-tuned Yes/No verdicts per card
src/sound.ts                   Web Audio synthesized sound effects
src/shareImage.ts              reading → PNG canvas export
src/components/Card.tsx        CardFront / CardBack rendering
src/components/FlipCard.tsx    3D flip interaction
src/components/Gallery.tsx     browse-the-deck grid (by suit) + search + detail dialog
src/components/Daily.tsx       card of the day + streak
src/components/JournalView.tsx saved readings list
src/components/LearnView.tsx   flashcard quiz (learn mode)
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
