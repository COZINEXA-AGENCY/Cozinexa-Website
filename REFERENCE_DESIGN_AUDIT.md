# Reference Website UI/UX & Frontend Architecture Audit

**Reference URL:** `https://toogic.com/`  
**Target Brand:** CoziNexa (Visual & Structural Benchmark Only)  
**Audit Method:** Live browser inspection across Desktop (`1440×900` / `1283px`), Tablet (`768×1024`), and Mobile (`<=575px` / `<=479px` / `390×844`) viewports with computed style and DOM inspection.

> [!IMPORTANT]
> **Originality & IP Guardrail:** This document records *visual design patterns, layout geometry, typography, color tokens, spacing, responsiveness, and interaction mechanics* only. All CoziNexa deliverables must use 100% original CoziNexa copy, brand identity, logos, client assets, testimonials, portfolio items, and clean original source code.

---

## 1. Global Design System & Technical Architecture

### 1.1 Tech Stack Observed
- **Framework:** Next.js App Router (`/_next/static/`), hybrid styling combining Bootstrap 5 grid utilities (`--bs-*`), Tailwind CSS v4 (`oklch` variables), styled-jsx, and creative-agency utility architecture.
- **Animation & Interactive Primitives:**
  - Scroll reveal animations (`aos-init` / `aos-animate`, e.g., `fade-up`, `fade-right`)
  - WebGL `<canvas>` fluid plasma/light-streak hero shader
  - Animated gradient border buttons (`StarBorder` CSS keyframes)
  - Circular rotating SVG/text badge (`CircularText`)
  - Dual-direction velocity scroll marquees (`ScrollVelocity`)
  - Interactive draggable/fanned `CardStack`
  - Infinite horizontal `LogoLoop` & card carousels (`slick-slider` / CSS `@keyframes`)
  - Hover text-swap button transitions (`data-hover` pseudo-element)

### 1.2 Typography Hierarchy
| Role | Font Family | Weights | Desktop Sizes / Line Height | Color |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero Headline** | `Manrope, sans-serif` | `600`, `700`, `800` | `86px / 103.2px` (Homepage Hero), `130px / 130px` (`/website` Hero), `100px / 120px` (`/contact` Banner) | `#ffffff` |
| **Section Headings (`H2`)** | `Manrope, sans-serif` | `700`, `800` | `44px / 52.8px` (standard), `51.33px / 55.44–56.47px` (Prebuilt & Testimonials) | `#111111`, `#101522`, `#111827`, `#ffffff` |
| **Card / Sub-headings (`H3`/`H4`/`H5`)** | `Manrope, sans-serif` | `600`, `700` | `30px / 45px` (`H3`), `24px / 36px` (`H4`), `22px / 33px` (`H5`) | `#111111` / `#ffffff` |
| **Showcase / Grid Hero (`H1`)** | `Syne, sans-serif` | `700` | `68px` (`/project-grid`) | `#111111` + Indigo-Violet |
| **Body Copy & UI Labels** | `Inter, sans-serif` | `400`, `500`, `800` | `16px / 30px` (standard), `17px / 29.75px` (subtitles), `13px` (pill kickers) | `#696969`, `#657288` |
| **Form Inputs & Buttons** | `Manrope, sans-serif` | `600`, `700` | `16px` | `#ffffff` (dark form) / `#212529` (light form) |
| **Testimonial Signatures** | `Caveat, cursive` | `700` | `26px / 39px` | `#111827` |

### 1.3 Color Palette
- **Primary Brand Blue:** `#146ef5` (buttons, pills, contact form background, active icons), `#1d70e8` (prebuilt carousel accents), `#367cff` (text highlight block), `rgba(3, 27, 225, 0.1)` (hairline borders)
- **Secondary Mint Green:** `#28f67a` (button hover background, badge pill)
- **Accent Lime / Yellow:** `#d6f037` (experience badge), `#7bf109` / `#90ff30` (active work accordion strip), `#ffd043` (`/contact` active breadcrumb & submit button)
- **Dark Surfaces:** `#000000` (Homepage & `/website` heroes), `#111111` (Footer & Contact banner), `#05050a` (Dark SaaS inner pages with `#7c3aed` violet, `#10b981` emerald, `#3b82f6` blue, `#06b6d4` cyan)
- **Light Surfaces:** `#ffffff` (base), `#f7f8fe` (latest works / light cards), `#f7faff` (prebuilt launch strip), `#fafafa` (testimonials)
- **Bento Card Pastels:** `#c7aff2` (lavender), `#a9e8e2` (mint teal), `#abf98c` (lime), `#a4b0f5` (periwinkle), `#e6f1f0` (ice gray)

