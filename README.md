# Spec Desk

Compare phones, tablets, and laptops side by side in 3D at true physical scale, with Indian Rupee (`₹`) pricing, spec difference highlighting, phone category rankings, and an automated daily AI catalog sync.

## Features
- **4-device comparison:** Compare up to 4 smartphones simultaneously across 7 categories (**General**, **Display**, **Performance**, **Camera**, **Battery & charging**, **Physical**, **Connectivity**) with objective winner/loser highlighting, proportional bars, `Differences only` toggle, clickable slots, mobile horizontal scrolling, and shareable `?compare=id1,id2,...` URLs.
- **3D true-scale stage:** Interactive Three.js viewer (`Front`, `Side`, `Back`, `Top-down scale`, `Live photo`) synchronized with the comparison table.
- **Phone Finder (`#finder`):** Instant client-side filtering across 2,350+ phones by brand, price (₹), processor, RAM, storage, display size, refresh rate, battery, camera MP, 5G, and OS, with sorting, search suggestions, pagination, and one-click Compare/Details actions.
- **Dedicated phone pages (`phone.html?slug=<slug>` & `/phones/<slug>`):** Full specs, integrated 3D viewer, verified pros/cons, similar phone comparisons, dynamic SEO/Open Graph/JSON-LD `Product` metadata, and GitHub Pages `404.html` redirect support.
- **Indian price comparison (`prices.json`):** Ready for verified affiliate/seller feeds (Amazon India, Flipkart, official brand stores). Displays official launch prices clearly and never fabricates live retailer prices.

## Live Pricing Feed Setup (`prices.json`)
Spec Desk does **not** scrape retailers or fabricate live prices. To display real-time seller prices, populate [`prices.json`](prices.json) via an authorized API or GitHub Action (e.g., **Amazon PA-API v5**, **Flipkart Affiliate API**, or a licensed affiliate feed):

```json
{
  "updatedAt": "2026-12-22T12:00:00Z",
  "source": "Amazon PA-API / Flipkart Affiliate",
  "listings": {
    "iphone-16-pro": [
      {
        "retailer": "Amazon India",
        "priceInr": 119900,
        "offers": "Bank cashback available",
        "availability": "In stock",
        "url": "https://www.amazon.in/...",
        "updatedAt": "2026-12-22T12:00:00Z"
      }
    ]
  }
}
```

## Architecture
- [`index.html`](index.html) / [`js/app.js`](js/app.js) — 4-slot picker, 7-category comparison table, shareable URLs, Three.js 3D stage, settings & Firebase Auth.
- [`js/catalog.js`](js/catalog.js) — Shared loader, normalization, camera/connectivity parsers, pricing feed adapter, pros/cons & similarity helpers.
- [`js/finder.js`](js/finder.js) — Multi-filter Phone Finder with live search suggestions and pagination.
- [`phone.html`](phone.html) / [`js/phone.js`](js/phone.js) — Individual smartphone product pages with 3D preview, price comparison, and dynamic SEO.
- [`404.html`](404.html) — GitHub Pages redirect handler so `/phones/<slug>` works on direct loads and refreshes.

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
