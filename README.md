# Holiday Date Gachapon

A mobile-first (~390px iPhone viewport) Christmas surprise web app combining a cozy dating-memory capsule machine with an Apple Wallet–style date coupon deck.

- **Architecture & Roadmap:** [`SPEC.md`](./SPEC.md)
- **Step-by-Step Launch, Firebase & Content Guide:** [`LAUNCH_GUIDE.md`](./LAUNCH_GUIDE.md)
- **Firestore Security Rules:** [`firestore.rules`](./firestore.rules)

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Append `?dev=true` to the URL (e.g., `http://localhost:5173/?dev=true`) to reveal the collapsible **DEV** testing toolbar (reset progress, replay opening animation, add coins, unlock coupons, un-redeem all, and jump directly to any screen).

## Editing Your Real Memories & Coupons

All editable copy, onboarding greeting slides, trivia questions, teasing wrong-answer quips, coupons, themes, capsule drop order, and coin economy (`coinsPerPull`, `coinsPerCorrectAnswer`) live in one file:

- [`src/data/coupons.json`](./src/data/coupons.json)

Optional personal couple photos can be dropped into [`public/photos/`](./public/photos/) and referenced via `"image": "photos/your-photo.jpg"` on any quiz entry.

## Live Deployment & Google Sign-In

Pushes to `main` automatically build and deploy to GitHub Pages via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). Follow [`LAUNCH_GUIDE.md`](./LAUNCH_GUIDE.md) when you're ready to enable **Firebase Google Sign-In + Cloud Firestore** and swap in your real Christmas surprises!
