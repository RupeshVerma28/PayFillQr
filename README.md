# Pay Fill QR — PWA

Offline-first PWA to create downloadable/shareable payment QR codes. Built with React, Vite, Tailwind, Bootstrap (CSS CDN), and a small service worker for caching.

## Features
- Home hero with finance imagery, CTA, and privacy blurb (data stays local).
- Generate page with validated form (payee, ID, amount, currency, note, expiry, format toggle, accent color).
- QR output with scanning-style loading overlay, SVG+PNG download, copy text, native share fallback, and styled export.
- PWA manifest + service worker for offline access to home/generate and install prompts.
- Footer credit: “All Rights Reserved. Designed by Rupesh Verma” with social links.
- Unit tests for QR payload creation.

## Quick start
```bash
npm install
npm run dev
```
App runs at http://localhost:5173.

## Scripts
- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run preview` — preview built app
- `npm run lint` — run eslint
- `npm test` — run vitest unit tests

## PWA notes
- Manifest: `public/manifest.json`
- Service worker: `public/service-worker.js` (caches shell + runtime GET)
- Registering happens in `src/main.jsx`; works offline after first load.

## Testing
- `src/utils/qrPayload.test.js` covers payload formatting (UPI and plain text).

## Privacy
All processing is client-side; payment identifiers never leave the browser.