### 1.4 Containers & Responsive Breakpoints
- **Primary Container:** `.container-1290` (`max-width: 1290px`–`1350px`, `padding: 0 30px`), `.container-fluid` (`padding: 0 25px`).
- **Breakpoints:** `>=1600px`, `1400–1599px`, `1200–1399px`, `<=1199px`, `<=991px`, `<=899px` (navigation overlay switch), `<=767px` (tablet/mobile layout stack), `<=575px` (single-column forms/cards), `<=479px` & `<=375px` (compact typography).

---

## 2. Header & Navigation (`BubbleMenu`)

- **Structure & Position:** Floating minimal header (`position: fixed` on scroll, `top: 32px`, `height: 56px`, `padding: 0 32px`, `z-index: 99`) with transparent background — no traditional horizontal text nav bar or header CTA button.
- **Elements:**
  1. **Left Brand Pill:** `152×56px`, `#ffffff` background, `border-radius: 999px`, `padding: 0 16px`, `box-shadow: 0 4px 16px rgba(0,0,0,0.08)`, housing a `100×28px` logo.
  2. **Right Menu Toggle Button:** `56×56px` circle (`border-radius: 50%`), `#ffffff`, `box-shadow: 0 4px 16px rgba(0,0,0,0.12)`, two `26×2px` `#111111` bars animating into an `×` when active.
- **Full-Screen Menu Overlay (`z-index: 98`):**
  - Displays 6 large white rounded pill cards (`#ffffff` fill, `#111111` text, `Inter 51.33px` / `clamp(1.2rem, 3vw, 4rem)`, `border-radius: 999px`, `padding: 38.5px 0`) with alternating tilt angles (`-8deg`, `-6deg`, `+8deg`, `-8deg`, `-8deg`, `+8deg`).
  - Reference links: Home, App Development, CRM, Custom Software, Website, Contact.
- **Responsive Behavior (`<=899px` / `390px`):**
  - Top bar padding shrinks to `0 12px`; brand pill & toggle shrink to `48px` height.
  - Overlay gains `padding-top: 120px`; pills stack in a single vertical column (`flex: 0 0 100%`, `row-gap: 16px`, `min-height: 80px` per pill).

---

## 3. Homepage Sections in Exact Order (Top to Bottom)

### Section 1: Hero (`y: 0–1200px`, `h: 1200px`)
- **Layout:** Full-bleed `#000000` canvas with live WebGL purple/blue plasma shader behind `.container-1290`. Top full-width centered headline followed by an asymmetric 2-column split (`col-lg-6` / `col-lg-6`).
- **Typography:** Centered headline (`Manrope 86px / 103.2px w600–700 #ffffff`). Left column sub-heading (`Manrope 22px / 33px w700 #ffffff`).
- **Left Column Elements:**
  - `1k+ Trusted Clients` label + 6 overlapping circular avatars (`65×65px`, `border-radius: 50%`, white border).
  - 4 technology badges (`50×50px`).
  - **`StarBorder` CTA Button:** `border-radius: 20px`, `#000000` inner fill, `1px solid #222222`, `padding: 16px 26px`, `#ffffff` text, animated perimeter light sweep (`Book a Call`).
  - **`CircularText` Badge:** `218×210px` continuously rotating circular ring text (`font-weight: 900`, `#ffffff`).
- **Right Column Visual:** Rounded showcase card (`max-width: 600px`, `border-radius: 20px`, `background: rgba(246,246,245,0.27)`) housing an auto-looping MP4 mobile/app interface preview video (`object-fit: contain`).
- **Responsive:**
  - `768px`: Headline drops to `40px / 48px`; 2 columns stack vertically (`720px` width).
  - `<=575px` / `390px`: Stacked single column; client avatars shrink to `50×50px`.

