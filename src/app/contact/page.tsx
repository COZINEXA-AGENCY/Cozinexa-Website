import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Clock, ShieldCheck, Zap, Headphones } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact CoziNexa in Jaipur (Open 24 Hours) via Phone, WhatsApp (+91 96369 73572), or Email (cozinexa@gmail.com) for your next project.",
};

const CONTACT_ADVANTAGES = [
  {
    title: "24-Hour Availability",
    desc: "Reach our Jaipur engineering team any time of day via WhatsApp, call, or quote form.",
    icon: Clock,
  },
  {
    title: "Transparent INR & USD Pricing",
    desc: "Clear scope, realistic delivery milestones, and zero hidden charges.",
    icon: ShieldCheck,
  },
  {
    title: "Rapid Kickoff",
    desc: "Go from initial discovery call to architecture & first design sprint within days.",
    icon: Zap,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-white text-[#111111]">
      {/* Dark Page Banner (#111111) with Warm Gold Radial Glow */}
      <section className="relative overflow-hidden bg-[#111111] pt-36 pb-20 text-white sm:pt-44 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/3 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
          style={{
            background: "radial-gradient(circle, #ffd043 0%, transparent 70%)",
          }}
        />

        <div className="container-1290 relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-[52px] leading-[1.08] font-bold sm:text-[84px] lg:text-[100px]">
              Contact
            </h1>
            <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-2.5 text-[16px] font-semibold">
              <Link href="/" className="text-white/70 hover:text-white">
                Home
              </Link>
              <span className="text-white/40">&gt;</span>
              <span className="text-[#ffd043]">Contact</span>
            </nav>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#eef2f8] shadow-2xl">
              <img
                src="/images/founders.jpg"
                alt="Arvind Singh Hada and Chandrabhan Singh Solanki — Co-Founders of CoziNexa"
                className="block h-auto w-full object-contain"
              />
              <div className="flex items-center justify-between bg-[#0a1345] px-4 py-2.5 text-white">
                <span className="font-heading text-[12px] font-bold">
                  Co-Founders • CoziNexa
                </span>
                <span className="rounded-full bg-[#28f67a] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                  Jaipur Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Advantages */}
      <section className="py-20">
        <div className="container-1290">
          <h2 className="text-center font-heading text-[32px] font-bold text-[#111111] sm:text-[42px]">
            Why Businesses Start With CoziNexa
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  variant="light"
                  indexLabel={`0${idx + 1}`}
                  spotlightColor="rgba(20, 110, 245, 0.14)"
                  className="bg-[#f7f8fe] px-8 py-10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#146ef5] text-white transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-[21px] font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#696969]">
                    {item.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Split 2x2 Contact Info + Light Form */}
      <section id="quote-form" className="pb-20">
        <div className="container-1290">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Heading + 2x2 Contact Info Cards */}
            <div className="lg:col-span-5">
              <h2 className="font-heading text-[32px] leading-tight font-bold text-[#111111] sm:text-[42px]">
                Let&apos;s Discuss Your Project
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#696969]">
                Reach out directly on WhatsApp, call us anytime, or fill out the project form to receive a tailored proposal.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SpotlightCard variant="light" className="rounded-[12px] p-7" spotlightColor="rgba(20, 110, 245, 0.12)">
                  <MapPin className="h-6 w-6 text-[#146ef5]" />
                  <h3 className="mt-4 font-heading text-[18px] font-bold">Location</h3>
                  <p className="mt-1 text-[14px] text-[#696969]">{SITE_CONFIG.location}</p>
                </SpotlightCard>

                <SpotlightCard variant="light" className="rounded-[12px] p-7" spotlightColor="rgba(20, 110, 245, 0.12)">
                  <Mail className="h-6 w-6 text-[#146ef5]" />
                  <h3 className="mt-4 font-heading text-[18px] font-bold">Email Us</h3>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 block break-all text-[14px] text-[#696969] hover:text-[#146ef5]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </SpotlightCard>

                <SpotlightCard variant="light" className="rounded-[12px] p-7" spotlightColor="rgba(20, 110, 245, 0.12)">
                  <Phone className="h-6 w-6 text-[#146ef5]" />
                  <h3 className="mt-4 font-heading text-[18px] font-bold">Call / WhatsApp</h3>
                  <a
                    href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                    className="mt-1 block text-[14px] text-[#696969] hover:text-[#146ef5]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </SpotlightCard>

                <SpotlightCard variant="light" className="rounded-[12px] p-7" spotlightColor="rgba(16, 185, 129, 0.15)">
                  <Headphones className="h-6 w-6 text-[#10b981]" />
                  <h3 className="mt-4 font-heading text-[18px] font-bold">Hours</h3>
                  <p className="mt-1 text-[14px] font-semibold text-emerald-600">
                    {SITE_CONFIG.workingHours}
                  </p>
                </SpotlightCard>
              </div>
            </div>

            {/* Right: Light Vertical Form */}
            <div className="rounded-[18px] border border-[#031be1]/12 bg-[#f7f8fe] p-7 shadow-sm sm:p-10 lg:col-span-7">
              <h3 className="font-heading text-[28px] font-bold text-[#111111]">
                Get In Touch
              </h3>
              <p className="mt-1 mb-7 text-[15px] text-[#696969]">
                Select your required service to unlock tailored INR &amp; USD budget tiers.
              </p>
              <ProjectInquiryForm variant="light" />
            </div>
          </div>

          {/* Full-Width Jaipur Embedded Map */}
          <div className="mt-16 overflow-hidden rounded-[14px] border border-[#031be1]/10 shadow-sm">
            <iframe
              title="CoziNexa Location — Jaipur, Rajasthan"
              src="https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed"
              className="h-[380px] w-full border-0 sm:h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
