"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ProjectPreviewGraphic } from "@/components/ui/ProjectPreviewGraphic";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";

const CATEGORIES = [
  "All",
  "PropTech Platform",
  "Career-Tech SaaS",
  "EdTech & SaaS",
  "Community Platform",
];

export default function ProjectGridPage() {
  const [selected, setSelected] = useState("All");

  const filtered = PORTFOLIO_PROJECTS.filter((p) => {
    if (selected === "All") return true;
    if (selected === "Live Projects") return p.isLiveProject;
    return p.category === selected;
  });

  return (
    <div className="bg-white text-[#111111]">
      {/* Pure White Hero with Syne Display Heading + Glossy Gradient Spheres */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-white pt-32 pb-16">
        {/* Decorative glossy gradient spheres matching reference /project-grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -left-16 h-64 w-64 rounded-full opacity-55 blur-xs"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #a5b4fc, #4f46e5 55%, #1e1b4b)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-8 h-48 w-48 rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #6ee7b7, #146ef5 60%, #0a1345)",
          }}
        />

        <div className="container-1290 relative z-10 text-center">
          <span className="font-heading text-[12px] font-extrabold tracking-[0.26em] text-[#4f46e5] uppercase">
            Exploring Digital Frontiers
          </span>
          <h1 className="font-syne mx-auto mt-4 max-w-[880px] text-[42px] leading-[1.08] font-bold tracking-tight text-[#111111] sm:text-[64px] lg:text-[72px]">
            Impactful tech{" "}
            <span className="bg-gradient-to-r from-[#4f46e5] to-[#146ef5] bg-clip-text text-transparent">
              designed to last.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[17px] text-[#696969]">
            Live production platforms engineered by CoziNexa — GharDilaDo, SHADENZA, Lib24, and GarbaMitra.
          </p>

          {/* Filter Pills */}
          <div className="mt-9 flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 font-heading text-[13px] font-bold transition ${
                  selected === cat
                    ? "bg-[#111111] text-white"
                    : "border border-slate-200 bg-white text-[#4b5563] hover:border-[#146ef5] hover:text-[#146ef5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Column Symmetrical Portfolio Grid for the 4 Live Projects */}
      <section className="py-12 pb-24">
        <div className="container-1290">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((project) => (
              <article
                key={project.id}
                style={
                  {
                    "--card-hover-bg": project.hoverGradient,
                    "--card-hover-border": project.hoverBorder,
                    "--card-hover-glow": project.hoverGlow,
                  } as React.CSSProperties
                }
                className="cn-project-card group relative flex flex-col overflow-hidden rounded-[22px] border bg-[#0b1021] text-white shadow-lg"
              >
                <div aria-hidden="true" className="cn-project-card-bg" />

                <div className="relative z-10 w-full overflow-hidden">
                  <ProjectPreviewGraphic project={project} />
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase"
                        style={{ backgroundColor: project.accentColor }}
                      >
                        {project.category}
                      </span>
                      <span className="text-[11px] font-semibold text-white/70">
                        {project.badgeText}
                      </span>
                    </div>
                    <h2 className="mt-3 font-heading text-[21px] font-bold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-white/80">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold text-white/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cn-project-card-cta inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-heading text-[12px] font-bold text-white"
                      >
                        <span>Live Visit</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <a
                        href="/contact#quote-form"
                        className="font-heading text-[13px] font-bold text-white hover:underline"
                      >
                        Build Similar →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-100 bg-[#f7f8fe] py-20 text-center">
        <div className="container-1290">
          <h2 className="font-heading text-[32px] font-bold text-[#111111] sm:text-[40px]">
            Want Your Project Featured Next?
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[16px] text-[#696969]">
            Let&apos;s plan your website, mobile app, or custom platform with CoziNexa.
          </p>
          <div className="mt-7">
            <SwapButton
              href="/contact#quote-form"
              label="Start Your Build"
              hoverLabel="Contact Us →"
              variant="blue-green"
            />
          </div>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
