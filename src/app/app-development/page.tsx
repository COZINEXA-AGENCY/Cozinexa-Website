import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, Bell, ShieldCheck, CreditCard, CheckCircle2 } from "lucide-react";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PREBUILT_SOLUTIONS } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "App Development",
  description:
    "Android and iOS mobile app development solutions by CoziNexa — built for speed and scale.",
  alternates: {
    canonical: "/app-development",
  },
};

const APP_FEATURES = [
  {
    title: "Cross-Platform Android & iOS",
    desc: "Single React Native or Flutter codebase delivering smooth 60fps mobile performance.",
    icon: Smartphone,
  },
  {
    title: "Real-Time Alerts & Sync",
    desc: "Instant push notifications, live order/booking status, and cloud database updates.",
    icon: Bell,
  },
  {
    title: "Payments & Wallet Flows",
    desc: "Integrated UPI, Razorpay, Stripe, and automated invoice receipts.",
    icon: CreditCard,
  },
  {
    title: "App Store Deployment",
    desc: "Full Play Store and Apple App Store build signing, testing, and submission support.",
    icon: ShieldCheck,
  },
];

export default function AppDevelopmentPage() {
  return (
    <div className="bg-white text-[#111827]">
      {/* Light Product-Showcase Hero */}
      <section className="bg-gradient-to-b from-[#f7faff] to-white pt-32 pb-20">
        <div className="container-1290 text-center">
          <span className="inline-flex items-center rounded-full bg-[#146ef5]/10 px-4 py-1.5 font-heading text-[13px] font-extrabold text-[#146ef5] uppercase">
            Mobile App Engineering
          </span>
          <h1 className="mx-auto mt-5 max-w-[880px] font-heading text-[36px] leading-[1.12] font-extrabold text-[#111827] sm:text-[54px]">
            Launch High-Performance Android &amp; iOS Apps Without Friction
          </h1>
          <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-relaxed text-[#657288]">
            Whether you need an on-demand service app, rental marketplace companion, or custom business app, CoziNexa delivers end-to-end mobile experiences.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <SwapButton
              href="/contact#quote-form"
              label="Estimate Your App"
              hoverLabel="Get Quote →"
              variant="blue-green"
            />
            <SwapButton
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              label="WhatsApp Us"
              hoverLabel="Chat Now →"
              variant="black-blue"
            />
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="py-16">
        <div className="container-1290 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APP_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <SpotlightCard
                key={feat.title}
                variant="light"
                indexLabel={`0${idx + 1}`}
                spotlightColor="rgba(20, 110, 245, 0.14)"
                className="bg-[#f7faff] p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#146ef5] text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-heading text-[19px] font-bold text-[#111827]">
                  {feat.title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#657288]">
                  {feat.desc}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Vertical Packages Grid */}
      <section className="bg-[#fafafa] py-20">
        <div className="container-1290">
          <h2 className="text-center font-heading text-[32px] font-bold text-[#111827] sm:text-[40px]">
            Popular App &amp; Platform Verticals
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PREBUILT_SOLUTIONS.map((sol, idx) => (
              <SpotlightCard
                key={sol.id}
                variant="light"
                indexLabel={`0${idx + 1}`}
                spotlightColor="rgba(20, 110, 245, 0.12)"
                className="p-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span
                      className="inline-block rounded-full px-3 py-1 text-[11px] font-bold text-white"
                      style={{ backgroundColor: sol.accent }}
                    >
                      {sol.tag}
                    </span>
                    <h3 className="mt-4 font-heading text-[20px] font-bold text-[#111827]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#657288]">{sol.subtitle}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-[13px] font-semibold">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      {sol.timeline}
                    </span>
                    <Link href="/contact#quote-form" className="text-[#146ef5] hover:underline">
                      Request Pricing →
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
