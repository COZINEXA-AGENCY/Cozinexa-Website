export interface PlatformSpotlightItem {
  id: string;
  platformName: string;
  category: string;
  region: string;
  summary: string;
  deliverables: string[];
  liveUrl: string;
  screenshot: string;
  accentColor: string;
}

export const PLATFORM_SPOTLIGHTS: PlatformSpotlightItem[] = [
  {
    id: "spot-ghardilado",
    platformName: "GharDilaDo",
    category: "PropTech Rental Marketplace",
    region: "Gandhinagar, Gujarat",
    summary:
      "Built a multi-role rental discovery platform connecting Owners, Tenants, and Expert Consultants with free property posting, BHK/locality filters, and transparent consulting workflows.",
    deliverables: ["Multi-Filter Property Search", "Owner Listing Portal", "Locality SEO Architecture"],
    liveUrl: "https://ghardilado.com/",
    screenshot: "/images/projects/ghardilado.png",
    accentColor: "#0D9488",
  },
  {
    id: "spot-shadenza",
    platformName: "SHADENZA",
    category: "Career-Tech SaaS Platform",
    region: "Remote & Global",
    summary:
      "Engineered a clean Next.js career platform featuring separate Student and Organization portals, verified internship workflows, and skill-first matching.",
    deliverables: ["Dual Student & Org Portals", "Next.js App Router", "Verified Role Flow"],
    liveUrl: "https://www.shadenza.com/",
    screenshot: "/images/projects/shadenza.png",
    accentColor: "#2563EB",
  },
  {
    id: "spot-lib24",
    platformName: "Lib24",
    category: "EdTech & Space Booking SaaS",
    region: "Jaipur, Rajasthan",
    summary:
      "Designed a two-sided study library ecosystem with live seat availability, facility filters, one-tap WhatsApp seat booking, and library owner waitlist & pricing plans.",
    deliverables: ["Student Discovery UI", "WhatsApp Booking Flow", "Owner Waitlist & Pricing"],
    liveUrl: "https://lib24.netlify.app/",
    screenshot: "/images/projects/lib24.png",
    accentColor: "#059669",
  },
  {
    id: "spot-garbamitra",
    platformName: "GarbaMitra",
    category: "Trust-First Community Platform",
    region: "Ahmedabad, Vadodara, Surat & Rajkot",
    summary:
      "Crafted a peer-to-peer Navratri partner discovery platform across 5 Gujarat cities featuring anti-scam safeguards, verified profile flows, and city-based matching.",
    deliverables: ["5-City Discovery Filter", "Trust & Safety Safeguards", "Multi-Language Ready"],
    liveUrl: "https://www.garbamitra.in/",
    screenshot: "/images/projects/garbamitra.png",
    accentColor: "#9F1239",
  },
];
