# CoziNexa Official Website — Frontend Architecture & Implementation Plan

This plan translates the `REFERENCE_DESIGN_AUDIT.md` findings into a cohesive, maintainable, and high-performance Next.js website for **CoziNexa**. It closely reproduces the visual layout, typography, colors, curves, motion, and page architecture of the benchmark while eliminating technical debt (such as mixed Bootstrap + Tailwind + styled-jsx collisions and broken `/about` links) and keeping 100% original CoziNexa branding and content.

---

## 1. Recommended Tech Stack

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router) + TypeScript** | SEO-friendly SSR/SSG, clean file-based routing, image/font optimization (`next/font/google`). |
| **Styling** | **Tailwind CSS v4 + CSS Design Tokens** | Recreates the exact grid, Bento spans, curved `.radius-shape-top` geometry, and responsive breakpoints cleanly without Bootstrap CSS bloat. |
| **Typography** | `Manrope`, `Inter`, `Caveat`, `Syne` via `next/font/google` | Zero layout shift, exact match to the audited heading, body, signature, and showcase weights. |
| **Motion & Interactions** | **Framer Motion + Custom CSS Keyframes + WebGL Shader Canvas** | Powers `ScrollVelocity`, `CardStack` drag/click, `BubbleMenu` overlay transitions, `LogoLoop`, `StarBorder`, `CircularText`, and smooth accordion expansion. |
| **Icons** | `lucide-react` + crisp SVG brand/tech stack icons | Lightweight, consistent stroke icons alongside custom tech icons. |
| **Forms & Validation** | **React Hook Form + Zod** + Next.js Route Handler (`/api/contact`) | Dependent Service -> Budget select logic, country code + phone formatting, optional email/notes, spam protection, and email/CRM webhook delivery. |

---

## 2. CoziNexa Design Tokens (`src/styles/tokens.css`)

- **Core Brand & Accent Colors:**
  - `--cn-primary: #146ef5` (interactive blue, form panel, pills, highlights)
  - `--cn-primary-soft: #1d70e8` (prebuilt carousel accents)
  - `--cn-secondary: #28f67a` (mint green hover & trust badge)
  - `--cn-lime: #d6f037` / `--cn-lime-bright: #7bf109` (experience badge & active work drawer)
  - `--cn-gold: #ffd043` (contact banner breadcrumb & contact page submit button)
- **Surfaces:**
  - Dark Hero: `#000000` | Footer / Banner: `#111111` | Dark SaaS Inner Pages: `#05050a` (accents `#7c3aed`, `#10b981`, `#3b82f6`, `#06b6d4`)
  - Light Base: `#ffffff` | Soft Lavender-Gray: `#f7f8fe` | Prebuilt Sky Tint: `#f7faff` | Testimonials Gray: `#fafafa`
  - Bento Pastels: `#c7aff2`, `#a9e8e2`, `#abf98c`, `#a4b0f5`, `#e6f1f0`
- **Text & Borders:**
  - Headings: `#111111` / `#101522` / `#111827` | Body: `#696969` / `#657288` | Subtle Border: `rgba(3, 27, 225, 0.1)`
- **Layout Geometry:**
  - Max Container: `1290px` (`padding: 0 30px`)
  - Curved Sheet Overlap: `margin-top: -100px; border-radius: 100px 100px 0 0` (`50px` radius on `<=767px`)
  - Contact Split Footer Overlap: `-150px` bottom overlap into `#111111` footer

---

## 3. Required Pages & Routes

### Primary Navigation & Core Pages
1. **`/` — Homepage** (11-section flagship conversion flow matching exact reference sequence)
2. **`/services` — Services Overview** (Dark `#05050a` SaaS glassmorphic 3-pillar layout + consultation CTA)
3. **`/website` — Website Development (Long-Form Agency Landing)** (High-impact dark WebGL hero + Bento portfolio + 4-col hover-blue features + integrations + contact split)
4. **`/services/web-development` — Website Development (Service Specs)** (Dark `#05050a` split quote hero, 6 capability cards, tech strip, 3 animated counters)
5. **`/app-development` — App Development Showcase** (Light `pb-*` product/package showcase layout)
6. **`/custom-software-development` — Custom Software & CRM/ERP** (Tailored software architecture & business automation solutions)
7. **`/services/ui-ux-design` & `/services/seo-optimization`** (Supporting core service pages linked from footer)
8. **`/portfolio` (or `/project-grid`) — Project Showcase Grid** (Clean white hero with `Syne` two-tone display heading + 3-column responsive project grid + optional category filtering)
9. **`/about` — About CoziNexa** *(Fixes the 404 gap present on the reference site; showcases mission, leadership, process, stats, and agency culture)*
10. **`/contact` — Contact Us** (Dark banner with gold glow, 3-col Advantages cards, 2×2 info cards + light dependent form + embedded map)