### Section 2: Trusted Logos + Prebuilt App Carousel + Expert Solutions Bento (`y: 1100–3295px`, `h: 2195px`)
- **Curved Transition:** Uses `.radius-shape-top` (`margin-top: -100px`, `border-radius: 100px 100px 0 0`, `#ffffff`, `z-index: 2`) overlapping the bottom of the dark hero (`50px` radius at `<=767px`).
- **2A — Client Logo Strip:** Centered `H3` (`Manrope 30px / 45px w700 #111111`) + continuous React Slick client logo carousel.
- **2B — Prebuilt Launch Carousel (`y: 1375px`, `h: 836px`):**
  - Background `#f7faff`, vertical padding `76px 0` (`46px 0` at `<=575px`).
  - Centered pill eyebrow (`inline-flex`, `h: 38px`, `padding: 0 16px`, `border-radius: 999px`, `rgba(29,112,232,0.1)` bg, `#1d70e8` text, `Inter 13px w800`), `H2` (`Manrope 51.33px / 55.44px w700 #101522`), subtitle (`Inter 17px / 29.75px #657288`).
  - Horizontal card track with `42×42px` circular `<` / `>` nav buttons (`#ffffff` bg, `#1d70e8` icon). Cards are `276×320px` (`260px` on mobile), `#ffffff`, `1px solid rgba(29,112,232,0.1)`, `border-radius: 8px`, `padding: 12px`, `gap: 14px`, showing a `.webp` product thumbnail + title + short subtitle.
  - Responsive `H2`: `36px` (`768px`), `31px` (`<=575px`).
- **2C — Expert Solutions We Offer (Asymmetric Bento Grid):**
  - Centered `H2` (`Manrope 44px / 52.8px w700 #111111`; `42px` at `768px`; `33px` at `<=575px`).
  - 3-column Bento (`col-xl-4 col-md-6`):
    - Left col: 2 stacked cards (`371px` `#c7aff2` + `341px` `#a9e8e2`)
    - Center col: 1 full-height card (`780px` `#abf98c`)
    - Right col: 2 stacked cards (`400px` `#a4b0f5` + `350px` `#e6f1f0`)
  - Card style: `border-radius: 10px`, `border: 1px solid rgba(3,27,225,0.1)`, `padding: 50px 50px 30px`, flex column centered, illustration above `H4` (`Manrope 24px / 36px w700 #111111`).
  - Responsive: Wraps to 2 columns at `768px` (5th card centered); stacks 1-column (`100%`) at `<=575px`.

### Section 3: Business Management / CRM About + Dual Marquee (`y: 3295–4117px`, `h: 822px`)
- **Top Split:** `.container-1290` with `col-lg-3` (`280×280px` rounded dashboard preview photo) + `col-xl-7 col-lg-9` (`H2` `Manrope 44px / 52.8px w700 #111111`, body `Inter 16px / 30px #696969`, and `#000000` `StarBorder` pill CTA `139×65px`, `border-radius: 20px`).
- **Bottom Sub-section (`ScrollVelocity`):** Full-bleed dual-row giant kinetic text (`80px / 80px w700`, `5rem` at `>=768px`), Row 1 scrolling left-to-right and Row 2 scrolling right-to-left.
- **Responsive:** Columns stack vertically at `768px` and below; `.scroller` drops to `36px / 30px` at `<=575px`.

### Section 4: Interactive Work Accordion (`#projects`, `y: 4017–5973px`, `h: 1956px`)
- **Background & Geometry:** `#f7f8fe` (`bgc-lighter`), `.radius-shape-top` (`margin-top: -100px`, `border-radius: 100px 100px 0 0`), `padding: 130px 0`.
- **Header:** Centered `#ffffff` pill badge (`#146ef5` text) + `H2` (`Manrope 44px / 52.8px w700 #111111`).
- **7 Accordion Rows:** WordPress (default open), HTML, React, Angular, Custom Software, Mobile App, E-Commerce Data Entry.
  - **Collapsed Row:** `h: 161px`, `border-bottom: 1px solid #696969`, left category pill (`160px` wrap) + huge title (`100px`) + diagonal arrow button (`rotate(-45deg)`).
  - **Expanded `.active` Row:** `h: 457px`, `#ffffff` card, `1px solid #111111`, `border-radius: 10px`, `0.5s` transition. Top header shows `#146ef5` rotated arrow (`rotate(45deg)`, `top: 45px`). Bottom `.active-area` uses bright lime `#7bf109` / `#90ff30` (`padding: 40px 30px`) with a `401×216px` preview image + `H3` + description (`max-width: 500px`).
