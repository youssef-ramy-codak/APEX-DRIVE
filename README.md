# APEX DRIVE — قطع غيار السيارات العالمية

A bilingual (Arabic/English) storefront for car parts and performance systems: product catalogue with vehicle compatibility, cart and checkout, built as a React single-page app.

## What it does
- Home page with hero banner, featured sections, deals and a brand strip
- Catalogue browsing with a categories sidebar, product cards and product detail views
- Search and filtering, with breadcrumbs for navigation
- Cart and checkout flow ending in an order-success view
- Account area: sign-in modal and a dashboard for the signed-in customer
- About and contact pages
- Arabic and English, with RTL layout for Arabic
- Server-side Gemini capability declared in `metadata.json` (`@google/genai`)

## Stack
- React 19 + TypeScript, Vite
- Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react` icons, `motion` animations, `canvas-confetti`
- Express server entry for the API side
- Config in `.env.example`

## Run it
```
npm install
cp .env.example .env      # fill in the keys you need
npm run dev               # vite on port 3000
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint` (tsc), `npm run clean`.

## Structure
- `src/App.tsx` — app shell and the routing between views
- `src/components/` — header, hero, catalogue, cart, checkout, account dashboard, auth modal and the rest of the UI
- `src/assets/images/` — product and brand imagery
- `index.html`, `vite.config.ts`, `package.json` — entry and build setup
