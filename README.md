# PlantLens Website

Official Next.js website for **PlantLens Technologies Private Limited** — embedded electronics, industrial intelligence, and Battery Twin X electrothermal engineering.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, TypeScript 5, Swiss-editorial custom CSS design system (`Manrope`, `Inter`, `IBM Plex Mono`)
- **Enquiry API:** `POST /api/enquiries` with field validation, honeypot protection, IP rate limiting, and local JSONL persistence (`data/enquiries.jsonl`)

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` *(optional)* — Set to the confirmed production canonical origin (for example `https://example.com`) so `sitemap.xml` and `robots.txt` emit absolute URLs.
