# Launch & Customization Guide — Holiday Date Gachapon

Everything you need to swap in your real memories & coupons, enable **Google Sign-In + Cloud Sync** via Firebase (from a tablet or computer), and verify the gift before Christmas!

---

## Part 1 — Customizing Your Real Content (`src/data/coupons.json`)

Every piece of text, rule card, quiz question, teasing wrong-answer quip, date coupon, visual theme, and coin setting lives inside one file: **[`src/data/coupons.json`](./src/data/coupons.json)**.

You can edit it directly on GitHub from your tablet (open `src/data/coupons.json` → tap the pencil ✏️ icon → **Commit changes** → GitHub Actions automatically rebuilds & redeploys in ~30 seconds!).

### Key Sections to Personalize
1. **`meta`**:
   - `recipientName`: Her name / nickname.
   - `signInGreeting`: The warm subtitle on Screen 0A (*"A little Christmas surprise made just for you."*).
   - `allCollectedTitle` & `allCollectedBody`: The keepsake message once every capsule is opened.
2. **`settings`**:
   - `coinsPerCorrectAnswer`: Coins earned per right trivia answer (default `1`).
   - `coinsPerPull`: Coins required to pull 1 capsule (default `2` — adjust based on how many questions you write!).
   - `shuffleCoupons`: Keep `false` to preserve your exact drop order (e.g., saving your biggest surprise for last!), or set `true` for random drops.
3. **`onboarding`**:
   - `envelopeTo` / `envelopePrompt`: Front of the wax-sealed Christmas envelope.
   - `slides[]`: The 3 swipeable greeting & rules cards shown on her very first visit.
4. **`quizzes[]`**:
   - Each quiz has `question`, `options[]` (`tone`: `"gold" | "sage" | "blush"`), `correctOptionId`, per-option `wrongQuips` (teasing replies when she guesses wrong), and `correctNote`.
   - **Optional Couple Photos:** Upload photos into [`public/photos/`](./public/photos/) (e.g., `public/photos/first-date.jpg`) and set `"image": "photos/first-date.jpg"` on that quiz! Leaving `"image": null` displays our custom boutique SVG illustration (`"winter-couple" | "coffee-mugs" | "snowy-walk" | "cozy-home"`).
5. **`coupons[]`** (listed in capsule drop order):
   - Customize `eyebrow`, `title`, `emoji`, `description`, `validity`, and `barcodeCode`.
   - Pick any `walletTheme`: `"gold-stripe"`, `"evergreen"`, `"cranberry"`, or `"blush-ribbon"`.
   - Pick any `capsuleStyle`: `"cranberry-stripe"`, `"evergreen-dots"`, `"gold-ribbon"`, `"blush-stripe"`, or `"frost-star"`.

---

## Part 2 — 5-Minute Firebase Setup (Google Sign-In + Cloud Sync)

Firebase's free **Spark** tier is more than enough and works natively with GitHub Pages.

### Step 1 — Create a Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and tap **Create a project** (e.g., `holiday-date-gachapon`).
2. You can disable Google Analytics for a faster setup.

### Step 2 — Turn On Google Sign-In (1 Toggle)
1. In the left menu, open **Build → Authentication → Get started**.
2. Open the **Sign-in method** tab → select **Google** → toggle **Enable** → pick your support email → **Save**.
3. **Important for GitHub Pages:** Open **Authentication → Settings → Authorized domains** → tap **Add domain** → add:
   ```text
   foldimate97.github.io
   ```
   *(Without this step, Google Sign-In will block sign-in on your live GitHub Pages URL!)*

### Step 3 — Enable Cloud Firestore & Paste Security Rules
1. Open **Build → Firestore Database → Create database**.
2. Choose **Start in production mode** and select the region closest to you.
3. Open the **Rules** tab, paste the contents of [`firestore.rules`](./firestore.rules) (optionally uncommenting the email allowlist with her email and yours), and tap **Publish**.

### Step 4 — Grab Your Web App Config
1. Tap the ⚙️ gear icon next to **Project Overview → Project settings**.
2. Scroll to **Your apps** → tap the **`</>` (Web)** icon → register an app nickname (no need to enable Firebase Hosting).
3. Keep the 6 values inside `firebaseConfig` handy (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).

### Step 5 — Add Secrets to GitHub & Redeploy
1. In your GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
2. Add these 6 secrets matching your Firebase Web config:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
3. *(Optional Privacy Gate)* Add one more secret:
   - `VITE_ALLOWED_EMAILS` = `her-email@gmail.com,your-email@gmail.com`
4. Open the **Actions** tab → select **Deploy Holiday Date Gachapon to GitHub Pages** → tap **Run workflow** (or push any edit to `coupons.json`). Once complete, your live app switches automatically from Local Preview to **Continue with Google**!

---

## Part 3 — Pre-Christmas QA Checklist

- [ ] **Test live on iPhone Safari** at `https://foldimate97.github.io/date-gachapon/?dev=true` (sign in with your Google account, earn 2 coins, crank & crack a capsule, swipe to redeem, then reload Safari to verify cloud persistence!).
- [ ] **Reset your test account** using **`DEV → Reset All`** if you tested with her account—or keep testing solely on your own Google account so hers starts completely fresh.
- [ ] **Check sound effects** (make sure iPhone silent switch is off to hear the envelope chime, coin clinks, mechanical crank clicks, capsule pop, and chunky rubber-stamp thud—toggleable via the top-left speaker icon).
- [ ] **Send her the clean URL WITHOUT `?dev=true`:**
  `https://foldimate97.github.io/date-gachapon/`
- [ ] **Optional extra magic:** Suggest she tap Safari's **Share → Add to Home Screen** so her Holiday Wallet sits right on her iPhone home screen with a custom holiday capsule icon!
