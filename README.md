# Misu The Diet Guru

Minimal, editorial website for personalised nutrition consultations in Ahmedabad and online across India, built with TanStack Start, React 19, TypeScript, and Tailwind CSS v4.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Build client and SSR production bundles
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint
- `npm run format` — Format files with Prettier
- `npm test` — Run Vitest unit tests

## Local Images Setup

All image paths are configured in `src/data/images.ts` and served from `public/`:

- `/favicon.png` — Brand emblem
- `/images/hero.jpg` — Nourish bowl photo
- `/images/kitchen.jpg` — Sunlit kitchen prep photo
- `/images/misu-portrait.jpg` — Clinic desk portrait
- `/images/thali.jpg` — Home-cooked Indian thali photo

## Lead Forms Backend

`EnquiryForm` and `BookingWizard` validate submissions with Zod (`src/lib/lead-schemas.ts`) and post to TanStack Start server functions (`src/lib/leads.functions.ts` -> `src/lib/leads.server.ts`). The server handlers currently run as validation/logging placeholders — connect your own database, email API, or webhook in `src/lib/leads.server.ts`.
