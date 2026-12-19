# Controle de Pedidos — Entregas (Firebase)

Mobile-first web app to count delivery orders per marketplace store by **voice** (Web Speech API, pt-BR) or manual/+QR entry. Backend is **Firebase Auth + Cloud Firestore** (project `pedidos-marketplace`). The old Node/SQLite teams API was removed; `server.js` is only a thin static file server for local use.

**Stores:** Shopee · Shein · Mercado Livre · Kwai · TikTok

## Quick start (local)

1. Node.js 22+.
2. Copy config if needed: `cp firebase-config.example.js firebase-config.js`
3. Fill `firebase-config.js` with the **Web** SDK config (see below).
4. `npm start` → open `http://localhost:3000` (HTTPS or localhost required for mic / Google popup / Phone reCAPTCHA).

Or open the deployed app: https://pedidos-marketplace.web.app  
Redeploy Hosting: `npm run deploy:hosting` (after login + config).

## Firebase project setup (CLI-first)

Project ID: **`pedidos-marketplace`**

```bash
npx -y firebase-tools@latest login          # or: login --no-localhost
npx -y firebase-tools@latest use pedidos-marketplace
npx -y firebase-tools@latest apps:list
```

### Web SDK config → `firebase-config.js`

`firebase-config.js` is already wired from CLI sdkconfig for Web app  
`1:466794436632:web:89f4049c3a42cb5060cb6d`. To refresh:

```bash
npx -y firebase-tools@latest apps:sdkconfig WEB 1:466794436632:web:89f4049c3a42cb5060cb6d --project pedidos-marketplace
```

Client `apiKey` is public by design; access is gated by Auth + `firestore.rules`.

### Android app + `google-services.json` (do **not** use Console download)

Package: **`com.deividcurcio.pedidosmarketplace`**  
App ID: `1:466794436632:android:6e7d0701fd1fba3160cb6d`  
Real file: `android/app/google-services.json` (committed from CLI).

```bash
npx -y firebase-tools@latest apps:sdkconfig ANDROID 1:466794436632:android:6e7d0701fd1fba3160cb6d \
  --project pedidos-marketplace \
  -o android/app/google-services.json
```

See `android/README.md` for Capacitor / SHA fingerprints.

## Auth providers

Email/Password and Google Sign-In were enabled via CLI (`deploy --only auth`).  
`supportEmail` in `firebase.json` is the project owner Google account used for CLI login.

### Phone Authentication (Console-only)

Phone / SMS **cannot** be fully enabled via CLI. In Firebase Console → Authentication → Sign-in method:

1. Enable **Phone**.
2. Confirm reCAPTCHA / App Check settings for Web.
3. For Android Phone + Google: add **SHA-1 / SHA-256** fingerprints (see `android/README.md`).

Also add Hosting / custom domains under **Authentication → Settings → Authorized domains** (use `localhost` without port). `localhost` and the default `*.firebaseapp.com` domains are usually already present.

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
