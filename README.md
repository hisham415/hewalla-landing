# Hewala landing page

The public landing page for Hewala (send money from Europe to Sudan). One page, in English and Arabic, served at https://landing.hewalla.com.

Built with React 19, Vite 7, Tailwind CSS 4 and the React Compiler.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Checks

```bash
npx tsc -b         # types
npm run lint       # ESLint
npx vitest run     # unit tests (amount parsing, fees, links, translations)
npm run build      # production build in dist/
```

## What is on the page

| Section | File | Notes |
|---|---|---|
| Header | `src/components/StickyHeader.tsx` | Section links, language switch, log in / sign up |
| Hero | `src/components/HeroTransfer.tsx` | Shows the live rate when the API answers |
| Rate calculator | `src/components/RateCalculator.tsx` | Live EUR to SDG rate and fee from the API |
| How it works | `src/components/HowItWorks.tsx` | |
| Receive methods | `src/components/ReceiveMethods.tsx` | Bank account now; wallet and door to door "coming soon" |
| Why Hewala | `src/components/WhyHewala.tsx` | |
| App promo | `src/components/AppPromoHero.tsx` | Store badges, QR code made in the browser |
| FAQ | `src/components/Faq.tsx` | Also adds FAQ data for search engines |
| Help | `src/components/HelpContact.tsx` | WhatsApp and email |
| Footer | `src/components/FooterLegal.tsx` | Regulatory text, legal links |

All text is in `src/i18n/en.ts` and `src/i18n/ar.ts`. Both files must have the same keys; `npx vitest run` checks that.

Language: `?lang=ar` or `?lang=en` in the URL, then the visitor's last choice, then the browser language. Links to the web app pass the language on as `?lng=`.

## Live rate and fee

The calculator calls two public API endpoints, no login needed:

- `GET api/Rate/pair?fromCurrency=EUR&toCurrency=SDG`: the fixed customer rate
- `GET api/belmoney/fee?amount=…`: the fee in EUR for an amount

The customer pays the amount plus the fee. If the API does not answer, the page says so and offers "Try again"; the rest of the page still works.

## Settings

Set these at build time (in the Docker build or the shell). All are optional.

| Variable | Default | What it does |
|---|---|---|
| `VITE_APP_BASE_URL` | `https://app.hewalla.com` | Web app for log in, sign up and legal pages |
| `VITE_API_BASE_URL` | `https://dev-api.hewalla.com` | API for the rate and fee |
| `VITE_SITE_URL` | `https://landing.hewalla.com` | This site's address, used in link previews and search tags |
| `VITE_PLAY_STORE_URL` | none | Google Play link; without it the badge says "Coming soon" |
| `VITE_APP_STORE_URL` | none | App Store link; without it the badge says "Coming soon" |
| `VITE_QR_TARGET_URL` | web app sign-up page | Where the QR code points |

`VITE_SITE_URL` is read from the shell environment only, not from `.env` files.

The store links and QR target come from GitHub repository variables of the same names (Settings → Secrets and variables → Actions → Variables).

## Deploy

Pushing to `main` builds the Docker image and deploys it (`.github/workflows/deploy.yml`). The container serves the site with `nginx.conf`; the server's own nginx uses `nginx-site.conf` for landing.hewalla.com.

## Images

Served images are in `public/img/`. Their originals are in `design-sources/` (not deployed); see `design-sources/README.md`.
