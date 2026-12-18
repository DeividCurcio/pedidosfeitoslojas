# Controle de Pedidos — Entregas (Firebase)

Mobile-first web app to count delivery orders per marketplace store by **voice** (Web Speech API, pt-BR) or manual/+QR entry. Backend is **Firebase Auth + Cloud Firestore** (project `pedidos-marketplace`). The old Node/SQLite teams API was removed; `server.js` is only a thin static file server for local use.

**Stores:** Shopee · Shein · Mercado Livre · Kwai · TikTok

## Quick start (local)

1. Node.js 22+.
2. Copy config if needed: `cp firebase-config.example.js firebase-config.js`
3. Fill `firebase-config.js` with the **Web** SDK config (see below).
4. `npm start` → open `http://localhost:3000` (HTTPS or localhost required for mic / Google popup / Phone reCAPTCHA).

Or deploy Hosting: `npm run deploy:hosting` (after login + config).

## Firebase project setup (CLI-first)

Project ID: **`pedidos-marketplace`**

```bash
npx -y firebase-tools@latest login          # or: login --no-localhost
npx -y firebase-tools@latest use pedidos-marketplace
npx -y firebase-tools@latest apps:list
```

### Web SDK config → `firebase-config.js`

```bash
npx -y firebase-tools@latest apps:sdkconfig WEB --project pedidos-marketplace
# Paste apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId
# into firebase-config.js (see firebase-config.example.js).
```

Client `apiKey` is public by design; access is gated by Auth + `firestore.rules`.

### Android app + `google-services.json` (do **not** use Console download)

Package: **`com.deividcurcio.pedidosmarketplace`**

```bash
# Create if missing
npx -y firebase-tools@latest apps:create ANDROID \
  --package-name com.deividcurcio.pedidosmarketplace \
  --display-name "Pedidos Marketplace" \
  --project pedidos-marketplace

# List apps, then pull config by APP_ID
npx -y firebase-tools@latest apps:list --project pedidos-marketplace
npx -y firebase-tools@latest apps:sdkconfig ANDROID <APP_ID> \
  --project pedidos-marketplace \
  -o android/app/google-services.json
```

See `android/README.md` for Capacitor / SHA fingerprints.

## Auth providers

`firebase.json` enables **Email/Password** and **Google Sign-In** for CLI deploy:

```bash
npx -y firebase-tools@latest deploy --only auth
```

Update `auth.providers.googleSignIn.supportEmail` in `firebase.json` to your real support address before deploy if needed.

### Phone Authentication (Console-only)

Phone / SMS **cannot** be fully enabled via CLI. In Firebase Console → Authentication → Sign-in method:

1. Enable **Phone**.
2. Confirm reCAPTCHA / App Check settings for Web.
3. For Android Phone + Google: add **SHA-1 / SHA-256** fingerprints (see `android/README.md`).

Also add Hosting / custom domains under **Authentication → Settings → Authorized domains** (use `localhost` without port).

## Firestore

- Path: `users/{uid}/lancamentos/{lancamentoId}`
- Fields: `loja`, `quantidade` (1–999), `createdAt` (Timestamp, immutable), `origem` (`voz`|`manual`|`qr`)
- Rules file: `firestore.rules` (owner-only; validators on create/update)

Deploy rules:

```bash
npx -y firebase-tools@latest deploy --only firestore:rules
# Dry-run when logged in:
npx -y firebase-tools@latest deploy --only firestore:rules --dry-run
```

I've set up **prototype** Security Rules so only the signed-in owner can read/write their own lançamentos, with schema and immutability checks. Review and verify them before broadly sharing the app; ask if you want them hardened further.

Optional localStorage cache mirrors data per uid for offline resilience; Firestore remains source of truth when online.

## Voice / browser notes

- Big **Falar** button; states: listening / processing / mic error (`aria-live`).
- Parses natural Brazilian Portuguese number words; qty defaults to **1** if only the store is spoken; unclear utterances show a toast — never invents.
- Speaks confirmation via `speechSynthesis`.
- **Safari / iOS:** Web Speech Recognition is limited or unavailable; use Chrome on Android or manual/+QR controls. Mic needs HTTPS or localhost.

## Scripts

| Command | Purpose |
|--------|---------|
| `npm start` | Static server on `:3000` |
| `npm test` | Smoke tests (static serve + rules presence) |
| `npm run deploy:rules` | Deploy Firestore rules |
| `npm run deploy:auth` | Deploy Auth provider config |
| `npm run deploy:hosting` | Deploy Firebase Hosting |

## What replaced the old stack

- Removed SQLite / cookie sessions / team SSE API.
- Auth gate: Email/password, Google, Phone (RecaptchaVerifier on Web).
- Data per user in Firestore (not shared team SQLite).
- `render.yaml` is obsolete for the SQLite Blueprint; prefer Firebase Hosting.
