# Trident Glass Services — Home page (Next.js)

A single-page redesign of the Trident Glass Services home page, built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit things

- **Business details, services, projects, suburbs, FAQs:** `lib/site.ts` (all content lives here)
- **Map locations:** `locations` in `lib/site.ts` — one line per suburb (name, region, latitude, longitude)
- **Holiday ribbon and snow:** set `holiday.enabled` to `false` in `lib/site.ts` after the holidays
- **Home page sections:** `app/page.tsx`
- **Header / footer:** `components/Header.tsx`, `components/Footer.tsx`
- **Quote form:** `components/QuoteForm.tsx`
- **Project photos:** `public/projects/` · **Logos:** `public/logo.png`, `public/logo-white.png`
- **Colours and fonts:** `tailwind.config.ts`

## Before going live

1. **Quote form** currently opens the visitor's email app with the details filled in. To receive enquiries directly, connect it to a form service (e.g. Formspree, Resend) or a Next.js API route.
2. **Service descriptions** in `lib/site.ts` are draft copy — check the wording suits how you work.
3. **Social links** for LinkedIn may need the exact company page URL.
4. **Inner pages** (services, projects, about, blog, careers, privacy policy) from the current site are not included in this build; menu links scroll to sections on the home page.

## Deploy

Push to GitHub and import the repo on Vercel — no extra settings needed.
