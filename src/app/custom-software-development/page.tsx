import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Database, Lock, BarChart3, Workflow, ArrowRight, CheckCircle2 } from "lucide-react";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "Custom Software & CRM Development",
  description:
    "Tailored CRM, ERP, SaaS platforms, and automation systems engineered by CoziNexa.",
  alternates: {
    canonical: "/custom-software-development",
  },
};

const MODULES = [
  {
    index: "01",
    title: "CRM & Lead Management",
    desc: "Capture inquiries from website, WhatsApp, and Instagram into one clean pipeline with automated follow-up tracking.",
    icon: Workflow,
    tag: "Sales Automation",
    spotlight: "rgba(59, 130, 246, 0.25)",
    highlights: ["WhatsApp Sync", "Pipeline Stages"],
  },
  {
    index: "02",
    title: "Role-Based Portals",
    desc: "Separate Student, Vendor, Admin, and Partner dashboards powered by secure Supabase or PostgreSQL backends.",
    icon: Lock,
    tag: "Access Control",
    spotlight: "rgba(124, 58, 237, 0.25)",
    highlights: ["Multi-Role Auth", "Audit Logs"],
  },
  {
    index: "03",
    title: "Analytics & Billing Dashboards",
    desc: "Live revenue metrics, GST/USD invoicing, exportable reports, and team performance monitoring.",
    icon: BarChart3,
    tag: "Finance & KPIs",
    spotlight: "rgba(16, 185, 129, 0.24)",
    highlights: ["GST/USD Invoices", "CSV / PDF Export"],
  },
  {
    index: "04",
    title: "Cloud Database Architecture",
    desc: "Clean schema design, API integrations, and automated backups built to scale cleanly.",
    icon: Database,
    tag: "Cloud Core",
    spotlight: "rgba(6, 182, 212, 0.24)",
    highlights: ["REST & Webhooks", "99.9% Uptime"],
  },
];

export default function CustomSoftwarePage() {
  return (
    <div className="bg-[#05050a] text-white">
      <section className="relative overflow-hidden pt-36 pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#3b82f6]/20 blur-3xl"
        />
        <div className="container-1290 relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/15 px-4 py-1.5 font-heading text-[12px] font-extrabold tracking-widest text-[#93c5fd] uppercase">
              Custom Software &amp; SaaS
            </span>
            <h1 className="mt-5 font-heading text-[36px] leading-[1.15] font-bold sm:text-[52px]">
              Software Tailored Around Your Exact Workflow
            </h1>
            <p className="mt-5 max-w-[600px] text-[17px] leading-relaxed text-white/75">
              From two-sided marketplaces like SHADENZA and GharDilaDo to internal CRM &amp; ERP portals, CoziNexa engineers dependable systems without rigid off-the-shelf limits.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <SwapButton
                href="/contact#quote-form"
                label="Discuss Custom Software"
                hoverLabel="Get Started →"
                variant="white-green"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <img
                src="/images/crm-dashboard.jpg"
                alt="Custom CRM Software Dashboard Preview"
                className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/20 bg-black/65 px-4 py-2.5 backdrop-blur-md">
                <span className="font-heading text-[13px] font-bold text-white">
                  CoziNexa Workspace Architecture
                </span>
                <span className="rounded-full bg-[#28f67a] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                  Live Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-24">
        <div className="container-1290">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-[30px] font-bold sm:text-[40px]">
              Core Engineering Modules
            </h2>
            <p className="mx-auto mt-2.5 max-w-[560px] text-[15px] text-white/65">
              Built as modular, secure building blocks tailored to how your team actually operates.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <SpotlightCard
                  key={m.title}
                  variant="dark"
                  indexLabel={m.index}
                  spotlightColor={m.spotlight}
                  className="p-8"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3b82f6]/20 text-[#60a5fa] transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-bold tracking-wider text-white/75 uppercase">
                          {m.tag}
                        </span>
                      </div>

                      <h3 className="mt-6 font-heading text-[22px] font-bold text-white">
                        {m.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">
                        {m.desc}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                      {m.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-[12px] font-semibold text-white/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#28f67a]" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/project-grid"
              className="inline-flex items-center gap-2 font-heading text-[16px] font-bold text-[#28f67a] hover:underline"
            >
              <span>See Live Platforms Built by CoziNexa</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
