"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ProjectPreviewGraphic } from "@/components/ui/ProjectPreviewGraphic";
import { SwapButton } from "@/components/ui/SwapButton";

export function ProjectMarqueeSection() {
  const sliderProjects = [...PORTFOLIO_PROJECTS, ...PORTFOLIO_PROJECTS];

  return (
    <section
      className="py-16 sm:py-24"
      style={{
        background: "linear-gradient(#ffffff 0%, #f8fafc 100%)",
      }}
    >
      <div className="container-1290 text-center">
        <h2 className="bg-gradient-to-r from-[#111111] via-[#146ef5] to-[#6c00ff] bg-clip-text font-heading text-[32px] leading-[1.2] font-bold text-transparent sm:text-[42px] lg:text-[44px]">
          Explore Our Latest Projects
        </h2>
        <p className="mx-auto mt-3 max-w-[600px] text-[17px] leading-relaxed text-[#657288]">
          Live client launches alongside CoziNexa solution blueprints engineered for speed and conversion.
        </p>
      </div>

      {/* Continuous Horizontal Marquee (Pauses on Hover) */}
      <div className="pause-on-hover mt-12 overflow-hidden">
        <div className="animate-marquee-left flex w-max">
          {sliderProjects.map((project, idx) => {
            const cardInner = (
              <div className="group relative mx-2.5 h-[320px] w-[320px] shrink-0 overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-lg transition-all duration-300 hover:border-[#146ef5]/60 hover:shadow-[0_22px_50px_rgba(20,110,245,0.25)] sm:h-[380px] sm:w-[480px] sm:rounded-[32px]">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                  <ProjectPreviewGraphic project={project} />
                </div>

                {/* Bottom Overlay + Hover Description Reveal */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6 text-left text-white transition-all duration-500">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="rounded-full px-3 py-0.5 text-[11px] font-bold uppercase"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {project.badgeText ?? project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <span>{project.liveUrl ? "Live Visit" : "Explore"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-heading text-[22px] leading-snug font-bold text-white sm:text-[26px]">
                    {project.title}
                  </h3>

                  <p className="mt-0 max-h-0 overflow-hidden text-[14px] leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-24 group-hover:opacity-100">
                    {project.description}
                  </p>
                </div>
              </div>
            );

            return project.liveUrl ? (
              <a
                key={`${project.id}-${idx}`}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {cardInner}
              </a>
            ) : (
              <Link key={`${project.id}-${idx}`} href="/project-grid" className="block">
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-12 text-center">
        <SwapButton
          href="/project-grid"
          label="View All Projects"
          hoverLabel="Explore Grid →"
          variant="black-blue"
          className="rounded-full px-9 py-3.5"
        />
      </div>
    </section>
  );
}
