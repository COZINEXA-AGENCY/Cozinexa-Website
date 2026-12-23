import React from "react";
import { CheckCircle2, Clock, MapPin, Sparkles, ShieldCheck, Users, Rocket } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata = {
  title: "About CoziNexa",
  description:
    "Meet CoziNexa — Jaipur's 24-hour digital engineering agency helping startups and businesses Build, Innovate, and Grow.",
};

const VALUES = [
  {
    title: "Build With Precision",
    desc: "Clean, maintainable Next.js, React, and mobile codebases designed for speed and long-term scale.",
  },
  {
    title: "Innovate Practical Workflows",
    desc: "Smart search, role-based portals, WhatsApp automation, and SEO foundations built directly into every release.",
  },
  {
    title: "Grow Together 24/7",
    desc: "Direct access to our Jaipur team whenever you need support, feature upgrades, or rapid iteration.",
  },
];

const WORKPLACE_PILLARS = [
  {
    title: "24/7 Active Jaipur Pod",
    desc: "Always-on engineering & client support from our Jaipur studio across Indian and global time zones.",
    icon: Clock,
  },
  {
    title: "Direct Founder Access",
    desc: "Work directly with the builders shipping your product—zero middle-management telephone game.",
    icon: Users,
  },
  {
    title: "Weekly Sprint Demos",
    desc: "See live staging progress every week on real URLs so there are never launch-day surprises.",
    icon: Rocket,
  },
  {
    title: "Zero Outsourcing",
    desc: "100% in-house architecture, security-first API design, and clean TypeScript handoff.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#111111]">
      {/* Dark Banner */}
      <section className="relative overflow-hidden bg-[#111111] pt-36 pb-24 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-[420px] w-[420px] rounded-full bg-[#146ef5]/25 blur-3xl"
        />
        <div className="container-1290 relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-heading text-[12px] font-bold tracking-[0.18em] text-[#28f67a] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {SITE_CONFIG.tagline}
          </span>
          <h1 className="mt-5 max-w-[820px] font-heading text-[40px] leading-[1.12] font-extrabold sm:text-[64px]">
            We Are CoziNexa — Your Digital Product Partner
          </h1>
          <p className="mt-5 max-w-[650px] text-[17px] leading-relaxed text-white/75">
            Based in Jaipur, Rajasthan and open 24 hours, CoziNexa partners with founders and growing brands to engineer websites, mobile apps, and custom marketplaces that deliver measurable growth.
          </p>
        </div>
      </section>

      {/* Studio Story + Photo */}
      <section className="py-20 sm:py-24">
        <div className="container-1290 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="group overflow-hidden rounded-2xl border border-[#031be1]/12 bg-white shadow-xl">
              <div className="overflow-hidden bg-[#eef2f8]">
                <img
                  src="/images/founders.jpg"
                  alt="Arvind Singh Hada and Chandrabhan Singh Solanki — Co-Founders of CoziNexa"
                  className="block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#111111] px-5 py-3.5 text-white">
                <span className="font-heading text-[13px] font-bold">
                  Co-Founders • CoziNexa
                </span>
                <span className="rounded-full bg-[#28f67a] px-3 py-0.5 text-[11px] font-extrabold text-[#111111]">
                  {SITE_CONFIG.workingHours}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-heading text-[32px] leading-tight font-bold sm:text-[42px]">
              From Concept to Live Launch — Without Agency Delays
            </h2>
            <p className="mt-5 text-[16px] leading-[1.85] text-[#696969]">
              Co-founded by <strong className="font-semibold text-[#111111]">Arvind Singh Hada</strong> (Co-Founder — Agency Leadership &amp; Vision) and <strong className="font-semibold text-[#111111]">Chandrabhan Singh Solanki</strong> (Co-Founder — Technology &amp; Digital Solutions), CoziNexa builds high-impact platforms like GharDilaDo, SHADENZA, Lib24, and GarbaMitra with speed, clarity, and real business outcomes.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SpotlightCard variant="light" className="rounded-xl bg-[#f7f8fe] p-4" spotlightColor="rgba(20, 110, 245, 0.14)">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#146ef5]" />
                  <div>
                    <div className="font-heading text-[14px] font-bold">Location</div>
                    <div className="text-[13px] text-[#696969]">{SITE_CONFIG.location}</div>
                  </div>
                </div>
              </SpotlightCard>
              <SpotlightCard variant="light" className="rounded-xl bg-[#f7f8fe] p-4" spotlightColor="rgba(16, 185, 129, 0.16)">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#10b981]" />
                  <div>
                    <div className="font-heading text-[14px] font-bold">Availability</div>
                    <div className="text-[13px] text-[#696969]">{SITE_CONFIG.workingHours}</div>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="mt-8">
              <SwapButton
                href="/contact#quote-form"
                label="Work With Us"
                hoverLabel="Get in Touch →"
                variant="blue-green"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CoziNexa Workplace & Engineering Pod Culture */}
      <section className="border-t border-slate-100 bg-[#05050a] py-20 text-white">
        <div className="container-1290">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-[#28f67a]/35 bg-[#28f67a]/10 px-4 py-1 font-heading text-[12px] font-bold tracking-widest text-[#28f67a] uppercase">
              Studio &amp; Workplace Culture
            </span>
            <h2 className="mt-4 font-heading text-[32px] font-bold sm:text-[42px]">
              How Our Jaipur Engineering Studio Works
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKPLACE_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  variant="dark"
                  indexLabel={`0${idx + 1}`}
                  spotlightColor="rgba(40, 246, 122, 0.18)"
                  className="p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#146ef5]/20 text-[#60a5fa] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-[20px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
                    {item.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#f7f8fe] py-20">
        <div className="container-1290">
          <h2 className="text-center font-heading text-[32px] font-bold sm:text-[40px]">
            Our Core Philosophy
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((v, idx) => (
              <SpotlightCard
                key={v.title}
                variant="light"
                indexLabel={`0${idx + 1}`}
                spotlightColor="rgba(20, 110, 245, 0.14)"
                className="p-8"
              >
                <CheckCircle2 className="h-8 w-8 text-[#146ef5]" />
                <h3 className="mt-4 font-heading text-[22px] font-bold">{v.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#696969]">{v.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