- **Responsive:**
  - `768px`: Container `690px`; active height `399px`, collapsed `136px`, `.title` `75px`, preview image `204×110px`.
  - `<=575px` / `390px`: Active height `443px` (stacked), collapsed `164px`, `.title` `60px` (`<=767px`), `50px` (`<=479px`), `40px` (`<=375px`); preview image `82×44px`; `.category-wrap` `125px`; `.detail-btn` `top: 40px`.

### Section 5: About Agency + Draggable `CardStack` (`y: 5974–6881px`, `h: 907px`)
- **Container:** `.container.bordered-x` (`max-width: 1290px`, `padding: 130px 30px 100px`).
- **Left Column (`CardStack`):** `400×400px` interactive stack of 6 fanned/rotated square cards (`320–379px`, `4.67px solid #ffffff` border, `border-radius: 20px`) displaying agency deliverables/scenes; clickable/draggable to cycle cards.
- **Right Column:** Bordered white pill (`About Agency`), `H2` (`Manrope 44px / 52.8px w700 #111111`) featuring a blue `#367cff` highlight block behind a key phrase, narrative paragraph (`Inter 16px / 30px #696969`), 2-column 6-item checkmark grid (`Manrope 16px w500 #111111`), and black `StarBorder` CTA (`Book a Call`).
- **Responsive:** Stacks vertically at `768px` (`CardStack` keeps `400px` height); the 6-item checkmark grid stays 2-column down to `<=575px`.

### Section 6: Latest Projects Infinite Marquee (`y: 6881–7520px`, `h: 639px`)
- **Background:** `linear-gradient(#ffffff 0px, oklch(0.985 0.002 247.839) 100%)`.
- **Header:** Centered gradient-clipped `H2` (`Manrope 44px / 52.8px w700`) + subtitle (`Inter 18px / 28px`).
- **Slider Track:** Continuous `.animate-scroll-left` track (`hover:pause`). Each card is `500×380px`, `border-radius: 32px`, `margin: 5px 10px`, `#000000` bg with `object-cover object-top` screenshot. Bottom-left overlay shows `H3` (`Manrope 30px / 45px w700 #ffffff`); on card hover, a hidden description (`opacity-0` -> `opacity-100`, `h-0` -> `auto`) and arrow icon reveal over `500ms`.
- **Footer CTA:** Centered black pill button (`View All Projects`).
- **Responsive:** Cards preserve `500×380px` dimensions inside the overflow-hidden marquee across tablet and mobile.

### Section 7: Why Choose Us (`y: 7520–8418px`, `h: 898px`)
- **Spacing:** `padding: 130px 0 80px`.
- **Layout:** Asymmetric 2-column split (`col-xl-4 col-lg-5` + `col-lg-7`).
  - Left: White bordered pill (`#146ef5` text, `border: 1px solid rgba(3,27,225,0.1)`, `border-radius: 10px`, `padding: 3px 20px`), `H2` (`Manrope 44px / 52.8px w700 #111111`), horizontal hairline divider, body paragraph (`Inter 16px / 30px #696969`).
  - Right: `692×440px` rounded team/office photo (`border-radius: 10px`).
- **Responsive:** Stacks 100% vertically at `768px` (`690×438px` image) and mobile (`290px` tall at `501px`).

### Section 8: Technologies Dual Marquee (`y: 8418–9067px`, `h: 649px`)
- **Spacing:** `padding: 130px 0 100px`.
- **Header:** Centered bordered pill (`Technologies`, `#146ef5`), `H2` (`Manrope 44px / 52.8px w700 #111111`), subtitle.
- **LogoLoop:** Two continuous opposite-direction horizontal icon strips (`height: 40px`, `50px` gap, `40×40px` tech icons with soft horizontal edge fade masks) running via RAF transform across all viewports.

