"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  ShoppingBag,
  Smartphone,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { BENTO_SOLUTIONS, PREBUILT_SOLUTIONS } from "@/data/services";

const PARTNER_NAMES = [
  "GharDilaDo",
  "SHADENZA",
  "Lib24",
  "GarbaMitra",
  "PropTech Platforms",
  "Career-Tech SaaS",
  "Booking Ecosystems",
  "Community Portals",
];

const ICON_MAP = {
  globe: Globe,
  shoppingBag: ShoppingBag,
  layers: Layers,
  smartphone: Smartphone,
  sparkles: Sparkles,
};

export function SolutionsShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollCards = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -310 : 310,
      behavior: "smooth",
    });
  };

  const leftBento = BENTO_SOLUTIONS.filter((b) => b.colGroup === "left");
  const centerBento = BENTO_SOLUTIONS.filter((b) => b.colGroup === "center");
  const rightBento = BENTO_SOLUTIONS.filter((b) => b.colGroup === "right");

  return (
    <section className="radius-shape-top bg-white pt-14 pb-20 sm:pt-16">
      {/* 2A: Trusted Logo Carousel */}
      <div className="container-1290 pb-14">
        <h3 className="text-center font-heading text-[24px] font-bold text-[#111111] sm:text-[30px]">
          Live Platforms &amp; Digital Ecosystems Built by CoziNexa
        </h3>

        <div
          className="mt-8 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <div className="animate-marquee-left flex w-max items-center gap-10 sm:gap-16">
            {[...PARTNER_NAMES, ...PARTNER_NAMES, ...PARTNER_NAMES].map((brand, i) => (
              <div
                key={`${brand}-${i}`}
                className="flex items-center gap-2.5 opacity-75 transition hover:opacity-100"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#146ef5]" />
                <span className="font-heading text-[20px] font-extrabold tracking-tight text-[#111111]">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2B: Prebuilt Launch Carousel (#f7faff) */}
      <div className="bg-[#f7faff] py-[56px] sm:py-[76px]">
        <div className="container-1290">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="inline-flex h-[38px] items-center rounded-full bg-[#1d70e8]/10 px-4 font-sans text-[13px] font-extrabold tracking-wide text-[#1d70e8] uppercase">
              Launch Ready Solutions
            </span>
            <h2 className="mt-4 font-heading text-[31px] leading-[1.12] font-bold text-[#101522] sm:text-[42px] lg:text-[51px]">
              Custom App &amp; Software Solutions
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#657288] sm:text-[17px]">
              Ready-to-customize architectures and bespoke engineering tailored to accelerate your go-live timeline.
            </p>
          </div>

          {/* Carousel Controls + Cards */}
          <div className="relative mt-10">
            <div className="mb-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => scrollCards("left")}
                aria-label="Scroll solutions left"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#1d70e8]/15 bg-white text-[#1d70e8] shadow-sm transition hover:bg-[#1d70e8] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCards("right")}
                aria-label="Scroll solutions right"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#1d70e8]/15 bg-white text-[#1d70e8] shadow-sm transition hover:bg-[#1d70e8] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
              {PREBUILT_SOLUTIONS.map((item) => (
                <Link
                  key={item.id}
                  href="/contact#quote-form"
                  className="group grid w-[268px] shrink-0 snap-start grid-rows-[176px_1fr] gap-3.5 rounded-[14px] border border-[#1d70e8]/12 bg-white p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#146ef5]/35 hover:shadow-[0_20px_42px_rgba(20,110,245,0.12)] sm:w-[286px]"
                >
                  {/* Rich Mini-UI Visual Header (Zero Skeleton Bars) */}
                  <div
                    className="relative flex flex-col justify-between overflow-hidden rounded-[10px] p-4 text-white"
                    style={{
                      background: `linear-gradient(135deg, ${item.accent} 0%, #0a1345 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                        {item.tag}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-85 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <PrebuiltMiniVisual id={item.id} />

                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-[#28f67a]">Est. Launch: {item.timeline}</span>
                      <span className="text-white/75">Custom Ready</span>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col justify-between px-1 pb-1">
                    <div>
                      <h3 className="font-heading text-[17px] leading-snug font-bold text-[#101522] group-hover:text-[#146ef5]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#657288]">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-heading text-[12px] font-bold text-[#146ef5]">
                      Get Estimate <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2C: Expert Solutions Asymmetric Bento Grid */}
      <div className="container-1290 pt-20 pb-6">
        <h2 className="text-center font-heading text-[33px] leading-[1.2] font-bold text-[#111111] sm:text-[40px] lg:text-[44px]">
          Expert Solutions We Offer
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Left Column (2 stacked) */}
          <div className="flex flex-col gap-6">
            {leftBento.map((card) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <div
                  key={card.id}
                  style={{ backgroundColor: card.bg }}
                  className={`${card.heightClass} group relative flex flex-col items-center justify-between overflow-hidden rounded-[14px] border border-[#031be1]/10 px-8 pt-8 pb-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(17,24,39,0.1)]`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/75 text-[#111111] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>
                    <BentoMiniWidget type={card.iconName} />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading text-[24px] leading-snug font-bold text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#111111]/75">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Column (1 tall card) */}
          <div className="flex flex-col md:col-span-2 lg:col-span-1">
            {centerBento.map((card) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <div
                  key={card.id}
                  style={{ backgroundColor: card.bg }}
                  className={`${card.heightClass} group relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[14px] border border-[#031be1]/10 px-8 pt-10 pb-10 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(17,24,39,0.1)]`}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/75 text-[#111111] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-10 w-10" />
                  </div>

                  {/* Center visual mini-widget */}
                  <div className="my-6 w-full max-w-[275px] rounded-2xl border border-black/10 bg-white/85 p-4 text-left shadow-sm backdrop-blur-sm">
                    <div className="flex items-center justify-between text-[12px] font-bold text-[#111111]">
                      <span>Live Platform Stack</span>
                      <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] text-[#28f67a]">
                        99.9% Uptime
                      </span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="h-2.5 w-full rounded-full bg-black/10">
                        <div className="h-2.5 w-4/5 rounded-full bg-[#146ef5]" />
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-black/10">
                        <div className="h-2.5 w-3/5 rounded-full bg-[#0d9488]" />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#4b5563]">
                      <span>Next.js • Supabase</span>
                      <span className="text-[#146ef5]">Auto-Scaled</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-[26px] leading-snug font-bold text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#111111]/80">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (2 stacked) */}
          <div className="flex flex-col gap-6 md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex">
            {rightBento.map((card) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <div
                  key={card.id}
                  style={{ backgroundColor: card.bg }}
                  className={`${card.heightClass} group relative flex flex-col items-center justify-between overflow-hidden rounded-[14px] border border-[#031be1]/10 px-8 pt-8 pb-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(17,24,39,0.1)]`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/75 text-[#111111] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>
                    <BentoMiniWidget type={card.iconName} />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading text-[24px] leading-snug font-bold text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#111111]/75">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoMiniWidget({ type }: { type: "globe" | "smartphone" | "layers" | "shoppingBag" | "sparkles" }) {
  if (type === "globe") {
    return (
      <div className="rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-left shadow-xs">
        <div className="text-[10px] font-bold text-[#657288] uppercase">Core Vitals</div>
        <div className="font-heading text-[15px] font-extrabold text-[#111111]">
          99 <span className="text-[11px] text-emerald-600">/ 100</span>
        </div>
      </div>
    );
  }
  if (type === "shoppingBag") {
    return (
      <div className="rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-left shadow-xs">
        <div className="text-[10px] font-bold text-[#657288] uppercase">Instant Flow</div>
        <div className="font-heading text-[13px] font-extrabold text-emerald-700">
          UPI Paid ✓
        </div>
      </div>
    );
  }
  if (type === "smartphone") {
    return (
      <div className="rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-left shadow-xs">
        <div className="text-[10px] font-bold text-[#657288] uppercase">Push Alert</div>
        <div className="font-heading text-[13px] font-extrabold text-[#146ef5]">
          60 FPS Native
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-left shadow-xs">
      <div className="text-[10px] font-bold text-[#657288] uppercase">Automation</div>
      <div className="font-heading text-[13px] font-extrabold text-[#6c00ff]">
        24/7 Active
      </div>
    </div>
  );
}

function PrebuiltMiniVisual({ id }: { id: string }) {
  const presets: Record<string, { top: string; badge: string; sub: string }> = {
    "agency-web": { top: "Next.js + SEO Ready", badge: "99 Speed", sub: "WhatsApp Lead Sync" },
    "rental-portal": { top: "3 BHK • Gandhinagar", badge: "Verified", sub: "Multi-Filter Search" },
    "career-portal": { top: "Student & Org Portals", badge: "Live Roles", sub: "Skill-First Match" },
    "ecommerce-store": { top: "Smart Cart & Checkout", badge: "UPI Paid ✓", sub: "Instant Receipts" },
    "crm-suite": { top: "Pipeline • 24 Active", badge: "+89% ROI", sub: "Auto Invoicing" },
    "booking-app": { top: "Today • 10:30 AM Slot", badge: "Confirmed", sub: "Android & iOS" },
  };
  const data = presets[id] ?? { top: "Custom Build", badge: "Live Ready", sub: "Tailored UI" };

  return (
    <div className="rounded-lg border border-white/20 bg-white/12 px-3 py-2.5 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-heading text-[12px] font-bold text-white">
          {data.top}
        </span>
        <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#0a1345]">
          {data.badge}
        </span>
      </div>
      <div className="mt-1.5 text-[11px] font-medium text-white/80">{data.sub}</div>
    </div>
  );
}
