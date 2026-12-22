# Avinox Atlas

A searchable dashboard of current DJI Avinox trail, all-mountain and enduro bikes. Each entry includes the manufacturer, model year, front and rear travel, an image, and a starting price when one is published in a tracked market.

**Live:** https://jacoblbagent.github.io/avinox-atlas/
**Tailnet:** http://jlb-hermes.tail1caa84.ts.net:5278

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5278. The dev server uses port 5278 with `strictPort`.

## Build and lint

```bash
npm run build
npm run lint
```

## Deploy

Pushes to `main` build and deploy the static site to GitHub Pages through `.github/workflows/deploy.yml`. The production base path is `/avinox-atlas/`; local development stays at `/`.

## Stack and data

- React 19 + Vite 8, plain JavaScript
- Static data in `src/data/bikes.json`; no backend or API key
- 47 model-year entries from 29 manufacturers (US-sold brands), covering the 2026–2027 catalog
- Local WebP imagery in `public/bikes/`
- Travel, specifications, images and most regional prices: [Powered by Avinox](https://poweredbyavinox.com/en/bikes/)
- US complete-bike starting prices: [The Gear Stash](https://thegearstash.com/dji-avinox-e-mtbs/), updated December 12, 2026

Prices remain in their published currency. Blank price fields mean no verified starting price was available in the selected market; frame-only offers are excluded. Confirm current pricing and availability with the manufacturer.

The dashboard excludes gravel, road and city models. It is an independent project and is not affiliated with DJI, Avinox or any listed manufacturer.