### Legal & Optional Growth Pages
11. **`/privacy-policy` & `/terms`** — Required legal compliance pages
12. **`/solutions/[slug]` (Optional Phase 2)** — Prebuilt solutions & vertical/geo landing pages (e.g., E-Commerce, CRM, On-Demand Apps, City/Region SEO pages) driven by structured data files.

---

## 4. Component Architecture Inventory

### 4.1 Global Layout & Navigation (`src/components/layout/`)
- `BubbleMenu.tsx`: Fixed floating brand pill + circular hamburger/close toggle + full-screen rotated 6-pill overlay.
- `MainFooter.tsx`: Full homepage `#111111` footer (4-column grid, optional specialized links directory, copyright bar, circular scroll-to-top button, `150px` top overlap support).
- `CompactMarqueeFooter.tsx`: Inner-page `#111111` footer (`602px`) with giant top `"Get In Touch _"` horizontal marquee.
- `FloatingWidgets.tsx`: Bottom-right WhatsApp FAB (`#25d366`) + animated quick-quote chat prompt/widget.

### 4.2 Interactive UI Primitives (`src/components/ui/`)
- `WebGLShaderCanvas.tsx`: Smooth GPU fluid/plasma & light-streak background canvas with `prefers-reduced-motion` fallback.
- `StarBorderButton.tsx`: `#000000` pill (`border-radius: 20px`) with animated dual-gradient perimeter sweep.
- `SwapButton.tsx`: `.theme-btn` vertical `data-hover` text slide + `#28f67a` hover transition.
- `CircularTextBadge.tsx`: Rotating `218×210px` circular ring badge.
- `ScrollVelocityMarquee.tsx`: Dual-row kinetic typography marquee.
- `LogoLoop.tsx`: Opposite-direction continuous icon strip with edge fade masks.
- `DraggableCardStack.tsx`: Interactive `400×400px` 6-card fanned photo/UI stack.
- `AnimatedCounter.tsx`: Intersection-triggered number counters for service KPI strips.

### 4.3 Homepage Section Components (`src/components/home/`)
1. `HeroSection.tsx`: Full-bleed dark shader, `86px` centered display headline, avatar stack, tech icons, `StarBorderButton`, `CircularTextBadge`, and right-side rounded video/UI showcase container.
2. `TrustedLogosStrip.tsx`: Centered `H3` + continuous client logo carousel.
3. `PrebuiltCarouselSection.tsx`: `#f7faff` section with pill kicker, `<` / `>` circular buttons, and `276×320px` solution cards.
4. `ExpertSolutionsBento.tsx`: 5-card asymmetric pastel Bento grid (`#c7aff2`, `#a9e8e2`, `#abf98c`, `#a4b0f5`, `#e6f1f0`).
5. `CrmAboutMarqueeSection.tsx`: `280×280px` preview + copy + `StarBorderButton` + `ScrollVelocityMarquee`.
6. `LatestWorkAccordion.tsx`: `#f7f8fe` `.radius-shape-top` section with 7 expandable rows (`#7bf109` active preview drawer + rotating diagonal arrow).
7. `AboutAgencySection.tsx`: `DraggableCardStack` + blue-highlighted `H2` + 2-column 6-item checklist + CTA.
8. `ProjectMarqueeSection.tsx`: Infinite `500×380px` dark-card marquee with hover description reveal + "View All Projects" CTA.
9. `WhyChooseUsSection.tsx`: Asymmetric text + hairline divider + `692×440px` team/office photo.
10. `TechnologiesSection.tsx`: Pill header + dual `LogoLoop` strips.
11. `TestimonialsSection.tsx`: `#fafafa` track mixing `275×480px` video reel cards and `403×480px` written review cards (`Caveat` cursive signatures) + pagination dots.
12. `ContactSplitSection.tsx`: Left photo with 3 floating KPI pills & `#146ef5` brand card + right `#146ef5` dependent quote form overlapping the footer by `150px`.

