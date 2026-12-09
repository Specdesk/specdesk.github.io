# Spec Desk

Compare phones, tablets, and laptops side by side in 3D at true physical scale, with Indian Rupee (`₹`) pricing, spec difference highlighting, phone category rankings, and an automated daily AI catalog sync.

## Features
- **4-device comparison:** Compare up to 4 phones, tablets, or laptops simultaneously across the slot bar, sticky spec table, and Three.js 3D true-scale stage (Front, Side, Back, Top-down).
- **Phone rankings:** Ranks phones across **Gaming**, **Camera**, **Battery life**, **Long-term use**, **Multitasking**, and **Value for money** — click any phone to add it to the compare slots.
- **Text-only diff highlighting:** Better values appear in green and worse values in red with thin proportional bars.
- **Offline/mock fallback:** Always loads the built-in catalog (`mockData.js`) cleanly if Firebase is unconfigured or unreachable.

## Free Stack Setup
1. **GitHub Pages (Hosting)**
   - Push this repository to GitHub (`main` branch).
   - Go to **Repo Settings → Pages → Source** and choose **GitHub Actions**.
   - [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) deploys automatically on pushes to `main` and after catalog sync/approval runs.

2. **Firebase (Free Spark Tier: Firestore + Auth)**
   - Your web config is in [`firebase-config.js`](firebase-config.js) (`FIREBASE_CONFIG`).
   - In **Firebase Console → Authentication → Sign-in method**, enable **Google** and **Email/Password**.
   - Under **Authentication → Settings → Authorized domains**, add `localhost` and `<your-username>.github.io`.
   - In **Firestore Database → Rules**, paste [`firestore.rules`](firestore.rules) (public read on `devices` and `priceHistory`; writes only via the automation's service account).
   - Create the composite indexes listed in [`firestore.indexes.json`](firestore.indexes.json).

3. **GitHub Secrets (Automation)**
   - Go to **Repo Settings → Secrets and variables → Actions → New repository secret**:
     - `GEMINI_API_KEY` — Free API key from Google AI Studio.
     - `FIREBASE_SERVICE_ACCOUNT` — JSON key from **Firebase Console → Project settings → Service accounts → Generate new private key**.

## Running & Reviewing the Automation
- **Seed Firestore initially:** Run **Actions → Seed Firestore Catalog → Run workflow** once (uses `FIREBASE_SERVICE_ACCOUNT`).
- **Daily / manual brand sync:** [`.github/workflows/update-devices.yml`](.github/workflows/update-devices.yml) runs daily at **9:00 AM IST** (`03:30 UTC`) or anytime via **Actions → Daily Device Catalog Sync → Run workflow** (pick a brand starting with `apple`, then `samsung`, `oneplus`, `xiaomi`, `realme`, `vivo`, `oppo`, `google`, `nothing`, `motorola`, or `all`).
  - Official manufacturer pages only (no Wikipedia).
  - Price updates for existing `devices` apply directly and log to `devices/{id}/priceHistory`.
  - Newly discovered devices go to `pending` first (and [`pending.json`](pending.json)).
  - Failed runs automatically open a GitHub issue.
- **Approve pending devices:** Inspect them on `review.html` and run **Actions → Approve Pending Devices → Run workflow** (`approve_ids: all` or comma-separated IDs) to move them into `devices`.
