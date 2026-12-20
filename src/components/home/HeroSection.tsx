"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, Sparkles, CheckCircle2, Smartphone, Globe } from "lucide-react";
import { WebGLShaderCanvas } from "@/components/ui/WebGLShaderCanvas";
import { StarBorderButton } from "@/components/ui/StarBorderButton";
import { CircularTextBadge } from "@/components/ui/CircularTextBadge";
import { SITE_CONFIG } from "@/data/site";

const SHOWCASE_SLIDES = [
  {
    id: "ghardilado",
    name: "GharDilaDo",
    tag: "Live PropTech Marketplace",
    url: "ghardilado.com",
    liveHref: "https://ghardilado.com/",
    screenshot: "/images/projects/ghardilado.png",
    headline: "Smart Rental Discovery & Consulting Hub",
    accent: "#0D9488",
    metrics: ["Multi-Filter Search", "Free Owner Posting", "Gandhinagar Hubs"],
  },
  {
    id: "shadenza",
    name: "SHADENZA",
    tag: "Live Career-Tech SaaS",
    url: "shadenza.com",
    liveHref: "https://www.shadenza.com/",
    screenshot: "/images/projects/shadenza.png",
    headline: "Verified Internships & Talent Portals",
    accent: "#2563EB",
    metrics: ["Next.js App Router", "Dual Portals", "Skill-First UX"],
  },
  {
    id: "lib24",
    name: "Lib24",
    tag: "Live Study Space SaaS",
    url: "lib24.netlify.app",
    liveHref: "https://lib24.netlify.app/",
    screenshot: "/images/projects/lib24.png",
    headline: "Jaipur Study Libraries & Owner Dashboard",
    accent: "#059669",
    metrics: ["Live Seat Status", "WhatsApp Booking", "Owner SaaS Plans"],
  },
  {
    id: "garbamitra",
    name: "GarbaMitra",
    tag: "Live Community Platform",
    url: "garbamitra.in",
    liveHref: "https://www.garbamitra.in/",
    screenshot: "/images/projects/garbamitra.png",
    headline: "Trust-First Navratri Partner Discovery",
    accent: "#9F1239",
    metrics: ["5 Gujarat Cities", "Anti-Scam Verified", "Multi-City Match"],
  },
];

