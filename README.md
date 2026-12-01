# Holiday Date Gachapon

A mobile-first (~390px iPhone viewport) Christmas surprise web app combining a cozy dating-memory capsule machine with an Apple Wallet–style date coupon deck.

See [`SPEC.md`](./SPEC.md) for the full architecture, data schemas, and 5-phase roadmap.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Append `?dev=true` to the URL (e.g., `http://localhost:5173/?dev=true`) to reveal the collapsible **DEV** testing toolbar (reset progress, replay opening animation, add coins, unlock coupons, un-redeem all, and jump directly to any screen).

## Editing Content

All editable copy, onboarding slides, trivia questions, teasing wrong-answer quips, coupons, themes, capsule drop order, and coin economy (`coinsPerPull`, `coinsPerCorrectAnswer`) live in one file:

- [`src/data/coupons.json`](./src/data/coupons.json)

Optional personal couple photos can be dropped into `public/photos/` and referenced via `"image": "photos/your-photo.jpg"` on any quiz entry.

## Firebase Google Sign-In & GitHub Pages

1. Copy `.env.example` to `.env` for local Firebase testing (leaving it blank automatically uses the local-storage fallback adapter).
2. For production GitHub Pages auto-deploy via `.github/workflows/deploy.yml`, enable **Settings → Pages → Source: GitHub Actions** and add the `VITE_FIREBASE_*` (and optional `VITE_ALLOWED_EMAILS`) secrets under **Settings → Secrets and variables → Actions**.