### Section 9: Testimonials Carousel (`y: 9067–9991px`, `h: 924px`)
- **Background & Spacing:** `#fafafa`, `padding: 100px 0`.
- **Header:** Left-aligned uppercase eyebrow (`TESTIMONIALS`) + `H2` (`Manrope 51.33px / 56.47px w800 #111827`).
- **Mixed Card Track + 5 Pagination Dots (`8×8px`):**
  1. **Video Testimonial Card:** `275×480px`, `border-radius: 28px`, `padding: 20px`, `border: 1px solid rgba(255,255,255,0.18)`, `box-shadow: 0 20px 48px rgba(0,0,0,0.28)`, full-bleed portrait photo, top-right pill (`Video / Reel ↗`), center white play button, bottom speaker name/role (`Inter 20px w800 #ffffff`).
  2. **Written Review Card:** `403×480px`, `#ffffff`, `padding: 36px`, `border-radius: 26px`, `border: 0.67px solid rgba(17,24,39,0.08)`, `box-shadow: 0 15px 35px rgba(0,0,0,0.02)`, top circular client avatar/logo (`56px`), quote (`Inter`), bottom handwritten signature (`Caveat 26px w700 #111827`).
- **Responsive:**
  - `768px`: Written cards narrow to `345×480px`; video cards stay `275×480px`.
  - `<=767px` / `390px`: Container padding `18px`; written cards switch to `min-height: 380px; height: auto; padding: 24px`; video cards shrink to `260×460px`.

### Section 10: Contact CTA & Split Form (`y: 9991–10843px`, `h: 852px`)
- **Overlap Geometry:** `padding: 0 0 130px`, `z-index: 2` — overlaps the top of the dark footer by **`150px`**.
- **Left Visual Panel (`589×584px`):** Office/founder portrait (`border-radius: 7px`) with 3 floating color-coded metric pills (`#146ef5`, `#28f67a`, `#d6f037`) and a bottom `#146ef5` brand card (`559×196px`, `border-radius: 10px`, `padding: 28px`).
- **Right Blue Form Panel (`589×722px`):** `background: #146ef5`, `border-radius: 10px`, `padding: 40px 50px 50px`.
  - 2-column `.col-sm-6` grid with transparent inputs (`border-bottom: 1px solid rgba(255,255,255,0.1)`, `Manrope 16px w600 #ffffff`): Full Name, Country Code + Phone, Service Required (dependent on Budget dropdown), Preferred Language, Email (optional), Project Idea textarea (`col-sm-12`, `h: 115px`), Consent radio (`20×20px`), and `.theme-btn.style-two.hover-secondary` submit button (`#ffffff` bg -> `#28f67a` hover with vertical `data-hover` text swap).
- **Responsive:**
  - `768px`: Panels stack vertically (`720px` wide) while keeping the `150px` footer overlap and 2-col form grid.
  - `<=575px` / `390px`: Form fields stack to 1 column (`100%`); at `<=479px`, form horizontal padding tightens (`50px` -> `30px`).

### Section 11: Footer & Floating Global Widgets (`y: 10693–12086px`, `h: 1393px`)
- **Background:** `#111111` with subtle bottom watermark graphic, `padding: 100px 0 0`.
- **Top 4-Column Row (`col-lg-4`, `col-lg-4`, `col-lg-2`, `col-lg-2`):**
  1. Large white brand logo, short tagline, 4 circular dark-bordered social icon buttons.
  2. Contact Us (Phone/WhatsApp, Email, Location with `#146ef5` icons).
  3. Quick Links (About, Services, Portfolio, Contact, Book a Call).
  4. Services (Web Dev, App Dev, Software Dev, SEO, UI/UX).
- **Middle SEO Directory Bands (`border-top: 1px solid rgba(255,255,255,0.08)`, `padding-top: 28px`):**
  - Inline horizontal links for specialized packages & geographic service hubs.
- **Bottom Copyright Bar:** Copyright left + Legal links (`Privacy Policy`, `Terms of Service`) right + centered `55×55px` white circular scroll-to-top button.
- **Floating Global Widgets:** Bottom-right `#25d366` `60×60px` WhatsApp FAB + animated chat/quote assistant trigger pill.
- **Responsive:** `768px` wraps top 4 columns into a 2×2 grid; `<=575px` stacks all columns and legal links vertically.

---

## 4. Inner Pages Audited

