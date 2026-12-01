# Holiday Date Gachapon — Technical Specification (`SPEC.md`)

> **Status:** Approved Architecture Blueprint (Pre–Phase 1)  
> **Target Viewport:** Mobile-first iPhone (~390px, `100dvh`, iOS Safari safe-area aware; centered boutique card frame on tablets/desktops)

---

## 1. Concept & Aesthetic Direction

**Holiday Date Gachapon** is a personal, mobile-first Christmas web app gift combining a tactile capsule-machine game with an Apple Wallet–style date coupon deck.

- **Visual Vibe:** Warm boutique stationery — ivory paper tones, fine ink borders, soft tactile shadows, editorial serif + clean rounded sans typography.
- **Holiday Palette (Subtle & Refined — never loud or cheesy):**
  - **Paper Ivory:** `#FAF6EF` / `#F3ECE0`
  - **Ink Charcoal:** `#2E2A27`
  - **Muted Evergreen / Sage:** `#5E7A65` / `#C4D4C3`
  - **Warm Cranberry / Terracotta:** `#B44B48` / `#D6746E`
  - **Antique Soft Gold:** `#C9A45C` / `#EBD8AE`
  - **Soft Blush / Ribbon:** `#E8D6DC`
- **Micro-Accents:** Delicate hand-drawn holly berries, tiny pine sprigs, crisp pale-silver snowflakes, scalloped ticket edges, and candy-stripe voucher borders.

---

## 2. Locked Technical Decisions

| Area | Decision | Rationale |
| :--- | :--- | :--- |
| **Frontend Stack** | **Vite + React + TypeScript + Tailwind CSS + Framer Motion** | Fast static builds, strict typing for content/state, and best-in-class spring physics for capsule cracking, card stacking, and touch-drag gestures. |
| **Hosting & Deploy** | **GitHub Pages** (auto-deploy via GitHub Actions on push to `main`) | Zero extra hosting accounts; deploys directly from this repository with Vite `base` path configured for GitHub Pages. |
| **Auth & Persistence** | **Firebase Auth (Google Sign-In) + Cloud Firestore** | Single-toggle Google Sign-In setup (tablet-friendly), generous free tier, works natively on static hosting, and ties coins/unlocked coupons/redemptions permanently to her account across devices. |
| **Access Control** | **Optional Email Allowlist** (Firestore rules + env config) | Restricts access to her Google account (and yours for testing) so the surprise stays private. |
| **Dev & Offline Safety** | **`ProgressRepository` Adapter + `?dev=true` Bypass** | Clean abstraction over Firestore and a local fallback adapter so Phases 1–4 can be developed and tested immediately even before Firebase credentials are configured. |
| **Content Config** | **Single `src/data/coupons.json` file** | Holds all editable text, onboarding cards, trivia questions, wrong-answer quips, coupons, drop order, and coin settings in one easy-to-edit file (starts with placeholders). |
| **Artwork Strategy** | **Bespoke Boutique SVGs + Optional Couple Photos** | Matches the hand-illustrated stationery sketch out of the box, with an optional `image` field per quiz to drop personal photos into `public/photos/`. |

---

## 3. Complete User Flow & Screens

### Screen 0A — Holiday Welcome & Google Sign-In
- Warm boutique gift-tag card (*"A little Christmas surprise for you..."*) with subtle snowflake/holly framing.
- Single clear **`Continue with Google`** button (uses Firebase Auth redirect/popup handling tuned for iOS Safari).
- Returning signed-in sessions skip directly past Screen 0A into her synced state.
- If an email allowlist is enabled and an unrecognized account signs in, displays a polite private-gift message.

