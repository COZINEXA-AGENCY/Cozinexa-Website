export const SITE_CONFIG = {
  name: "CoziNexa",
  tagline: "Build • Innovate • Grow",
  description:
    "CoziNexa is a Jaipur-based digital engineering & web development agency crafting live marketplaces, SaaS platforms, mobile apps, and custom software systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cozinexa.vercel.app",
  phoneDisplay: "+91 96369 73572",
  phoneRaw: "9636973572",
  whatsappUrl:
    "https://wa.me/919636973572?text=Hi%20CoziNexa%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  email: "cozinexa@gmail.com",
  location: "Jaipur, Rajasthan, India",
  workingHours: "24/7 WhatsApp & Studio Support",
  instagramUrl: "https://www.instagram.com/cozinexa.ai?hvrq=MXJtZ20wbTM0bXM0Zw==",
  logoPath: "/images/cozinexa-logo.jpg",
  metrics: {
    clientsLabel: "Built for Live Platforms & Growing Brands",
    projectsDelivered: "4+ Live",
    deliverySprint: "7–14 Days",
    supportLabel: "24/7 Support",
  },
  navLinks: [
    { label: "Home", href: "/", rotation: "-7deg", hoverBg: "#3b82f6", hoverText: "#ffffff" },
    { label: "Website", href: "/website", rotation: "-5deg", hoverBg: "#10b981", hoverText: "#ffffff" },
    { label: "App Dev", href: "/app-development", rotation: "7deg", hoverBg: "#f59e0b", hoverText: "#111111" },
    { label: "Services", href: "/services", rotation: "-7deg", hoverBg: "#ef4444", hoverText: "#ffffff" },
    { label: "Projects", href: "/project-grid", rotation: "-6deg", hoverBg: "#8b5cf6", hoverText: "#ffffff" },
    { label: "Contact", href: "/contact", rotation: "7deg", hoverBg: "#06b6d4", hoverText: "#ffffff" },
  ],
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/project-grid" },
    { label: "Contact Us", href: "/contact" },
    { label: "Book a Call", href: "/contact#quote-form" },
  ],
  serviceLinks: [
    { label: "Website Development", href: "/services/web-development" },
    { label: "Website Landing", href: "/website" },
    { label: "App Development", href: "/app-development" },
    { label: "Custom Software", href: "/custom-software-development" },
    { label: "UI/UX & SEO", href: "/services" },
  ],
  packageLinks: [
    { label: "Business Websites", href: "/website" },
    { label: "E-Commerce Stores", href: "/services/web-development" },
    { label: "Custom Web Apps", href: "/custom-software-development" },
    { label: "Android & iOS Apps", href: "/app-development" },
    { label: "CRM & ERP Portals", href: "/custom-software-development" },
    { label: "PropTech Platforms", href: "/project-grid" },
    { label: "EdTech & Career Portals", href: "/project-grid" },
    { label: "Community & Matching Apps", href: "/project-grid" },
  ],
  serviceAreas: [
    "Jaipur",
    "Delhi NCR",
    "Mumbai",
    "Pune",
    "Bengaluru",
    "Ahmedabad",
    "Gandhinagar",
    "Hyderabad",
    "Remote Worldwide (USA, UAE, UK, Canada)",
  ],
};

export const BUDGET_OPTIONS_BY_SERVICE: Record<string, string[]> = {
  "Website Development": [
    "₹25,000 – ₹50,000 ($300 – $600)",
    "₹50,000 – ₹1,20,000 ($600 – $1,500)",
    "₹1,20,000+ ($1,500+ Enterprise)",
  ],
  "E-Commerce Website": [
    "₹35,000 – ₹75,000 ($450 – $900)",
    "₹75,000 – ₹1,80,000 ($900 – $2,200)",
    "₹1,80,000+ ($2,200+ Multi-Vendor)",
  ],
  "Mobile App Development (Android / iOS)": [
    "₹60,000 – ₹1,50,000 ($750 – $1,800)",
    "₹1,50,000 – ₹3,50,000 ($1,800 – $4,200)",
    "₹3,50,000+ ($4,200+ Full Scale)",
  ],
  "Custom Software / SaaS / CRM": [
    "₹80,000 – ₹2,00,000 ($1,000 – $2,500)",
    "₹2,00,000 – ₹5,00,000 ($2,500 – $6,000)",
    "₹5,00,000+ ($6,000+ Custom System)",
  ],
  "UI/UX Design & Prototyping": [
    "₹15,000 – ₹35,000 ($200 – $450)",
    "₹35,000 – ₹75,000 ($450 – $900)",
    "₹75,000+ ($900+ Design System)",
  ],
  "SEO & Performance Optimization": [
    "₹15,000 – ₹30,000 / mo ($200 – $400)",
    "₹30,000 – ₹60,000 / mo ($400 – $750)",
    "₹60,000+ / mo ($750+ Growth Plan)",
  ],
};
