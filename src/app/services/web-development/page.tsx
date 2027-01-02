import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Globe, ShoppingCart, Code2, Layout, Smartphone, Search, ArrowRight } from "lucide-react";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Website Development Services",
  description:
    "Custom Next.js, React, E-Commerce, and SEO-ready website development services by CoziNexa.",
  alternates: {
    canonical: "/services/web-development",
  },
};

const CAPABILITIES = [
  {
    title: "Business Websites",
    desc: "Fast, authoritative company websites built to establish credibility and convert visitors into inquiries.",
    icon: Globe,
  },
  {
    title: "E-Commerce Websites",
    desc: "High-converting online stores with cart flows, UPI/Stripe/Razorpay gateways, and inventory control.",
    icon: ShoppingCart,
  },
  {
    title: "Custom Web Applications",
    desc: "Two-sided marketplaces, SaaS dashboards, and portals like SHADENZA and GharDilaDo.",
    icon: Code2,
  },
  {
    title: "CMS & Landing Pages",
    desc: "Flexible marketing pages and content hubs your team can update effortlessly without code.",
    icon: Layout,
  },
  {
    title: "Responsive Mobile-First UI",
    desc: "Pixel-accurate layouts tested across desktop, tablet, and smartphone screens.",
    icon: Smartphone,
  },
  {
    title: "Technical SEO & Speed",
    desc: "Clean semantic HTML, metadata, schema, and Core Web Vitals tuning baked into every launch.",
    icon: Search,
  },
];

export default function WebDevelopmentServicePage() {
  return (
    <div className="bg-[#05050a] text-white">
      {/* Split Quote Hero */}
      <section className="relative overflow-hidden pt-[145px] pb-[95px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#7c3aed]/25 blur-3xl"
        />

        <div className="container-1290 relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7c3aed]/35 bg-[#7c3aed]/15 px-4 py-1.5 font-heading text-[12px] font-extrabold tracking-widest text-[#c4b5fd] uppercase">
              <Globe className="h-3.5 w-3.5" />
              Website Development Services
            </span>
            <h1 className="mt-5 font-heading text-[36px] leading-[1.15] font-bold text-white sm:text-[54px]">
              We Build{" "}
              <span className="text-[#a78bfa]">Stunning Websites</span> That Drive{" "}
              <span className="text-[#28f67a]">Real Business Results</span>
            </h1>
            <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-white/75">
              From rapid startup landing pages to full-stack web applications, CoziNexa delivers clean code, bold UI, and reliable 24/7 support.
            </p>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard
              variant="dark"
              spotlightColor="rgba(124, 58, 237, 0.28)"
              className="rounded-[22px] p-7 sm:p-9"
            >
              <h2 className="font-heading text-[24px] font-bold text-white">
                Get Your Quote
              </h2>
              <p className="mt-2 text-[14px] text-white/70">
                Packages starting from ₹25,000 ($300) with transparent milestones.
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] text-white/85">
                <li>✓ Custom UI/UX &amp; Next.js / React build</li>
                <li>✓ Mobile &amp; tablet responsive QA</li>
                <li>✓ WhatsApp, Analytics &amp; SEO setup</li>
              </ul>

              <div className="mt-7 flex flex-col gap-3">
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7c3aed] px-6 py-3.5 font-heading text-[15px] font-bold text-white transition hover:bg-[#6d28d9]"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-[13px] font-semibold text-white/70 hover:text-[#28f67a]"
                >
                  Or chat on WhatsApp ({SITE_CONFIG.phoneDisplay})
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 6-Card Capabilities Grid */}
      <section className="border-t border-white/10 py-24">
        <div className="container-1290">
          <h2 className="text-center font-heading text-[32px] font-bold text-white sm:text-[40px]">
            Everything Needed to Launch &amp; Scale Online
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <SpotlightCard
                  key={cap.title}
                  variant="dark"
                  indexLabel={`0${idx + 1}`}
                  spotlightColor="rgba(124, 58, 237, 0.24)"
                  className="p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7c3aed]/20 text-[#a78bfa] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-[19px] font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
                    {cap.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Metric Strip */}
      <section className="border-t border-white/10 py-20">
        <div className="container-1290 grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          <div>
            <div className="font-heading text-[48px] font-extrabold text-[#7c3aed] sm:text-[54px]">
              {SITE_CONFIG.metrics.projectsDelivered}
            </div>
            <p className="mt-1 text-[15px] text-white/75">Web &amp; App Launches</p>
          </div>
          <div>
            <div className="font-heading text-[48px] font-extrabold text-[#3b82f6] sm:text-[54px]">
              &lt;1.2s
            </div>
            <p className="mt-1 text-[15px] text-white/75">Target Page Load Speed</p>
          </div>
          <div>
            <div className="font-heading text-[48px] font-extrabold text-[#06b6d4] sm:text-[54px]">
              24/7
            </div>
            <p className="mt-1 text-[15px] text-white/75">Direct Jaipur Support</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-24 text-center">
        <div className="container-1290">
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] px-6 py-14">
            <h2 className="font-heading text-[32px] font-bold sm:text-[40px]">
              Ready to Build Your Website?
            </h2>
            <p className="mx-auto mt-3 max-w-[520px] text-[16px] text-white/70">
              Share your idea with CoziNexa today and get a tailored timeline and cost breakdown.
            </p>
            <div className="mt-7">
              <SwapButton
                href="/contact#quote-form"
                label="Request Quote"
                hoverLabel="Let's Build →"
                variant="white-green"
              />
            </div>
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
