import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Globe, Smartphone, Layers, ArrowRight } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/services";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore CoziNexa's Website Development, Mobile App Development, and Custom Software & CRM engineering services.",
  alternates: {
    canonical: "/services",
  },
};

const PILLAR_ICONS: Record<string, typeof Globe> = {
  web: Globe,
  app: Smartphone,
  software: Layers,
};

export default function ServicesPage() {
  return (
    <div className="bg-[#05050a] text-white">
      {/* Dark SaaS Centered Hero */}
      <section className="relative overflow-hidden pt-[150px] pb-[85px] text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.55) 0%, rgba(20,110,245,0.25) 55%, transparent 75%)",
          }}
        />

        <div className="container-1290 relative z-10">
          <span className="inline-flex items-center rounded-full border border-[#7c3aed]/40 bg-[#7c3aed]/15 px-4 py-1.5 font-heading text-[12px] font-extrabold tracking-[0.2em] text-[#c4b5fd] uppercase">
            Our Services
          </span>
          <h1 className="mx-auto mt-5 max-w-[820px] font-heading text-[38px] leading-[1.15] font-bold text-white sm:text-[52px]">
            Digital Engineering Built for Speed, Scale &amp; Revenue
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-relaxed text-white/70">
            From high-converting Next.js websites to full-stack marketplaces and mobile apps, CoziNexa turns ambitious ideas into reliable products.
          </p>
        </div>
      </section>

      {/* 3 Glassmorphic Spotlight Service Pillars */}
      <section className="pb-24">
        <div className="container-1290">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Globe;
              return (
                <SpotlightCard
                  key={pillar.id}
                  variant="dark"
                  indexLabel={`0${idx + 1}`}
                  spotlightColor={pillar.borderRgba}
                  className="p-8"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div
                        style={{ backgroundColor: pillar.iconBg, color: pillar.accent }}
                        className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                      <h2 className="mt-6 font-heading text-[24px] font-semibold text-white">
                        {pillar.title}
                      </h2>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                        {pillar.description}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                        {pillar.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-[14px] text-white/85"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0"
                              style={{ color: pillar.accent }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={pillar.href}
                      style={{ color: pillar.accent }}
                      className="mt-8 inline-flex items-center gap-2 font-heading text-[15px] font-bold transition group-hover:gap-3"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation CTA Box */}
      <section className="pb-28">
        <div className="container-1290">
          <div
            className="mx-auto max-w-[760px] rounded-[24px] border border-[#7c3aed]/25 px-6 py-14 text-center sm:px-12 sm:py-16"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.16), rgba(59,130,246,0.1))",
            }}
          >
            <h2 className="font-heading text-[30px] leading-tight font-bold text-white sm:text-[40px]">
              Not Sure Which Stack Fits Your Goals?
            </h2>
            <p className="mx-auto mt-4 max-w-[540px] text-[16px] text-white/75">
              Talk directly with our Jaipur engineering team—open 24 hours to help map your scope, timeline, and budget.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <SwapButton
                href="/contact#quote-form"
                label="Get Free Consultation"
                hoverLabel="Start Now →"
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