### Screen 0B — First-Time Opening Animation & Swipeable Greeting Cards
- Plays automatically **once** on her very first sign-in (`hasSeenOnboarding === false`), and remains replayable anytime via a discreet `?` (Guide) icon in the header.
- **Opening Animation:** A boutique Christmas envelope / wax-seal reveal unfolding with gentle drifting snowflakes and sparkles.
- **Swipeable Story Cards (2–3 cards, editable in `src/data/coupons.json`):** Horizontal touch-swipe with page indicator dots and a Next button:
  1. **Card 1 — The Surprise Greeting ("What this is"):** Personal holiday welcome introducing *Holiday Date Gachapon*.
  2. **Card 2 — How to Play ("What you'll do"):** Answer dating-memory trivia to earn coins, drop them into the gachapon machine, turn the crank, and crack open capsules.
  3. **Card 3 — The Reward ("What you'll get"):** Every capsule reveals a real-life date coupon saved to your personal Holiday Wallet—ready to swipe & stamp when we use it together! + **`Let's Play →`** CTA.

### Screen 1 — Earn a Coin (Dating Memory Quiz)
- Top coin pill showing current coin progress toward the next pull (e.g., `1 / 2 Coins`) and `+1 Coin` sparkle feedback.
- Framed polaroid/stationery illustration card (default cozy winter SVG illustration or optional personal photo from `public/photos/`).
- Quick-tap holiday trivia prompt + 3 pastel pill options (`A`, `B`, `C`).
- **Wrong answer:** Gentle wiggle + playful `wrongQuip` speech bubble (never harsh or game-over; she can immediately tap again).
- **Correct answer:** Celebratory note + animated `+1 Coin` award. Once `coins >= coinsPerPull`, prompts cleanly to head to the Gachapon Machine (while still letting her switch freely).

### Screen 2 — Insert Coins, Turn the Crank & Globe Shuffle
- Centered boutique SVG gachapon machine featuring:
  - Glass dome filled with patterned pastel holiday capsules (visually reflecting remaining uncollected capsules).
  - Muted cranberry body, coin slot on the upper right, scalloped central crank handle, and lower dispenser chute.
