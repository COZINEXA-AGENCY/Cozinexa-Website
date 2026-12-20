# CoziNexa Official Agency Website

**Build • Innovate • Grow** — Official Next.js App Router website for **CoziNexa** (Jaipur, India • Open 24 Hours).

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + custom CSS tokens (`src/app/globals.css`)
- **Typography:** Manrope, Inter, Caveat, Syne
- **Graphics & UI:** Custom WebGL fragment shader canvas, CSS keyframe marquees, `lucide-react` icons

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Production Build
```bash
npx tsc --noEmit
npm run build
npm run start
```

## Updating Content
- **Brand, Contact, Nav & Budget Tiers:** `src/data/site.ts`
- **Portfolio Projects & Accordion Items:** `src/data/projects.ts`
- **Services, Bento Grid & Tech Stack:** `src/data/services.ts`
- **Testimonials & Case Spotlights:** `src/data/testimonials.ts`

## Email / Webhook Setup for `/api/contact`
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` (to receive email notifications at `cozinexa@gmail.com`) and/or `CONTACT_WEBHOOK_URL` (to send leads to Google Sheets, n8n, Zapier, or your CRM).
