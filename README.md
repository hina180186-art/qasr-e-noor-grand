# Qasr-e-Noor Grand — Luxury Wedding Marquee Showcase

Mobile-first Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 website engineered for conversion and 5-minute rebranding across any Gujranwala marquee or banquet hall.

**Demo Showcase Built by JUNXION ([junxion.dev](https://junxion.dev))**

---

## Brand & Media Assets

- Geometric architectural monogram: `public/brand/qen-monogram.svg`
- Inline responsive brand component: `src/components/BrandLogo.tsx` (with dark-ink monochrome `@media print` support)
- Browser icons: `public/icon.svg`, `src/app/icon.svg`, `public/apple-touch-icon.png` (`180×180`)
- WhatsApp / Open Graph social share card: `public/images/og-cover.jpg` (`1200×630`)
- Bespoke optimized local WebP photography across `public/images/` (`hero-marquee.webp`, `halls/*.webp`, `gallery/*.webp`) — zero external hotlinks.

## Local Development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000` (landing page) and `http://localhost:3000/book` (4-step booking & quote wizard).

## Verification Checks

```powershell
npm run verify:quote ; node scripts/verify-config.mjs ; npm run typecheck ; npm run lint ; npm run build
```

## 1-Minute Prospect Rebrand Checklist

1. Open `src/config/venueConfig.ts` and update:
   - `brand` (`name`, `wordmarkPrimary`, `wordmarkSecondary`, `monogram`, `tagline`, `heroHeadline`, `heroLead`)
   - `location` (`addressLine`, `cityRegion`, `mapsEmbedUrl`, `mapsDirectionsUrl`)
   - `contact` (replace demo placeholder `phoneDisplay`, `phoneHref`, `whatsappNumber`, `whatsappDisplay`, `email`)
   - `halls`, `menuTiers`, `pricingAddons`, and `tax.section236CB` (`defaultAppliesTo`: `"total"` or `"food"`)
2. Overwrite matching WebP files inside `public/images/` (or change `src` paths in `src/config/assets.ts`) and update `public/images/og-cover.jpg`.

## Connect `NEXT_PUBLIC_SHEET_WEBHOOK_URL`

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SHEET_WEBHOOK_URL` to your deployed Google Apps Script Web App URL (or Make/n8n webhook).
3. Submissions POST JSON with `Content-Type: text/plain;charset=utf-8` to prevent CORS preflight failures. Leaving it blank runs safely in pure client-side demo mode without blocking the quote receipt.

## Static Export Deployment (`out/`)

`next.config.ts` enables `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` for zero-cost static hosting on Vercel or Cloudflare Pages.

- **Vercel:** Connect the GitHub repo (`hina180186-art/qasr-e-noor-grand`), keep default Next.js build (`npm run build`), and set `NEXT_PUBLIC_SHEET_WEBHOOK_URL` + `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables.
- **Cloudflare Pages:** Build command `npm run build`, output directory `out`.