- **Two-beat interaction:**
  1. **Insert Coins:** When `coins >= coinsPerPull`, tapping/dragging to insert coins animates coins dropping into the slot (deducting `coinsPerPull`) and unlocks the crank. *(If she doesn't have enough coins yet, a friendly prompt links back to Earn Coins.)*
  2. **Turn the Crank & Shuffle:** Tapping or turning the crank triggers a lively **shuffling/tumbling animation** of the small capsules/prizes bouncing inside the glass dome, culminating in one capsule dropping out of the dispenser chute.
- **Empty Globe State:** Once all coupons are unlocked, displays a warm *"All Capsules Collected!"* holiday keepsake card linking to her full Wallet.

### Screen 3 — Crack to Open & Prize Reveal (2-Stage Reveal)
- **Stage 3A — Closed Capsule:** The dropped patterned capsule transitions to center stage closed and subtly rattling (*"Tap to crack it open!"*).
- **Stage 3B — Pop & Reveal:** Only after she taps/cracks it do the two capsule halves split apart with subtle sparkles and snowflakes, revealing the bow-topped scalloped coupon ticket (e.g., *"CHRISTMAS TREAT! — 50% OFF SEPHORA"*) and a sage-green **`Save to Wallet ↓`** CTA.
- **Drop Safety (`pendingCapsuleCouponId`):** The pulled capsule is saved to Firestore the moment it drops from the machine—so if she accidentally closes Safari before cracking it or tapping `Save to Wallet`, she resumes right at her unopened capsule with zero lost coins or prizes.

### Screen 4 — My Date Coupons (Apple Wallet–Style Deck)
- Holly-flanked `MY DATE COUPONS` header.
- Overlapping vertical Apple Wallet–style stack of unlocked boutique coupon cards, each styled via its `walletTheme` preset (`gold-stripe`, `evergreen`, `cranberry`, `blush-ribbon`).
- Smooth touch browsing (slide/tap to peek or expand a card into Screen 5).
- Subtle visual badge/dimming on already-redeemed coupons so she can tell at a glance what's still ready to use.
- Friendly empty state prompting her to earn coins and spin the machine if no coupons are unlocked yet.

### Screen 5 — Redeem Coupon (In-Store Voucher & Rubber Stamp)
- Expanded notched vintage voucher card with diagonal stationery stripe border, holly corners, coupon title, description/details, decorative SVG barcode, and validity text (e.g., *"VALID CHRISTMAS DAY ONLY!"*).
- Cranberry **`SLIDE TO REDEEM >>>`** track at the bottom:
  - Smooth pointer/touch dragging with elastic snap-back if released before the threshold (~85%).
  - Crossing the threshold locks redemption and triggers a chunky angled **`REDEEMED ♥`** rubber-stamp slam animation (scale impact, ink texture, micro card shake).
- Persists redemption timestamp (`redeemedAt`) to Firestore immediately and displays the stamped state permanently on revisit.

### Persistent Navigation Chrome
- Minimal, uncluttered header/bottom pill bar switching smoothly between **Quiz**, **Machine**, and **Wallet** (with live coin progress, unlocked coupon badge, discreet `?` Guide replay trigger, and audio mute toggle in Phase 5).

---

## 4. Data Architecture

### 4.1 Single-File Content Config (`src/data/coupons.json`)

All customizable copy, gameplay tuning, trivia, and coupons live in `src/data/coupons.json` (validated on load via TypeScript types + runtime sanity helper):

```json
{
  "meta": {
    "appTitle": "Holiday Date Gachapon",
    "subtitle": "Holiday Edition",
    "recipientName": "My Favorite Person",
    "signInGreeting": "A little Christmas surprise made just for you.",
    "allCollectedTitle": "All Capsules Collected!",
    "allCollectedBody": "Every holiday surprise is tucked safely in your wallet."
  },
  "settings": {
    "coinsPerCorrectAnswer": 1,
    "coinsPerPull": 2,
    "shuffleCoupons": false,
    "defaultValidity": "VALID ANYTIME THIS WINTER"
  },
  "onboarding": {
    "envelopeTo": "For You",
    "envelopePrompt": "Tap the wax seal to open",
    "slides": [
      {
        "id": "welcome",
        "eyebrow": "MERRY CHRISTMAS",
        "title": "Welcome to Your Date Gachapon",
        "body": "A tiny holiday capsule machine filled with real-life dates, treats, and surprises made just for us.",
        "illustration": "gift-tag"
      },
      {
        "id": "how-to-play",
        "eyebrow": "HOW IT WORKS",
        "title": "Answer, Crank & Crack Open",
        "body": "Answer quick memories about us to earn coins, drop them into the machine, turn the crank, and tap to crack open your capsule.",
        "illustration": "gachapon-mini"
      },
      {
        "id": "the-wallet",
        "eyebrow": "YOUR REWARDS",
        "title": "Save & Stamp in Real Life",
        "body": "Every prize saves to your Holiday Wallet. Whenever you're ready to use one together, slide to stamp it REDEEMED.",
        "illustration": "wallet-mini"
      }
    ]
  },
  "quizzes": [
    {
      "id": "q-1",
      "question": "Where was our first date?",
      "subtitle": "Holiday Memory Quiz",
      "image": null,
      "illustration": "winter-couple",
      "options": [
        { "id": "a", "label": "Cozy Cafe", "emoji": "☕", "tone": "gold" },
        { "id": "b", "label": "Central Park (with a tiny Christmas tree)", "emoji": "🎄", "tone": "sage" },
        { "id": "c", "label": "Neon Arcade", "emoji": "🕹️", "tone": "blush" }
      ],
      "correctOptionId": "b",
      "wrongQuips": {
        "a": "Close! We definitely got coffee after, though.",
        "c": "Saving that for a future date night—try again!"
      },
      "defaultWrongQuip": "Not quite! Try another memory.",
      "correctNote": "Still my favorite walk."
    }
  ],
  "coupons": [
    {
      "id": "c-1",
      "eyebrow": "CHRISTMAS TREAT!",
      "title": "50% Off Sephora",
      "emoji": "🎁",
      "description": "Pick out whatever's been sitting on your wishlist—half is on me.",
      "validity": "VALID CHRISTMAS DAY & BEYOND",
      "barcodeCode": "HOLIDAY-SEPHORA-50",
      "walletTheme": "gold-stripe",
      "capsuleStyle": "cranberry-stripe"
    }
  ]
}
```

### 4.2 Persisted User Progress Schema (Firestore `users/{uid}`)

```ts
export interface UserProgress {
  uid: string;
  email: string | null;
  displayName: string | null;
  hasSeenOnboarding: boolean;
  coins: number;
  answeredQuizIds: string[];
  /** Coupon ID dropped by the machine but not yet cracked/saved to wallet */
  pendingCapsuleCouponId: string | null;
  /** Whether the pending capsule has already been cracked open */
  pendingCapsuleCracked: boolean;
  /** Ordered list of unlocked coupons saved into the wallet */
  unlockedCoupons: Array<{
    couponId: string;
    unlockedAt: string; // ISO timestamp
    redeemedAt: string | null; // ISO timestamp once stamped
  }>;
  updatedAt: string; // ISO timestamp
}
```

---

## 5. Developer & Testing Mode (`?dev=true`)

Appending `?dev=true` to the URL mounts a compact, collapsible floating dev toolbar (completely hidden in normal mode) supporting:
- **Bypass Google Sign-In** (uses a local `dev-user` profile backed by `localStorage` so everything is testable without Firebase credentials).
- **Reset All Progress** (wipes progress back to a fresh Christmas-morning state).
- **Replay Opening Animation** (resets `hasSeenOnboarding = false`).
- **Coin Controls:** `+1 Coin` and `Fill Coins` (sets coins to `coinsPerPull`).
- **Coupon Controls:** `Unlock Next`, `Unlock All`, and `Un-redeem All`.
- **Direct Screen Jump:** `Sign-In`, `Onboarding`, `Quiz`, `Machine`, `Capsule (Closed)`, `Capsule (Revealed)`, `Wallet`, `Redeem`.

---

## 6. Proposed Repository Structure (Phase 1 Target)

```text
date-gachapon/
├── .github/workflows/deploy.yml   # GitHub Pages build & auto-deploy
├── public/
│   └── photos/                    # Optional personal couple photos for quizzes
├── src/
│   ├── data/
│   │   └── coupons.json           # Single editable file for all content & tuning
│   ├── types/
│   │   └── game.ts                # Content, state, and repository TypeScript types
│   ├── services/
│   │   ├── firebase.ts            # Firebase init (safe no-op if env vars unset)
│   │   └── progressRepository.ts  # Firestore + LocalStorage adapter interface
│   ├── store/
│   │   └── GameContext.tsx        # Central state machine & persistence sync
│   ├── components/
│   │   ├── AppShell.tsx           # 390px mobile-first stationery frame & nav
│   │   ├── DevToolbar.tsx         # Hidden ?dev=true testing drawer
│   │   └── illustrations/         # Boutique SVG artwork (holly, capsule, machine, etc.)
│   ├── screens/
│   │   ├── SignInScreen.tsx       # Screen 0A
│   │   ├── OnboardingScreen.tsx   # Screen 0B (opening animation + swipeable cards)
│   │   ├── QuizScreen.tsx         # Screen 1
│   │   ├── MachineScreen.tsx      # Screen 2
│   │   ├── RevealScreen.tsx       # Screen 3 (closed crack -> prize reveal)
│   │   ├── WalletScreen.tsx       # Screen 4
│   │   └── RedeemScreen.tsx       # Screen 5
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                  # Tailwind + boutique stationery design tokens
├── .env.example                   # Documented Firebase env variable template
├── SPEC.md                        # This specification
└── package.json
```

---

## 7. Phased Implementation Roadmap

### Phase 1 — Rock-Solid Foundation & End-to-End Skeleton
- Scaffold Vite + React + TypeScript + Tailwind CSS + Framer Motion + Firebase SDK.
- Configure GitHub Pages `base` path and `.github/workflows/deploy.yml` (plus `.env.example` for Firebase config & optional allowlist).
- Establish boutique stationery design tokens (palette, fonts, paper backdrop, `~390px` mobile-first stage, iOS safe-area handling).
- Implement `src/data/coupons.json` (with 6 charming placeholder quizzes & 5 placeholder coupons, `coinsPerPull: 2`), TypeScript schemas, and runtime loader.
- Build `ProgressRepository` (Firestore adapter + automatic `localStorage` fallback), `GameContext` state machine (including `pendingCapsuleCouponId` safety), and the `?dev=true` debug toolbar.
- Wire clean, functional shells for all screens (`0A`, `0B`, `1`, `2`, `3`, `4`, `5`) so the complete flow works end-to-end before layering rich motion.
- **Checkpoint:** Clean production build (`npm run build`), full loop clickable end-to-end via `?dev=true`.

### Phase 2 — First-Time Opening Animation, Onboarding & Part 1 Gachapon Loop
- Build **Screen 0A** (boutique Google Sign-In card) and **Screen 0B** (animated wax-seal envelope opening + 3 smooth swipeable greeting/rules cards).
- Polish **Screen 1** (framed SVG/photo polaroid quiz card, pastel quick-tap pills, teasing wrong-answer quip bubble + wiggle, `+1 Coin` fly-up).
- Build **Screen 2** (layered bespoke SVG gachapon machine with dynamic remaining capsules, coin-insert animation into slot, tactile crank turn, lively **shuffling/tumbling globe animation**, and chute drop + emptied-globe finale).
- Build **Screen 3** (two-stage reveal: wiggling **closed capsule** waiting to be tapped/cracked open → splitting capsule halves with sparkles → bow-topped scalloped ticket + `Save to Wallet ↓`).
- **Checkpoint:** Entire first-time opening + earn → insert → crank/shuffle → crack → save flow feels cohesive and responsive on mobile viewport.

### Phase 3 — Part 2 Apple Wallet Deck & Expanded Voucher
- Build **Screen 4** (stacked Apple Wallet–style vertical deck with distinct boutique stationery card themes: gold stripe, evergreen, cranberry, blush ribbon; smooth touch peek/expand gestures; redeemed indicators; empty-wallet CTA).
- Build **Screen 5** (expanded notched voucher with diagonal candy-stripe border, holly corners, generated decorative SVG barcode, coupon details, validity footer, and smooth transition back to deck).
- **Checkpoint:** Unlocked coupons stack, browse, and expand smoothly like a refined holiday Apple Wallet.

### Phase 4 — Swipe-to-Redeem & Chunky Rubber Stamp FX
- Build the touch-tuned **`SLIDE TO REDEEM >>>`** gesture slider (smooth horizontal drag, resistance near edge, elastic snap-back if released early, accessible keyboard fallback).
- Implement the chunky angled **`REDEEMED ♥`** rubber-stamp slam animation (scale impact, textured stamp ink, subtle card shake) with immediate Firestore persistence and timestamp display.
- **Checkpoint:** Redeeming a coupon feels deeply satisfying and stays permanently stamped across reloads and wallet views.

### Phase 5 — Boutique Audio, Polish, Firebase Setup Guide & Launch
- Add lightweight synthesized Web Audio sound effects (wax-seal rustle, coin chime, mechanical crank clicks, globe tumble, capsule pop, rubber stamp thud) with a discreet mute toggle + restrained celebratory snow/confetti bursts.
- Tune iOS Safari ergonomics (`touch-action`, overscroll prevention during swipes, Apple touch icon, Open Graph title/meta).
- Write a step-by-step **Firebase & Content Customization Guide** (how to enable Google Sign-In in 1 toggle, add GitHub Actions secrets, set the email allowlist, and swap your real memories & coupons into `src/data/coupons.json`).
- **Checkpoint:** Live GitHub Pages deployment verified on iPhone Safari with real Google Sign-In and cloud sync.
