# Project Overview & Technical Analysis — Misu The Diet Guru (`mizu_nutrition`)

> **Purpose of this file:** Self-contained architectural, functional, data, and operational reference for **Misu The Diet Guru**. Reading this file gives an AI assistant or developer a complete understanding of the codebase, conventions, content model, lead submission pipeline, and pending work without needing to re-scan the entire repository.

---

## 1. Executive Summary

- **Business / Brand:** **Misu The Diet Guru** — Personalised nutrition and diet consultation website based in **Ahmedabad, Gujarat, India**, offering both in-clinic and online consultations across India.
- **Package Name:** `mizu-nutrition` (private ESM project).
- **Core Architecture:** Minimal, editorial SSR-capable React 19 application powered by **TanStack Start** + **TanStack Router** (file-based routing) + **Tailwind CSS v4**, built with **Vite 8** and **Nitro** (targeting Cloudflare module output by default, with Node/other Nitro presets supported).
- **Design Philosophy:** Calm, content-first minimal aesthetic (no 3D scenes, no decorative blobs, no scroll hijacking, no synthetic illustrations). Configuration- and data-driven static content (`src/config/*`, `src/data/*`) with **no CMS** and **no unverified placeholder business data** — any unconfigured contact detail, social link, pricing, credential, or testimonial automatically hides its corresponding UI.

---

## 2. Tech Stack & Tooling

