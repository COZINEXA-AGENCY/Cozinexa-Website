export interface TestimonialCardItem {
  id: string;
  type: "written" | "video";
  name: string;
  role: string;
  company: string;
  quote: string;
  signature?: string;
  avatarInitials: string;
  accentColor: string;
  reelLabel?: string;
  projectHighlight?: string;
}

export const TESTIMONIALS: TestimonialCardItem[] = [
  {
    id: "t-shadenza",
    type: "written",
    name: "Product Team",
    role: "Platform Showcase",
    company: "SHADENZA • Live",
    quote:
      "CoziNexa helped shape a clean, fast, trust-focused Next.js experience with separate student and organization portals that feels effortless on every device.",
    signature: "Shadenza Team",
    avatarInitials: "SH",
    accentColor: "#2563EB",
  },
  {
    id: "t-reel-1",
    type: "video",
    name: "Aarav Mehta",
    role: "PropTech Partner",
    company: "Rental Marketplace",
    quote:
      "From property filters to instant WhatsApp enquiry routing, the speed and clarity transformed how local tenants find homes.",
    avatarInitials: "AM",
    accentColor: "#0D9488",
    reelLabel: "Product Walkthrough",
    projectHighlight: "Multi-filter PropTech architecture with Supabase & Cloudinary",
  },
  {
    id: "t-ghardilado",
    type: "written",
    name: "Operations Lead",
    role: "Marketplace Launch",
    company: "GharDilaDo • Live",
    quote:
      "Our multi-filter rental search, instant property posting, and mobile speed went live smoothly with zero friction for Gandhinagar home seekers.",
    signature: "GharDilaDo",
    avatarInitials: "GD",
    accentColor: "#0D9488",
  },
  {
    id: "t-reel-2",
    type: "video",
    name: "Riya Sharma",
    role: "D2C Brand Lead",
    company: "Jaipur Retail",
    quote:
      "Our storefront bounce rate dropped significantly after moving to a custom Next.js build with instant UPI checkout.",
    avatarInitials: "RS",
    accentColor: "#6C00FF",
    reelLabel: "Client Spotlight",
    projectHighlight: "High-speed D2C storefront with UPI & mobile-first UX",
  },
  {
    id: "t-written-3",
    type: "written",
    name: "Vikram Joshi",
    role: "Managing Director",
    company: "Apex Logistics",
    quote:
      "Having 24/7 responsive communication from the CoziNexa team in Jaipur meant our custom dispatch dashboard stayed on schedule from day one.",
    signature: "Vikram J.",
    avatarInitials: "VJ",
    accentColor: "#146EF5",
  },
];
