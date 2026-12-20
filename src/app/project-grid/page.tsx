"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ProjectPreviewGraphic } from "@/components/ui/ProjectPreviewGraphic";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";
import { SwapButton } from "@/components/ui/SwapButton";

const CATEGORIES = [
  "All",
  "Live Projects",
  "PropTech Platform",
  "Career-Tech SaaS",
  "EdTech & SaaS",
  "Community Platform",
  "Custom Software",
  "E-Commerce",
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
            Live production platforms—GharDilaDo, SHADENZA, Lib24, and GarbaMitra—alongside CoziNexa service blueprints ready to tailor for your business.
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

      {/* 3-Column Portfolio Grid */}
      <section className="py-12 pb-24">
        <div className="container-1290">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group relative flex flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#146ef5]/40 hover:shadow-[0_22px_48px_rgba(20,110,245,0.12)]"
              >
                <div className="relative h-[240px] w-full overflow-hidden bg-black">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <ProjectPreviewGraphic project={project} />
                  </div>
                  <span
                    className="absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    {project.badgeText ?? project.category}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/65 px-3 py-1 text-[11px] font-bold text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span>Live Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="text-[12px] font-bold tracking-wide text-[#146ef5] uppercase">
                      {project.category}
                    </div>
                    <h2 className="mt-1.5 font-heading text-[20px] font-bold text-[#111111]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#696969]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[#f7f8fe] px-2 py-0.5 text-[11px] font-semibold text-[#111111]"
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
                        className="inline-flex items-center gap-1 font-heading text-[13px] font-bold text-[#146ef5] hover:underline"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <a
                        href="/contact#quote-form"
                        className="font-heading text-[13px] font-bold text-[#111111] hover:text-[#146ef5]"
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