| Route | Theme Style | Key Layout & Sections Observed |
| :--- | :--- | :--- |
| **`/services`** | **Dark SaaS (`#05050a`)** | 1) Centered Hero (`padding: 150px 0 100px`, purple eyebrow, `H1 Manrope 52px`). 2) 3 Glassmorphic Pillar Cards (`rgba(15,15,25,0.7)`, `383×543px`, `border-radius: 20px`) accented in violet (`#7c3aed`), emerald (`#10b981`), and blue (`#3b82f6`) with feature checklists. 3) Gradient Consultation CTA Box (`725px`, `border-radius: 24px`). 4) Compact `#111111` Footer (`602px`) with giant `Get In Touch _` scrolling top marquee. |
| **`/website`** | **Dark Hero + Light Ridda Long-Form** | 1) `#000000` WebGL light-streak Hero (`H1 Manrope 130px/130px w800`), `StarBorder` + `CircularText`, avatars. 2) 5 Benefit cards -> CRM ROI split -> 7-row Work Accordion -> `CardStack` About -> Asymmetric Bento Project Showcase (`803×500px` + `387×500px`, `border-radius: 24px`) -> Why Choose Us -> 4-col `.service-two-item` hover-blue cards (`#f7f8fe` -> `#146ef5`) -> `.integration-item` white icon grid -> Testimonials -> Blue Contact Split -> Marquee Footer. |
| **`/services/web-development`** | **Dark SaaS (`#05050a`)** | 1) Split Hero (`829px`): Left pill badge, `H1 Manrope 54px/62.1px`, colored span highlights; Right dark Quote Card with `#7c3aed` CTA button. 2) Logo Strip (`220px`). 3) 6-Card Capability Grid (`3×2`). 4) Tech Stack Strip (`366px`). 5) 3-Metric Animated Counter Strip (`52px w800` in `#7c3aed`, `#3b82f6`, `#06b6d4`). 6) Bottom CTA + Compact Marquee Footer. |
| **`/app-development`** | **Light Product Showcase (`#ffffff`)** | 12-section light `pb-*` product/package layout (`Manrope 53.9px #111827` H1) matching the homepage's Prebuilt Launch & Testimonials light aesthetic. |
| **`/project-grid`** | **Pure White Showcase (`#ffffff`)** | Full-viewport white Hero (`Syne 68px w700` two-tone headline + glossy 3D spheres) -> Filterless 3-column grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, 18 cards `380×339px`) -> Bottom CTA (`323px`) -> Compact Marquee Footer (`602px`). |
| **`/contact`** | **Ridda Light + Dark Banner** | 1) `#111111` Banner (`678px`) with 3D torus graphic, warm gold radial glow, right office photo, `H1 Manrope 100px`, `#ffd043` breadcrumb, and subtle brand marquee. 2) 3-col Advantages (`#f7f8fe` cards, `padding: 50px 45px 26px`). 3) Split Contact Info (2×2 bordered info cards) + Light Vertical Form (`#ffffff` inputs, `#e9ecef` dependent budget select, `#ffd043` submit button). 4) Full-width (`1267×620px`) Google Map `<iframe>`. 5) Compact Marquee Footer. |
| **`/about`** | **Missing (HTTP 404)** | Linked in the reference footer Quick Links, but returns 404 on the live reference site. **Action for CoziNexa:** Build a complete, dedicated `/about` page so no link breaks. |

---

## 5. Hover, Transition & Motion Catalog
1. **`.theme-btn` Vertical Text Swap:** Resting `span` slides up (`-50%`, `opacity: 0`) while `::before` (`data-hover`) slides up from `+50%` to `0` (`opacity: 1`) over `0.3s`; `.hover-secondary` shifts background from `#ffffff` to `#28f67a`.
2. **`StarBorder` Perimeter Sweep:** Dual radial gradients animate smoothly along top/bottom borders (`star-movement-top` / `star-movement-bottom`) inside a `20px` rounded pill.
3. **Project Marquee Card Hover:** Continuous horizontal scroll pauses on track hover (`hover:pause`); individual `500×380px` cards expand a hidden bottom description (`height: 0 -> auto`, `opacity: 0 -> 1`) and arrow indicator over `500ms`.
4. **Accordion `.detail-btn`:** Arrow icon rotates from `-45deg` (collapsed) to `+45deg` in `#146ef5` (active) while expanding the `#7bf109` preview drawer (`0.5s`).
5. **`.service-two-item.hover-two`:** `#f7f8fe` light card transitions smoothly to `#146ef5` brand blue background with inverted white text on hover.
6. **BubbleMenu Toggle:** Two horizontal `26×2px` bars morph cleanly into an `×` while staggered white pills animate into view.
