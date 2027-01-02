import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Zap, Shield, Layers, TrendingUp } from "lucide-react";
import { WebGLShaderCanvas } from "@/components/ui/WebGLShaderCanvas";
import { StarBorderButton } from "@/components/ui/StarBorderButton";
import { CircularTextBadge } from "@/components/ui/CircularTextBadge";
import { ProjectPreviewGraphic } from "@/components/ui/ProjectPreviewGraphic";
import { LatestWorkSection } from "@/components/home/LatestWorkSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactSplitSection } from "@/components/home/ContactSplitSection";
import { MainFooter } from "@/components/layout/MainFooter";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Website Development Agency",
  description:
    "CoziNexa builds conversion-driven websites and custom web platforms that close deals.",
  alternates: {
    canonical: "/website",
  },
};

const WEB_ADVANTAGES = [
  {
    title: "Conversion Architecture",
    desc: "Every headline, button, and form flow is structured to turn traffic into qualified WhatsApp & email leads.",
    icon: TrendingUp,
  },
  {
    title: "Blazing Next.js Speed",
    desc: "Static/SSR rendering keeps load times instant on 4G mobile networks across India and worldwide.",
    icon: Zap,
  },
  {
    title: "Scalable Component Code",
    desc: "Clean TypeScript + Tailwind systems ready to grow from landing page to full SaaS portal.",
    icon: Layers,
  },
  {
    title: "Secure & Reliable",
    desc: "SSL, spam-safe forms, cloud CDN hosting, and 24-hour Jaipur technical backup.",
    icon: Shield,
  },
];

export default function WebsiteLandingPage() {
  const featuredBento = PORTFOLIO_PROJECTS.slice(0, 4);

  return (
    <>
      {/* Dark Light-Streak Hero */}
      <section className="relative overflow-hidden bg-black pt-32 pb-40 text-white lg:pt-36 lg:pb-48">
        <WebGLShaderCanvas variant="streaks" />
        <div className="container-1290 relative z-10 text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-heading text-[12px] font-bold tracking-[0.2em] text-[#28f67a] uppercase">
            CoziNexa Web Studio
          </span>
          <h1 className="mx-auto mt-6 max-w-[1050px] font-heading text-[44px] leading-[1.06] font-extrabold tracking-tight text-white sm:text-[72px] lg:text-[104px]">
            We Build Websites That Close Deals for You
          </h1>
          <p className="mx-auto mt-6 max-w-[640px] text-[17px] text-white/80">
            Designed for authority, engineered for speed, and connected directly to your WhatsApp &amp; sales pipeline.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            <StarBorderButton href={SITE_CONFIG.whatsappUrl} target="_blank">
              <span>Book a Call</span>
              <ArrowUpRight className="h-5 w-5 text-[#28f67a]" />
            </StarBorderButton>
            <CircularTextBadge />
          </div>
        </div>
      </section>

      {/* Curved White Sheet + 4-Col Hover-Blue Feature Cards */}
      <section className="radius-shape-top bg-white py-20 sm:py-24">
        <div className="container-1290">
          <div className="text-center">
            <span className="rounded-full border border-[#031be1]/10 px-4 py-1.5 font-heading text-[13px] font-bold text-[#146ef5]">
              Why Our Websites Perform
            </span>
            <h2 className="mt-4 font-heading text-[32px] font-bold text-[#111111] sm:text-[42px]">
              Built Beyond Just Pretty Templates
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WEB_ADVANTAGES.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="group relative overflow-hidden rounded-[18px] border border-[#031be1]/10 bg-[#f7f8fe] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#146ef5] hover:text-white hover:shadow-[0_22px_45px_rgba(20,110,245,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-6 font-heading text-[36px] leading-none font-extrabold text-[#146ef5]/10 transition-colors duration-300 group-hover:text-white/15"
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#146ef5] shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-[21px] font-bold text-[#111111] group-hover:text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#696969] group-hover:text-white/90">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2x2 Project Showcase */}
        <div className="container-1290 mt-24">
          <h2 className="font-heading text-[32px] font-bold text-[#111111] sm:text-[42px]">
            Recent Web Builds
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredBento.map((project) => (
              <a
                key={project.id}
                href={project.liveUrl ?? "/project-grid"}
                target={project.liveUrl ? "_blank" : undefined}
                rel={project.liveUrl ? "noopener noreferrer" : undefined}
                style={
                  {
                    "--card-hover-bg": project.hoverGradient,
                    "--card-hover-border": project.hoverBorder,
                    "--card-hover-glow": project.hoverGlow,
                  } as React.CSSProperties
                }
                className="cn-project-card group flex flex-col overflow-hidden rounded-[24px] border bg-[#0b1021] text-white shadow-lg"
              >
                <div aria-hidden="true" className="cn-project-card-bg" />
                <div className="relative z-10">
                  <ProjectPreviewGraphic project={project} />
                </div>
                <div className="relative z-10 p-6 sm:p-7">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    {project.badgeText ?? project.category}
                  </span>
                  <h3 className="mt-3 font-heading text-[22px] font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/80 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LatestWorkSection />
      <TestimonialsSection />
      <ContactSplitSection />
      <MainFooter hasOverlap />
    </>
  );
}
