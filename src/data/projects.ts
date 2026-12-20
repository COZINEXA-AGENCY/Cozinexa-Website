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
    id: "ghardilado",
    title: "GharDilaDo — Smart Rental Marketplace",
    category: "PropTech Platform",
    shortTag: "Gandhinagar Rental Hub",
    description:
      "Full-stack rental property discovery and consulting marketplace for Gandhinagar connecting Owners, Tenants, and Expert Consultants with multi-filter BHK/locality search, free owner listings, and locality hubs across Sargasan, Kudasan & GIFT City.",
    liveUrl: "https://ghardilado.com/",
    techStack: ["React", "Supabase", "Cloudinary", "Tailwind CSS"],
    accentColor: "#0D9488",
    badgeText: "Live Platform",
    isLiveProject: true,
    image: "/images/projects/ghardilado.png",
  },
  {
    id: "shadenza",
    title: "SHADENZA — Career & Internship Platform",
    category: "Career-Tech SaaS",
    shortTag: "Dual-Portal SaaS",
    description:
      "Career-tech marketplace connecting students with verified organizations for genuine internships, jobs, and freelance opportunities—featuring separate Student & Organization portals and skill-first matching.",
    liveUrl: "https://www.shadenza.com/",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    accentColor: "#2563EB",
    badgeText: "Live Platform",
    isLiveProject: true,
    image: "/images/projects/shadenza.png",
  },
  {
    id: "lib24",
    title: "Lib24 — Study Space Discovery & Owner SaaS",
    category: "EdTech & SaaS",
    shortTag: "Jaipur Library Ecosystem",
    description:
      "Two-sided study library ecosystem built for Jaipur students and library owners—featuring real-time seat availability, facility filters, one-tap WhatsApp seat booking, and an owner subscription & revenue dashboard.",
    liveUrl: "https://lib24.netlify.app/",
    techStack: ["React", "Tailwind CSS", "WhatsApp Flow", "Netlify"],
    accentColor: "#059669",
    badgeText: "Live Launch",
    isLiveProject: true,
    image: "/images/projects/lib24.png",
  },
  {
    id: "garbamitra",
    title: "GarbaMitra — Trust-First Garba Partner Platform",
    category: "Community Platform",
    shortTag: "Gujarat Social Discovery",
    description:
      "Peer-to-peer Navratri Garba & Dandiya partner discovery platform across Ahmedabad, Vadodara, Surat, Rajkot & Gandhinagar—engineered with verified profile flows, anti-scam safeguards, and city-based matching.",
    liveUrl: "https://www.garbamitra.in/",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Multi-City"],
    accentColor: "#9F1239",
    badgeText: "Live Platform",
    isLiveProject: true,
    image: "/images/projects/garbamitra.png",
  },
  {
    id: "custom-crm-blueprint",
    title: "CoziNexa CRM — Lead Pipeline & Billing Suite",
    category: "Custom Software",
    shortTag: "Service Blueprint",
    description:
      "Tailored internal lead pipeline, automated GST/USD invoicing, role-based team permissions, and WhatsApp follow-up triggers built for service agencies and growing B2B teams.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    accentColor: "#6C00FF",
    badgeText: "Service Blueprint",
  },
  {
    id: "d2c-ecommerce-blueprint",
    title: "D2C Storefront — High-Speed Commerce Engine",
    category: "E-Commerce",
    shortTag: "Service Blueprint",
    description:
      "Conversion-optimized online store architecture featuring instant slide-out cart, UPI/Razorpay/Stripe checkout, coupon workflows, and sub-second mobile page loads.",
    techStack: ["Next.js", "Shopify / Stripe", "Razorpay", "Tailwind CSS"],
    accentColor: "#146EF5",
    badgeText: "Service Blueprint",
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
    id: "proptech",
    category: "Marketplaces",
    title: "GharDilaDo",
    headline: "Gandhinagar Rental Discovery & Consulting Hub",
    description:
      "Two-sided PropTech platform connecting Owners, Tenants, and Consultants with multi-filter property search, free property posting, and locality-first SEO.",
    stats: "Live • ghardilado.com",
    accentBg: "#7bf109",
    previewTitle: "GharDilaDo PropTech",
    previewMetrics: ["React + Supabase", "Multi-Filter Search", "Free Owner Posting"],
  },
  {
    id: "nextjs-web",
    category: "Career-Tech SaaS",
    title: "SHADENZA",
    headline: "Verified Internships & Dual-Portal Career Platform",
    description:
      "Distraction-free Next.js SaaS platform connecting students with verified organizations through dedicated Student and Organization portals.",
    stats: "Live • shadenza.com",
    accentBg: "#7bf109",
    previewTitle: "SHADENZA Career Platform",
    previewMetrics: ["Next.js App Router", "Dual Portals", "Skill-First UX"],
  },
  {
    id: "edtech-saas",
    category: "EdTech & Booking",
    title: "Lib24",
    headline: "Jaipur Study Space Discovery & Owner Management",
    description:
      "Connecting students with nearby study libraries using live seat availability, facility filters, and WhatsApp booking alongside owner pricing & waitlist onboarding.",
    stats: "Live • lib24.netlify.app",
    accentBg: "#7bf109",
    previewTitle: "Lib24 Study Ecosystem",
    previewMetrics: ["Live Seat Status", "WhatsApp Booking", "Owner Dashboard"],
  },
  {
    id: "community",
    category: "Community App",
    title: "GarbaMitra",
    headline: "Gujarat's Trust-First Navratri Partner Platform",
    description:
      "Peer-to-peer festival discovery platform across 5 Gujarat cities built with anti-scam advisories, profile verification, and city-based matching.",
    stats: "Live • garbamitra.in",
    accentBg: "#7bf109",
    previewTitle: "GarbaMitra Platform",
    previewMetrics: ["5 Gujarat Cities", "Trust & Safety", "Multi-Language UI"],
  },
  {
    id: "ecommerce",
    category: "Online Stores",
    title: "E-Commerce",
    headline: "High-Converting D2C Storefronts",
    description:
      "Custom online stores with lightning-fast product discovery, Razorpay/Stripe/UPI checkout flows, and automated inventory sync.",
    stats: "UPI & Card Ready",
    accentBg: "#7bf109",
    previewTitle: "D2C Storefront Engine",
    previewMetrics: ["UPI & Cards", "Smart Cart", "Order Tracking"],
  },
  {
    id: "custom-software",
    category: "Enterprise",
    title: "Custom CRM & ERP",
    headline: "Tailored Dashboards & Business Portals",
    description:
      "Replace messy spreadsheets with centralized lead pipelines, team permissions, automated WhatsApp alerts, and live revenue analytics.",
    stats: "100% Custom Workflows",
    accentBg: "#7bf109",
    previewTitle: "CoziNexa CRM Core",
    previewMetrics: ["Role Access", "Auto Invoicing", "Live Analytics"],
  },
  {
    id: "ai-seo",
    category: "Growth & AI",
    title: "UI/UX & Technical SEO",
    headline: "Speed, Schema & Search Visibility",
    description:
      "Structured schema markup, OpenGraph previews, Core Web Vitals optimization, and automated WhatsApp lead routing built into every launch.",
    stats: "95+ Target Lighthouse",
    accentBg: "#7bf109",
    previewTitle: "Growth & SEO Stack",
    previewMetrics: ["Schema SEO", "WhatsApp Flows", "Clean TypeScript"],
  },
];
