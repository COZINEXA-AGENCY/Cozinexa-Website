export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortTag: string;
  description: string;
  liveUrl?: string;
  techStack: string[];
  accentColor: string;
  badgeText?: string;
  isLiveProject?: boolean;
  /** Optional screenshot image path; falls back to sleek generated UI preview card */
  image?: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "shadenza",
    title: "SHADENZA — Career & Internship Platform",
    category: "Career-Tech SaaS",
    shortTag: "Next.js Marketplace",
    description:
      "Verified student internship and early-career marketplace featuring dual Student & Organization portals, skill-first matching, and distraction-free SaaS UI built with Next.js App Router and Tailwind CSS.",
    liveUrl: "https://www.shadenza.com/",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    accentColor: "#2563EB",
    badgeText: "Live Client Project",
    isLiveProject: true,
  },
  {
    id: "ghardilado",
    title: "GharDilaDo — Smart Rental Marketplace",
    category: "PropTech Platform",
    shortTag: "React + Supabase",
    description:
      "Hyperlocal residential rental marketplace for Gandhinagar with multi-filter property search, free owner listings, Google OAuth, Cloudinary media optimization, and multi-language support.",
    liveUrl: "https://ghardilado.com/",
    techStack: ["React", "Vite", "Supabase", "Cloudinary", "shadcn/ui"],
    accentColor: "#0D9488",
    badgeText: "Live Client Project",
    isLiveProject: true,
  },
  {
    id: "finpulse-crm",
    title: "FinPulse — Agency CRM & Billing Suite",
    category: "Custom Software",
    shortTag: "CRM Blueprint",
    description:
      "Internal pipeline tracker, automated GST/USD invoicing, and client onboarding portal engineered for high-velocity service agencies.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    accentColor: "#6C00FF",
    badgeText: "Solution Blueprint",
  },
  {
    id: "cartzen-d2c",
    title: "CartZen — D2C Fashion & Apparel Store",
    category: "E-Commerce",
    shortTag: "D2C Storefront",
    description:
      "High-converting storefront with instant cart drawer, size-guide intelligence, UPI/Stripe checkout, and sub-second page transitions.",
    techStack: ["Next.js", "Shopify API", "Tailwind CSS", "Stripe"],
    accentColor: "#146EF5",
    badgeText: "Solution Blueprint",
  },
  {
    id: "medisync-care",
    title: "MediSync — Clinic Booking & Telehealth",
    category: "Mobile & Web App",
    shortTag: "HealthTech App",
    description:
      "Patient slot scheduling, WhatsApp appointment reminders, and digital prescription dashboard designed for multi-specialty clinics.",
    techStack: ["React Native", "Node.js", "Firebase", "REST API"],
    accentColor: "#10B981",
    badgeText: "Solution Blueprint",
  },
  {
    id: "fleettrack-ops",
    title: "FleetTrack — Logistics & Dispatch Portal",
    category: "Enterprise Portal",
    shortTag: "Ops Portal",
    description:
      "Live shipment status tracking, driver assignment workflows, and automated daily dispatch reports for regional logistics teams.",
    techStack: ["React", "TypeScript", "Supabase", "Maps API"],
    accentColor: "#F59E0B",
    badgeText: "Solution Blueprint",
  },
  {
    id: "eduspark-lms",
    title: "EduSpark — Cohort Learning & Test Engine",
    category: "EdTech Platform",
    shortTag: "LMS Architecture",
    description:
      "Interactive video lesson tracker, mock test analytics, and automated certificate generation built for coaching institutes.",
    techStack: ["Next.js", "Tailwind CSS", "Node.js", "AWS S3"],
    accentColor: "#7C3AED",
    badgeText: "Solution Blueprint",
  },
  {
    id: "dineflow-pos",
    title: "DineFlow — QR Menu & Kitchen Display",
    category: "Hospitality App",
    shortTag: "POS & Ordering",
    description:
      "Contactless table ordering with instant kitchen ticket routing and split-bill checkout for cafes and cloud kitchens.",
    techStack: ["React", "WebSockets", "Tailwind CSS", "Node.js"],
    accentColor: "#EC4899",
    badgeText: "Solution Blueprint",
  },
  {
    id: "brandlift-studio",
    title: "BrandLift — Real Estate Developer Showcase",
    category: "Business Website",
    shortTag: "PropTech Web",
    description:
      "Interactive floor-plan explorer, site-visit booking funnel, and SEO-first architecture built to maximize property leads.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    accentColor: "#0EA5E9",
    badgeText: "Solution Blueprint",
  },
];

