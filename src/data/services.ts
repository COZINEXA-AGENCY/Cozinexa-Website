export interface PrebuiltSolution {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
  timeline: string;
}

export const PREBUILT_SOLUTIONS: PrebuiltSolution[] = [
  {
    id: "rental-portal",
    title: "Real Estate & Property Portal",
    subtitle: "Multi-filter search, owner listings & locality hubs like GharDilaDo.",
    tag: "PropTech",
    accent: "#0d9488",
    timeline: "2–4 Weeks",
  },
  {
    id: "career-portal",
    title: "Job, Internship & EdTech Platform",
    subtitle: "Dual student/company dashboards & verified listings like SHADENZA.",
    tag: "Career-Tech",
    accent: "#2563eb",
    timeline: "2–4 Weeks",
  },
  {
    id: "booking-ecosystem",
    title: "Space Booking & Owner SaaS",
    subtitle: "Live seat/slot availability & WhatsApp booking flows like Lib24.",
    tag: "Booking SaaS",
    accent: "#059669",
    timeline: "2–3 Weeks",
  },
  {
    id: "community-platform",
    title: "Community & Matching Platform",
    subtitle: "City-based discovery, verified profiles & safety flows like GarbaMitra.",
    tag: "Community",
    accent: "#9f1239",
    timeline: "2–4 Weeks",
  },
  {
    id: "agency-web",
    title: "High-Converting Business Website",
    subtitle: "Custom Next.js design, WhatsApp lead capture & technical SEO setup.",
    tag: "Web Launch",
    accent: "#146ef5",
    timeline: "7–14 Days",
  },
  {
    id: "ecommerce-store",
    title: "D2C E-Commerce Storefront",
    subtitle: "Cart, UPI/Razorpay/Stripe payments, coupon engine & order tracking.",
    tag: "Commerce",
    accent: "#6c00ff",
    timeline: "10–21 Days",
  },
];

export interface BentoSolution {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  colGroup: "left" | "center" | "right";
  heightClass: string;
  iconName: "globe" | "smartphone" | "layers" | "shoppingBag" | "sparkles";
}

export const BENTO_SOLUTIONS: BentoSolution[] = [
  {
    id: "bento-web",
    title: "Website Design & Development",
    subtitle: "Blazing-fast Next.js & React websites crafted to convert visitors into leads.",
    bg: "#c7aff2",
    colGroup: "left",
    heightClass: "min-h-[340px] lg:h-[371px]",
    iconName: "globe",
  },
  {
    id: "bento-ecommerce",
    title: "E-Commerce & Storefronts",
    subtitle: "Seamless D2C storefronts with UPI, Stripe, and smart inventory workflows.",
    bg: "#a9e8e2",
    colGroup: "left",
    heightClass: "min-h-[320px] lg:h-[341px]",
    iconName: "shoppingBag",
  },
  {
    id: "bento-custom",
    title: "Full-Stack SaaS & Marketplaces",
    subtitle: "End-to-end web platforms like GharDilaDo, SHADENZA, Lib24, and GarbaMitra engineered for real users.",
    bg: "#abf98c",
    colGroup: "center",
    heightClass: "min-h-[360px] lg:h-[736px]",
    iconName: "layers",
  },
  {
    id: "bento-mobile",
    title: "Android & iOS Mobile Apps",
    subtitle: "Intuitive cross-platform apps built with smooth 60fps performance.",
    bg: "#a4b0f5",
    colGroup: "right",
    heightClass: "min-h-[350px] lg:h-[386px]",
    iconName: "smartphone",
  },
  {
    id: "bento-ai-seo",
    title: "UI/UX, SEO & AI Automation",
    subtitle: "Modern brand interfaces, Core Web Vitals tuning, and 24/7 WhatsApp/chat workflows.",
    bg: "#e6f1f0",
    colGroup: "right",
    heightClass: "min-h-[310px] lg:h-[326px]",
    iconName: "sparkles",
  },
];

export const TECH_STACK_ROW_1 = [
  { name: "Next.js", color: "#111111", short: "NX" },
  { name: "React", color: "#0ea5e9", short: "Re" },
  { name: "TypeScript", color: "#2563eb", short: "TS" },
  { name: "Tailwind CSS", color: "#06b6d4", short: "TW" },
  { name: "Node.js", color: "#16a34a", short: "NJ" },
  { name: "Supabase", color: "#10b981", short: "SB" },
  { name: "PostgreSQL", color: "#336791", short: "PG" },
  { name: "Vercel", color: "#111111", short: "VC" },
];

export const TECH_STACK_ROW_2 = [
  { name: "React Native", color: "#0284c7", short: "RN" },
  { name: "Flutter", color: "#38bdf8", short: "FL" },
  { name: "Shopify", color: "#65a30d", short: "SH" },
  { name: "WordPress", color: "#1d4ed8", short: "WP" },
  { name: "Figma", color: "#7c3aed", short: "FG" },
  { name: "Cloudinary", color: "#1e40af", short: "CL" },
  { name: "Stripe", color: "#635bff", short: "ST" },
  { name: "OpenAI / AI", color: "#0f172a", short: "AI" },
];

export const SERVICE_PILLARS = [
  {
    id: "web",
    title: "Website Development",
    href: "/services/web-development",
    borderRgba: "rgba(124, 58, 237, 0.25)",
    iconBg: "rgba(124, 58, 237, 0.14)",
    accent: "#7c3aed",
    description:
      "High-converting business websites, SaaS landing pages, and custom web portals built with Next.js, React, and SEO best practices.",
    features: [
      "Custom Next.js & React Architecture",
      "Responsive Desktop, Tablet & Mobile UI",
      "Technical SEO & Core Web Vitals",
      "WhatsApp & CRM Lead Integration",
    ],
  },
  {
    id: "app",
    title: "App Development",
    href: "/app-development",
    borderRgba: "rgba(16, 185, 129, 0.25)",
    iconBg: "rgba(16, 185, 129, 0.14)",
    accent: "#10b981",
    description:
      "Native-grade Android & iOS mobile applications built for booking marketplaces, e-commerce, healthcare, and on-demand services.",
    features: [
      "React Native & Flutter Cross-Platform",
      "Real-Time Push Alerts & Live Sync",
      "Secure Auth & UPI / Stripe Payments",
      "Play Store & App Store Launch Support",
    ],
  },
  {
    id: "software",
    title: "Custom Software & CRM",
    href: "/custom-software-development",
    borderRgba: "rgba(59, 130, 246, 0.25)",
    iconBg: "rgba(59, 130, 246, 0.14)",
    accent: "#3b82f6",
    description:
      "Scalable SaaS products, two-sided marketplaces, and custom CRM/ERP dashboards tailored around your exact business operations.",
    features: [
      "Two-Sided Portals & Admin Dashboards",
      "Supabase / PostgreSQL Cloud Backends",
      "Role-Based Access & Automated Reporting",
      "24/7 Maintenance & Cloud Scaling",
    ],
  },
];