| Layer | Technologies & Versions (from `package.json`) |
| --- | --- |
| **Framework & Routing** | `@tanstack/react-start` (`1.168.61`), `@tanstack/react-router` (`1.170.42`), `@tanstack/react-query` (`^5.101.1`) |
| **UI & Language** | `react` (`^19.2.0`), `react-dom` (`^19.2.0`), `typescript` (`^5.8.3`) |
| **Build & Deployment** | `vite` (`8.1.7`), `nitro` (`3.0.260603-beta`, default `cloudflare-module` preset), `@vitejs/plugin-react` (`^5.2.0`) |
| **Styling & Components** | `tailwindcss` (`^4.3.5`), `@tailwindcss/vite`, `tw-animate-css`, shadcn/ui (`new-york` style in `components.json`), Radix UI (`accordion`, `dialog`, `dropdown-menu`, `slot`), `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Forms & Validation** | `react-hook-form` (`^7.71.2`), `@hookform/resolvers`, `zod` (`^4.6.7`), `date-fns` (`^4.1.0`), `react-day-picker` (`^9.14.0`) |
| **Testing & Linting** | `vitest` (`^4.1.12`), `jsdom`, `@testing-library/jest-dom`, `eslint` (`^9.32.0`), `typescript-eslint`, `prettier` (`^3.7.3`) |

### NPM Scripts (`package.json`)
- `npm run dev` — Start local Vite dev server (`vite dev`)
- `npm run build` — Production build (`vite build`)
- `npm run build:dev` — Development-mode build (`vite build --mode development`)
- `npm run preview` — Preview built bundle (`vite preview`)
- `npm run lint` — Run ESLint across the repo (`eslint .`)
- `npm run format` — Format codebase with Prettier (`prettier --write .`)
- `npm test` — Run unit tests once (`vitest run`)
- `npm run test:watch` — Run Vitest in watch mode (`vitest`)

### Strict TypeScript & ESLint Rules
- `tsconfig.json` enforces `strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`, `noPropertyAccessFromIndexSignature: true`, `noImplicitOverride: true`, `noImplicitReturns: true`, `noFallthroughCasesInSwitch: true`, and `@/*` -> `./src/*`.
- `eslint.config.js` blocks importing `"server-only"` (TanStack Start uses `*.server.ts` or `@tanstack/react-start/server-only` instead) and enforces React Hooks rules and Prettier formatting.

---

## 3. Project Conventions & Architectural Rules

1. **Auto-Generated Files (Do Not Edit Manually):**
   - `src/routeTree.gen.ts` (regenerated automatically by TanStack Router's Vite plugin).
2. **Vite / Nitro Constraints:**
   - Do not add compression plugins or set `content-encoding` in `src/server.ts` when deploying behind edge compression (to avoid double-encoding).
   - `vite.config.ts` directly configures `resolve.tsconfigPaths: true`, `tailwindcss()`, `tanstackStart({ server: { entry: "server" } })`, `nitro({ defaultPreset: "cloudflare-module" })`, `viteReact()`, and the `@` -> `./src` alias.
3. **Single Source of Truth:**
   - Business/contact/SEO/social settings live **only** in `src/config/*`.
   - Page copy, services, programmes, FAQs, testimonials, blog posts, image paths, and legal drafts live **only** in `src/data/*`.
   - Components read from `src/config/*` and `src/data/*` rather than hardcoding business details.
4. **Hide Unverified Details:** Empty config/data fields (WhatsApp, phone, email, address, map, socials, testimonials, credentials, pricing) keep their UI hidden or show neutral fallback text.
5. **Form Submission Boundary:** Client forms submit through Zod-validated TanStack Start server functions in `src/lib/leads.functions.ts` to server-only handlers in `src/lib/leads.server.ts`.
6. **Blog Scaling Note:** `src/data/blog.ts` holds a small fixed set of posts in code; move posts to a database or CMS if the blog grows substantially.

---

## 4. Directory Structure & File Map

```text
d:\GMS\mizu_nutrition\
├── public/
│   ├── images/                     # Brand logo (logo.png) and natural photographs (hero.jpg, kitchen.jpg, misu-portrait.jpg, thali.jpg, service-clinical.jpg, service-body.jpg)
│   ├── favicon.png                 # High-res 256x256 PNG favicon (generated from logo.png)
│   ├── favicon.ico                 # Multi-size ICO favicon (16/32/48px)
│   ├── apple-touch-icon.png        # 180x180 iOS home screen icon
│   └── robots.txt                  # Allows crawlers, links /sitemap.xml
├── src/
│   ├── config/                     # Central business config (site, contact, seo, social)
│   ├── data/                       # Static content modules (about, blog, faqs, images, legal, navigation, programmes, services, testimonials)
│   ├── lib/                        # Validation schemas, server fns, placeholder lead handlers, WhatsApp URL builder, analytics, error handling, cn()
│   ├── components/
│   │   ├── common/                 # Reusable UI wrappers (Breadcrumbs, CTASection, ContactInfo, FAQAccordion, LegalPage, PageHero, SectionHeading, cta)
│   │   ├── forms/                  # BookingWizard, EnquiryForm, shared field primitives
│   │   ├── layout/                 # Header, Footer, FloatingActions (desktop Call + WhatsApp stack & mobile sticky bar)
│   │   ├── sections/               # Homepage & landing sections (Hero, AboutPreview, ServiceBentoGrid, Testimonials, Programmes, BlogCards, HomeSections)
│   │   └── ui/                     # Minimal UI primitives (accordion, button, calendar, carousel, dropdown-menu, sheet)
│   ├── routes/                     # TanStack Start file-based routes (15 route files + __root.tsx)
│   ├── test/                       # Vitest setup & unit tests (leads.test.ts, app-routing.test.tsx)
│   ├── router.tsx                  # Per-request QueryClient + TanStack Router factory
│   ├── routeTree.gen.ts            # Auto-generated route tree
│   ├── server.ts                   # Custom Nitro/SSR fetch entrypoint wrapping TanStack Start server entry
│   ├── start.ts                    # TanStack Start middleware setup (error + CSRF middleware)
│   └── styles.css                  # Tailwind v4 @theme tokens, oklch palette, typography utilities
├── roadmap.md                      # Current progress & pending client/technical items
├── vite.config.ts
├── vitest.config.ts
├── tsconfig.json
├── eslint.config.js
└── components.json
```

---

## 5. Routing & Pages Architecture (`src/routes/`)

TanStack Start uses file-based routing in `src/routes/`. The root shell is `src/routes/__root.tsx`.

### Root Shell (`src/routes/__root.tsx`)
- **Head & Fonts:** Sets `lang="en-IN"`, `theme-color: #174B2C`, favicons (`/favicon.png?v=2`, `/favicon.ico?v=2`, `/apple-touch-icon.png?v=2`), `src/styles.css?url`, and Google Fonts (`Caveat`, `Playfair Display` & `Plus Jakarta Sans`).
- **Global Providers & Chrome:**
  - `QueryClientProvider` (per-request `QueryClient` from `src/router.tsx`)
  - Accessibility skip link (`#main`)
  - `Header` (clean minimal sticky navbar with transparent `Misu / The Diet Guru` logo lockup, direct top-level links on desktop `xl+`, and `Sheet` drawer on mobile)
  - `<main id="main"><Outlet /></main>`
  - `Footer` (brand lockup, Pages, Services, `ContactInfo`, copyright, `legalNav`)
  - `FloatingContactButtons` (desktop bottom-right Call + WhatsApp stack, hidden if empty)
  - `MobileStickyCTA` (mobile bottom bar with WhatsApp + Book Consultation — hidden on `/book-consultation`)
- **Fallbacks:** `NotFoundComponent` (404 page) and `ErrorComponent` (logs error and allows router reset/reload).

### Route Inventory

| Route File | URL Path | Purpose & Key Features | Structured Data (JSON-LD) |
| --- | --- | --- | --- |
| `index.tsx` | `/` | Concise Home page previews linking to dedicated subpages: `Hero` (untouched), `AboutPreview` (`Our Focus` teaser), `HomeServices` (1-line service summaries), `HomeApproach` (`Why Misu` 3 qualification/experience/award highlights), `HomeProgrammes` (compact fee cards), `Testimonials` sliding Success Stories carousel, and `CTASection` | `ProfessionalService` |
| `about.tsx` | `/about` | Founder intro (`SVP Hospital` experience), philosophy, approach, verified `Academic Qualifications` (`M.Sc.`, `B.Sc.`), `Clinical Experience` (`2+ Years`), `Recognition` (*Inspiring Women of Gujarat* award), and `Testimonials` sliding `Success Stories` carousel, `CTASection` | — |
| `services.index.tsx` | `/services` | Services overview displaying the 3 core services from Misu's profile (`Clinical Nutrition & Disease Management`, `Customized Body-Composition Diet Plans`, `Clean Eating & Lifestyle Counseling`), `CTASection` | — |
| `services.$slug.tsx` | `/services/$slug` | Dynamic service detail page via `loader` (`getService(params.slug)` -> `notFound()` if invalid): overview + focus tags, goals/benefits checklists, approach & expectations + medical note, service FAQs, 3 related services, `CTASection` | `Service`, `FAQPage`, `BreadcrumbList` |
| `diet-programmes.tsx` | `/diet-programmes` | `ProgrammeGrid` (3 tiers), feature/price comparison `<table>`, Online vs. Clinic consultation cards, `programmeFaqs`, `CTASection` | `FAQPage` |
| `success-stories.tsx` | `/success-stories` | Displays consented `testimonials` grid or neutral "Client stories are on their way" card, plus optional Google Reviews / Business Profile links | — |
| `blog.index.tsx` | `/blog` | Searchable (`?q=`) and category-filterable (`?category=`) blog index with uniform article grid (`PAGE_SIZE = 6`) | — |
| `blog.$slug.tsx` | `/blog/$slug` | Clean article reader with optional hero photo, sticky Table of Contents (`headingId`), sections/bullets, medical disclaimer banner, share buttons (WhatsApp, X, Copy link), author block, 3 related posts | `BlogPosting`, `BreadcrumbList` |
| `book-consultation.tsx` | `/book-consultation` | Accepts `?service=` search param; renders `externalBookingUrl` card if configured, otherwise renders the 5-step `BookingWizard` | — |
| `contact.tsx` | `/contact` | `PageHero`, `ContactSection` (with `EnquiryForm` + `ContactInfo` + `SocialLinks`), conditional `GoogleMap` embed, `FaqSection` | — |
| `privacy-policy.tsx` | `/privacy-policy` | Renders `LegalPage` with `legal.privacy` (marked as Draft) | — |
| `terms-and-conditions.tsx` | `/terms-and-conditions` | Renders `LegalPage` with `legal.terms` (marked as Draft) | — |
| `medical-disclaimer.tsx` | `/medical-disclaimer` | Renders `LegalPage` with `legal.disclaimer` (marked as Draft) | — |
| `cancellation-refund-policy.tsx` | `/cancellation-refund-policy` | Renders `LegalPage` with `legal.refund` (marked as Draft) | — |
| `sitemap[.]xml.tsx` | `/sitemap.xml` | Server `GET` handler dynamically generating XML sitemap for all static routes, 6 services, and 6 blog posts | — |

---

## 6. Server Runtime, Middleware & Lead Pipeline

### Server Entry & Middleware
- **`src/server.ts`:** Custom `fetch` wrapper around `@tanstack/react-start/server-entry`. Imports `./lib/error-capture` first, catches unhandled exceptions, and inspects 500 JSON responses for `{"unhandled":true,"message":"HTTPError"}` (which `h3` emits when swallowing throws) to recover the original stack via `consumeLastCapturedError()` and return the clean HTML fallback from `renderErrorPage()` (`src/lib/error-page.ts`).
- **`src/start.ts`:** Configures `startInstance` with `requestMiddleware: [errorMiddleware, csrfMiddleware]` (`csrfMiddleware` protects `serverFn` handlers from cross-site requests).
- **`src/router.tsx`:** Creates a fresh `QueryClient` per request to prevent SSR cross-request cache leakage, enables `scrollRestoration: true`, and sets `defaultPreloadStaleTime: 0`.

### Lead Capture Flow (Database-Agnostic Placeholder)
```text
Client Form (EnquiryForm.tsx / BookingWizard.tsx)
  ├── Client validation via Zod (src/lib/lead-schemas.ts)
  │     ├── normaliseIndianMobile() strips +91 / 91 / 0 / spaces & enforces [6-9]\d{9}
  │     └── website honeypot field must remain empty (max(0))
  ▼
TanStack Start Server Function (src/lib/leads.functions.ts)
  ├── submitEnquiry / submitAppointmentRequest (createServerFn POST + inputValidator)
  ▼
Server Handler (src/lib/leads.server.ts)
  ├── handleEnquirySubmission / handleAppointmentSubmission
  └── Currently validates & logs a placeholder confirmation ("ok")
      (TODO: plug in your database, email notification API, or webhook)
```

---

## 7. Configuration & Content Data Layer

### Central Config (`src/config/`)
- **`site.ts`:** Brand name (`"Misu The Diet Guru"`), `shortName` (`"Misu"`), `subtitle` (`"The Diet Guru"`), tagline (`"Heal Through Food. Transform Your Life."`), clinical description, `city` (`"Ahmedabad"`), `region` (`"Gujarat"`), `country` (`"India"`), `author`, `credit` (`{ label: "", url: "" }`), `externalBookingUrl` (`""`), `tracking` (`{ ga4Id: "", gtmId: "", metaPixelId: "" }`).
- **`contact.ts`:** `whatsappNumber` (`"919998297789"`), `phone` (`"+91 99982 97789"`), `email` (`"misuthediet@gmail.com"`), `hours` (`"10:30 AM to 1:00 PM"`); empty (`""`) for pending `onlineConsultations`, `address`, `mapsEmbedUrl`, and `mapsLink`.
- **`social.ts`:** `instagram`, `youtube`, `facebook`, `googleReviews`, `googleBusinessProfile` (all currently `""`).
- **`seo.ts`:** `pageMeta(title, description, type)` helper generating `<title>`, meta description, OpenGraph, and Twitter card tags.

### Content Data (`src/data/`)
- **`images.ts`:** Maps `/images/logo.png`, `/images/hero.jpg`, `/images/misu-portrait.jpg`, `/images/kitchen.jpg`, `/images/thali.jpg`, `/images/service-clinical.jpg`, and `/images/service-body.jpg`.
- **`services.ts`:** Exports the 3 verified `coreServices` from Misu's profile (`Clinical Nutrition & Disease Management`, `Customized Body-Composition Diet Plans`, `Clean Eating & Lifestyle Counseling`) displayed in Home, `/services`, Footer, and forms, while retaining detailed `/services/$slug` routes.
- **`programmes.ts`:** 2 verified consultation packages (`Initial Consultation` at `₹1,999/-` and `Follow-Up Package` [Next 2 Sessions] at `₹999/-`), plus `programmeFaqs`.
- **`blog.ts`:** 8 `blogCategories` and 6 draft `posts` (`image` is optional and uses real photos where relevant).
- **`about.ts`:** Verified `intro`, `founderIntro` (Clinical Dietitian & Lifestyle Counselor; 6 months SVP Hospital), `recognition` (*"Inspiring Women of Gujarat"* award by Divya Bhaskar News, presented by Ameesha Patel), `qualifications` (`M.Sc.` & `B.Sc.` Nutrition), `experience` (`2+ Years` total; `6 months` SVP Hospital), `philosophy` (3 items), and `approach` (3 items); empty arrays for `certifications` and `milestones`.
- **`faqs.ts`:** 4 concise FAQs aligned strictly with clinic timings and consultation packages.
- **`testimonials.ts`:** Contains 6 sample placeholder stories rendered in the auto-sliding `Testimonials` carousel on `/about` and at the bottom of `/` (replace with genuine consented reviews).
- **`navigation.ts`:** `mainNav` (6 top-level items: Home, About Misu, Services, Diet Programmes, Nutrition Blog, Contact Us) and `legalNav` (4 legal pages).
- **`legal.ts`:** Draft copy for `privacy`, `terms`, `disclaimer`, and `refund`.

### Conditional Rendering Rules (When Empty)
| Data / Config Field | Current State | UI Behavior When Empty |
| --- | --- | --- |
| `contact.whatsappNumber` | `"919998297789"` | Shows `FloatingContactButtons`, `WhatsAppLink`, WhatsApp row in `ContactInfo`, and WhatsApp button in `MobileStickyCTA` |
| `contact.phone` / `email` / `hours` | Populated | Displayed in `ContactInfo` (`+91 99982 97789`, `misuthediet@gmail.com`, `10:30 AM to 1:00 PM`) |
| `contact.address` / `onlineConsultations` | `""` | Rows omitted cleanly from `ContactInfo` until verified |
| `contact.mapsEmbedUrl` | `""` | Map section hidden on `/contact` |
| `social.*` | `""` | `SocialLinks` returns `null`; Google Review buttons hidden on `/success-stories` |
| `testimonials` | `[]` | Home `Testimonials` section returns `null`; `/success-stories` shows neutral pending notice |
| `about.qualifications` / `experience` / `recognition` | Populated | Background & credentials section displayed on `/about` (`certifications` & `milestones` still `[]`) |
| `programmes[i].price` | `"₹1,999/-"`, `"₹999/-"` | Renders verified consultation fees across `/` and `/diet-programmes` |
| `site.externalBookingUrl` | `""` | `/book-consultation` renders built-in 5-step `BookingWizard` |

---

## 8. UI Components & Design System

### Design System (`src/styles.css`)
- **Fonts:** Display serif `--font-display` (`"Playfair Display"`) for `h1`/`h2`/`h3`; sans `--font-sans` (`"Plus Jakarta Sans"`) for body copy.
- **Color Palette (all `oklch`):**
  - `--forest` (`#174B2C`), `--forest-deep`, `--leaf` (`#69C522`)
  - `--cream` (`#FFF9EF` — page background), `--offwhite` (`#FAF8F3`), `--ink` (`#23352A` — foreground)
  - `--sage` (`#A8BFA3`), `--sage-soft`
  - `--coral` (`#EF8979`), `--coral-deep`, `--peach`
  - `--sun`, `--sun-soft`
- **Custom Utilities:** `container-page` (max-width `1200px`), `section-y`, `text-hero`, `text-h2`, `text-h3`, `text-lead`, `eyebrow`, `shadow-soft`, `shadow-lift`.

### Interactive Components
- **5-Step Booking Wizard (`src/components/forms/BookingWizard.tsx`):**
  - Steps: `Service` -> `Consultation` (`online` / `clinic`) -> `Date & Time` (Shadcn `Calendar` with past dates disabled + Morning/Afternoon/Evening) -> `Your Details` (name, mobile, optional email/notes, privacy consent, honeypot) -> `Review` -> Submit via `useMutation` + `useServerFn(submitAppointmentRequest)`.
- **Enquiry Form (`src/components/forms/EnquiryForm.tsx`):**
  - Uses `react-hook-form` + `zodResolver(enquirySchema)` and `useServerFn(submitEnquiry)`.
- **WhatsApp & Analytics (`src/lib/whatsapp.ts`, `src/lib/tracking.ts`):**
  - `messageForPath(pathname)` tailors WhatsApp prefill text on `/services/:slug` pages.
  - `track(event, params)` pushes non-PII conversion events (`book_consultation_click`, `whatsapp_click`, `phone_click`, `enquiry_form_start`, `enquiry_form_submitted`, `appointment_request_submitted`, `programme_selected`) to `window.dataLayer`.

---

## 9. Testing & Verification

- **Config (`vitest.config.ts`):** `jsdom` environment, globals enabled, `src/test/setup.ts` (mocks `window.scrollTo` & `window.matchMedia`).
- **Test Files:**
  - `src/test/leads.test.ts` (10 tests): Indian mobile normalization/rejection, `enquirySchema` validation (required fields, consent, honeypot), `isPastDate`, and WhatsApp URL/message builders.
  - `src/test/app-routing.test.tsx` (1 test): Verifies TanStack Router resolves `/` without falling back to `rootRouteId`.

---

## 10. Current Project Status & Pending Work (`roadmap.md`)

### Completed
- Core multi-page website: Home, About, Services (index + 6 detail pages), Diet Programmes, Success Stories, Blog (index + 6 articles), Contact, 5-step Book Consultation wizard, 4 Legal pages, XML Sitemap, and 404/Error boundaries.
- Minimal editorial redesign with all 3D, GSAP, Lenis, Motion, decorative blobs, and synthetic SVG placeholders removed.
- Natural documentary photographs installed in `public/images/` (`hero.jpg`, `kitchen.jpg`, `misu-portrait.jpg`, `thali.jpg`).

### Open / Pending Items
1. **Backend Setup:** Implement real persistence / email notifications / rate limiting in `src/lib/leads.server.ts`.
2. **Known Technical Checks:** Hydration warning on home/blog pages noted in `roadmap.md` (cause not yet investigated).
3. **Waiting on Remaining Client Business Details:**
   - Full clinic street / building address and Google Maps embed/directions link (`src/config/contact.ts`).
   - Additional certifications or dated career milestones, if any (`src/data/about.ts`).
   - Genuine consented client testimonials and Google Reviews / Business Profile URLs (`src/data/testimonials.ts`, `src/config/social.ts`).
   - Social profile URLs, analytics IDs (`ga4Id`, `gtmId`, `metaPixelId`), and online payment links if needed.
   - Client review/approval of draft blog articles (`src/data/blog.ts`) and draft legal policy pages (`src/data/legal.ts`).

---

## 11. Quick-Start Guide for AI Assistants

- **To update business/contact details or analytics IDs:** Edit `src/config/site.ts`, `src/config/contact.ts`, or `src/config/social.ts`. Never hardcode them in components.
- **To update services, programmes, FAQs, testimonials, images, or blog posts:** Edit the corresponding file in `src/data/`.
- **To add a new page:** Create a file in `src/routes/` (TanStack Router regenerates `src/routeTree.gen.ts` automatically during dev/build). Do not create `src/pages/` or Next.js layouts.
- **To connect a database or email API for forms:** Update `handleEnquirySubmission` and `handleAppointmentSubmission` in `src/lib/leads.server.ts` (and keep validation in `src/lib/lead-schemas.ts` + `src/lib/leads.functions.ts`).
- **Before finishing any code change:** Run `npm test`, `npm run lint`, and `npm run build` to verify TypeScript strictness, tests, and Nitro SSR bundling.