export interface WorkAccordionItem {
  id: string;
  category: string;
  title: string;
  headline: string;
  description: string;
  stats: string;
  accentBg: string;
  previewTitle: string;
  previewMetrics: string[];
}

export const LATEST_WORK_ITEMS: WorkAccordionItem[] = [
  {
    id: "nextjs-web",
    category: "Web Platforms",
    title: "Next.js & React",
    headline: "SHADENZA & High-Speed SaaS Web Apps",
    description:
      "Conversion-focused web applications like SHADENZA engineered on Next.js App Router for instant page loads, clean SEO, and scalable portals.",
    stats: "Sub-1s LCP • SEO Ready",
    accentBg: "#7bf109",
    previewTitle: "SHADENZA Career Platform",
    previewMetrics: ["Next.js App Router", "Dual Portals", "Tailwind CSS"],
  },
  {
    id: "proptech",
    category: "Marketplaces",
    title: "PropTech & Portals",
    headline: "GharDilaDo Rental & Listing Ecosystem",
    description:
      "Full-stack two-sided marketplaces featuring advanced multi-filter search, Supabase real-time listings, Cloudinary media, and Google OAuth.",
    stats: "500+ Listings • Multi-Language",
    accentBg: "#7bf109",
    previewTitle: "GharDilaDo Marketplace",
    previewMetrics: ["Supabase DB", "Multi-Filter Search", "i18n Ready"],
  },
  {
    id: "ecommerce",
    category: "Online Stores",
    title: "E-Commerce",
    headline: "High-Converting D2C Storefronts",
    description:
      "Custom online stores with lightning-fast product discovery, Razorpay/Stripe/UPI checkout flows, and automated inventory sync.",
    stats: "3.2x Faster Checkout",
    accentBg: "#7bf109",
    previewTitle: "CartZen D2C Engine",
    previewMetrics: ["UPI & Cards", "Smart Cart", "Order Tracking"],
  },
  {
    id: "mobile-apps",
    category: "iOS & Android",
    title: "Mobile Apps",
    headline: "Cross-Platform Native Experiences",
    description:
      "Smooth consumer and on-demand mobile apps built for Android and iOS with push notifications, live tracking, and biometric auth.",
    stats: "60 FPS UI • Dual OS",
    accentBg: "#7bf109",
    previewTitle: "MediSync Mobile Suite",
    previewMetrics: ["React Native", "Push Alerts", "Offline Sync"],
  },
  {
    id: "custom-software",
    category: "Enterprise",
    title: "Custom Software",
    headline: "Tailored CRM, ERP & Internal Dashboards",
    description:
      "Replace messy spreadsheets with centralized lead pipelines, team permissions, automated WhatsApp alerts, and live revenue analytics.",
    stats: "100% Custom Workflows",
    accentBg: "#7bf109",
    previewTitle: "FinPulse CRM Core",
    previewMetrics: ["Role Access", "Auto Invoicing", "Live Analytics"],
  },
  {
    id: "ui-ux",
    category: "Product Design",
    title: "UI / UX Design",
    headline: "Conversion-First Design Systems",
    description:
      "Interactive Figma prototypes, user-journey mapping, and micro-interaction design systems that turn casual visitors into paying leads.",
    stats: "Design-to-Code Fidelity",
    accentBg: "#7bf109",
    previewTitle: "CoziNexa Design System",
    previewMetrics: ["Responsive Grid", "Micro-Motion", "WCAG Contrast"],
  },
  {
    id: "ai-seo",
    category: "Growth & AI",
    title: "AI & Technical SEO",
    headline: "Automated Workflows & Search Visibility",
    description:
      "Smart chatbot integrations, structured schema markup, Core Web Vitals optimization, and lead automation built into every launch.",
    stats: "24/7 Lead Capture",
    accentBg: "#7bf109",
    previewTitle: "Growth & AI Automation",
    previewMetrics: ["Schema SEO", "WhatsApp Bots", "95+ Lighthouse"],
  },
];