const CLIENT_AVATARS = [
  { initials: "GD", bg: "#0d9488" },
  { initials: "SH", bg: "#2563eb" },
  { initials: "L24", bg: "#059669" },
  { initials: "GM", bg: "#9f1239" },
  { initials: "CN", bg: "#0a1345" },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const current = SHOWCASE_SLIDES[activeSlide];

  return (
    <section className="relative min-h-[960px] overflow-hidden bg-black pt-28 pb-36 text-white sm:pt-32 lg:min-h-[1120px] lg:pb-44">
      <WebGLShaderCanvas variant="plasma" />

      <div className="container-1290 relative z-10">
        {/* Centered Display Headline */}
        <div className="mx-auto max-w-[1120px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-bold tracking-[0.18em] text-[#28f67a] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.name} • {SITE_CONFIG.tagline}</span>
          </div>

          <h1 className="font-heading text-[38px] leading-[1.15] font-bold tracking-tight text-white sm:text-[56px] lg:text-[74px] xl:text-[84px]">
            We Engineer{" "}
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#28f67a] to-[#a78bfa] bg-clip-text text-transparent">
              High-Impact
            </span>{" "}
            Websites, Apps &amp; Software
          </h1>
        </div>

        {/* 2-Column Split Below */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12">
          {/* Left Column: Social Proof, Stack, StarBorder CTA, CircularText */}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-[20px] font-bold text-white sm:text-[22px]">
              {SITE_CONFIG.metrics.clientsLabel} &amp; Growing Brands
            </h2>

            {/* Overlapping Avatars */}
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-3">
                {CLIENT_AVATARS.map((av) => (
                  <div
                    key={av.initials}
                    style={{ backgroundColor: av.bg }}
                    className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-white font-heading text-[14px] font-extrabold text-white shadow-md sm:h-[60px] sm:w-[60px]"
                  >
                    {av.initials}
                  </div>
                ))}
              </div>
              <p className="max-w-[230px] text-[14px] leading-snug text-white/75">
                Delivering scalable digital products from Jaipur • Open 24 Hours
              </p>
            </div>

            {/* 4 Core Stack Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {[
                { label: "Next.js", bg: "#111827" },
                { label: "React", bg: "#0ea5e9" },
                { label: "Mobile Apps", bg: "#6c00ff" },
                { label: "Supabase", bg: "#10b981" },
              ].map((tech) => (
                <div
                  key={tech.label}
                  className="flex h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 backdrop-blur-sm"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: tech.bg === "#111827" ? "#28f67a" : tech.bg }}
                  />
                  <span className="font-heading text-[13px] font-bold text-white">
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA + Rotating Badge Row */}
            <div className="mt-9 flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="flex flex-col gap-3">
                <StarBorderButton href={SITE_CONFIG.whatsappUrl} target="_blank">
                  <span>Book a Call</span>
                  <ArrowUpRight className="h-5 w-5 text-[#28f67a]" />
                </StarBorderButton>
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-[#28f67a]"
                >
                  Or request a free project quote below
                </a>
              </div>

              <CircularTextBadge />
            </div>
          </div>

          {/* Right Column: Interactive Rounded App/Web Showcase Container */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-[600px] rounded-[24px] border border-white/15 bg-[rgba(246,246,245,0.12)] p-4 shadow-[0_30px_90px_rgba(20,110,245,0.25)] backdrop-blur-xl sm:p-6">
              {/* Switcher Tabs */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  {SHOWCASE_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-bold transition ${
                        idx === activeSlide
                          ? "bg-white text-[#111111]"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#28f67a]">
                  ● Live Architecture
                </span>
              </div>

              {/* Dual Desktop + Mobile Mockup Frame */}
              <div
                className="relative overflow-hidden rounded-[18px] border border-white/15 p-5 transition-all duration-500 sm:p-6"
                style={{
                  background: `radial-gradient(circle at 85% 15%, ${current.accent}aa, transparent 55%), #090d1a`,
                }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <a
                    href={current.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[12px] font-semibold text-white/80 hover:text-[#28f67a]"
                  >
                    <Globe className="h-4 w-4 text-[#28f67a]" />
                    <span>{current.url}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {current.tag}
                  </span>
                </div>

                {/* Live Screenshot Strip */}
                <a
                  href={current.liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block overflow-hidden rounded-xl border border-white/15 bg-black/40"
                >
                  <img
                    src={current.screenshot}
                    alt={`${current.name} live platform preview`}
                    className="h-36 w-full object-cover object-top transition-transform duration-500 hover:scale-105 sm:h-40"
                  />
                </a>

                <div className="mt-5 grid grid-cols-12 items-center gap-4">
                  <div className="col-span-8">
                    <h3 className="font-heading text-[20px] leading-snug font-extrabold text-white sm:text-[24px]">
                      {current.headline}
                    </h3>
                    <div className="mt-4 space-y-2">
                      {current.metrics.map((m) => (
                        <div key={m} className="flex items-center gap-2 text-[13px] text-white/85">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28f67a]" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mini Phone Mockup */}
                  <div className="col-span-4 rounded-[16px] border-2 border-white/25 bg-black/50 p-2.5 shadow-xl">
                    <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/30" />
                    <div
                      className="flex h-28 flex-col justify-between rounded-[10px] p-2.5 text-white"
                      style={{ backgroundColor: current.accent }}
                    >
                      <div className="flex items-center justify-between">
                        <Smartphone className="h-4 w-4 text-white" />
                        <span className="rounded bg-black/30 px-1.5 py-0.5 text-[9px] font-bold">
                          LIVE
                        </span>
                      </div>
                      <div>
                        <div className="font-heading text-[11px] font-extrabold leading-tight">
                          {current.name}
                        </div>
                        <div className="mt-1 inline-block rounded bg-white px-2 py-0.5 text-[9px] font-extrabold text-[#111111]">
                          Mobile UI ✓
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Metrics Bar */}
                <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                  <div>
                    <div className="font-heading text-[18px] font-extrabold text-white">
                      {SITE_CONFIG.metrics.projectsDelivered}
                    </div>
                    <div className="text-[11px] text-white/65">Launches</div>
                  </div>
                  <div>
                    <div className="font-heading text-[18px] font-extrabold text-[#28f67a]">
                      99%
                    </div>
                    <div className="text-[11px] text-white/65">Performance</div>
                  </div>
                  <div>
                    <div className="font-heading text-[18px] font-extrabold text-white">
                      24/7
                    </div>
                    <div className="text-[11px] text-white/65">Jaipur Team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
