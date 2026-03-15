# Luxury Real Estate Website

Bilingual (Arabic/English) real estate website built with Next.js App Router, TypeScript, and Tailwind CSS.

## Performance & SEO

- Hybrid rendering:
  - SSG/ISR for stable pages and project detail pages
  - SSR for filter-driven projects listing
- Optimized images via `next/image` with responsive delivery
- AVIF/WebP enabled in `next.config.ts`
- Fonts loaded via `next/font` to reduce CLS
- External scripts loaded with `next/script` using `afterInteractive` / `lazyOnload`

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## Optional Tracking Scripts

Copy `.env.example` to `.env.local` and set values as needed:

```bash
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_HOTJAR_ID=
NEXT_PUBLIC_CHATBOT_SRC=
```
