# Minavo Studio

A Persian RTL portfolio for Minavo Studio, built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run build
```

Production static export: `out/`. Upload its contents to a static web host. The site does not require a Node server in production. To preview that output locally, use a static file server (e.g. `npx serve out`).

## Customize

- `lib/content.ts` — navigation, portfolio concepts, services, example pricing and form options
- `components/studio.tsx` — sections, interactive project dialog, contact and navigation
- `components/hero.tsx` — animated hero
- `components/motion-ui.tsx` — reusable reveal motion
- `tailwind.config.ts` and `app/globals.css` — visual tokens, responsive utilities and local typefaces
- `public/assets` — studio logo, project artwork and fonts

The portfolio items are concept projects, not presented as client commissions. Pricing is indicative. The contact form generates a brief locally for copying or downloading; it does not transmit submissions. Connect a backend or email provider before offering automated submissions. Contact number: 09195090353.

## Minavo Studio — SEO and product integration

- Set `NEXT_PUBLIC_SITE_URL=https://your-domain.example` before production build, after acquiring a real domain. It drives canonical URLs and the sitemap.
- Pages: `/website-design/`, `/template-design/`, `/business-card/`, `/free-business-card/`, `/resume-builder/`, `/resume-guide/`.
- The current private preview cannot be indexed publicly. Publish to a public domain and verify ownership in Google Search Console; submit /sitemap.xml.
- The resume-builder landing is a product introduction only. Once the source is available, review its framework, authentication, payment, storage and PDF export; integrate its routes or connect a separate app under a dedicated subdomain. Never put secrets in NEXT_PUBLIC_* variables. Do not market or charge for unverified functionality.