### 4.4 Inner Page Components (`src/components/sections/` & `src/components/forms/`)
- `DarkServiceHero.tsx` & `DarkQuoteHero.tsx`: For `/services` and `/services/web-development`.
- `GlassServicePillars.tsx` & `CapabilityGrid.tsx`: Dark glassmorphic cards & 3×2 feature grids.
- `AsymmetricProjectBento.tsx`: `803×500px` + `387×500px` bento showcase for `/website`.
- `ProjectGridGallery.tsx`: 3-column portfolio grid for `/project-grid` / `/portfolio`.
- `ContactBanner.tsx`, `ContactAdvantagesGrid.tsx`, `ContactInfoCards.tsx`, and `ProjectInquiryForm.tsx` (shared schema supporting both the blue homepage variant and light `/contact` variant).

---

## 5. Phased Implementation Roadmap (For After Approval)

- **Phase 1 — Foundation & Design System:** Initialize Next.js + TypeScript + Tailwind v4 project, configure `Manrope` / `Inter` / `Caveat` / `Syne` fonts, design tokens, curved `.radius-shape-top` utilities, and `BubbleMenu` + Footers + `FloatingWidgets`.
- **Phase 2 — Interactive Primitives:** Build `WebGLShaderCanvas`, `StarBorderButton`, `SwapButton`, `CircularTextBadge`, `ScrollVelocityMarquee`, `LogoLoop`, and `DraggableCardStack`.
- **Phase 3 — Homepage Assembly:** Implement all 11 homepage sections in exact order with structured CoziNexa data files (`src/data/`).
- **Phase 4 — Core Inner Pages & Form Backend:** Build `/services`, `/website`, `/services/web-development`, `/app-development`, `/custom-software-development`, `/about`, `/project-grid`, `/contact`, `/privacy-policy`, `/terms`, and `/api/contact`.
- **Phase 5 — Responsive & Motion QA:** Verify Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`), `prefers-reduced-motion`, Lighthouse performance, and accessible keyboard/ARIA states (e.g., `BubbleMenu`, Accordion, Modal video player).

---

## 6. CoziNexa Business Profile Status (Provided vs. Remaining)

### 6.1 Provided Information (Recorded)
- **Brand Name & Tagline:** `CoziNexa` — *"Build • Innovate • Grow"* (from uploaded circular logo)
- **Logo Asset:** Uploaded circular badge (`CN` monogram in deep navy `#0a1345` and vibrant purple `#6c00ff`, with wave accents). Note: For the `100×28px` horizontal header pill and footer wordmark, we can pair this circular icon with a crisp `CoziNexa` SVG wordmark (or extract/create dark & light horizontal lockups).
- **Phone & WhatsApp:** `+91 96369 73572` (`9636973572`)
- **Email *(Needs Typo Confirmation)*:** Provided as `cozinexa@gamil.com` — confirm whether this should be `cozinexa@gmail.com`.
- **Location:** Jaipur, Rajasthan, India
- **Working Hours:** Open 24 Hours
- **Social Media:** Instagram (`https://www.instagram.com/cozinexa.ai?hvrq=MXJtZ20wbTM0bXM0Zw==`)
- **Live Portfolio Projects (Audited):**
  1. **SHADENZA** (`https://www.shadenza.com/`) — Career-Tech / Internship & Opportunity Marketplace (`Next.js App Router`, `React`, `Tailwind CSS`, `Vercel`; dual student/organization portals & verified listings).
  2. **GharDilaDo** (`https://ghardilado.com/`) — PropTech / Smart Rental & Property Consulting Platform (`React`, `Vite`, `Tailwind CSS`, `shadcn/ui`, `Supabase`, `Cloudinary`, `Google OAuth`, `i18n`).
  3. **Remaining Portfolio Slots, Testimonials & Prebuilt Cards:** Use clean structured demo/placeholder data in `src/data/` so the user can swap them anytime.
- **Pricing / Budget Tiers:** Architect-recommended competitive agency tiers (INR & USD options) configured per service in the dependent Contact Form dropdown.

### 6.2 Final Confirmations Needed (Everything Else Can Use Clean Placeholders)
1. **Email Spelling Confirmation:** Confirm whether `cozinexa@gamil.com` should be corrected to `cozinexa@gmail.com`.
2. **Real Agency Metrics (for Hero & Contact Badges):** Confirm your preferred stats (e.g., Projects Delivered, Client Satisfaction, 24/7 Support, Years of Experience) — or approve clean agency-appropriate defaults.
3. **"Book a Call" Action & Lead Delivery:** Should "Book a Call" open WhatsApp (`+91 96369 73572`), scroll/route to `/contact`, or use a Calendly URL? And should form submissions trigger WhatsApp/Email?
4. **Go-Ahead Approval:** Final confirmation to start Phase 1 implementation.
