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
          Live production platforms engineered by CoziNexa for speed, clarity, and real-world growth.
        </p>
      </div>

      {/* Continuous Horizontal Marquee (Pauses on Hover) */}
      <div className="pause-on-hover mt-12 overflow-hidden">
        <div className="animate-marquee-left flex w-max">
          {sliderProjects.map((project, idx) => {
            const cardInner = (
              <div className="group mx-3 flex w-[330px] shrink-0 flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-[#0b1021] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#146ef5]/60 hover:shadow-[0_22px_50px_rgba(20,110,245,0.22)] sm:w-[460px] sm:rounded-[28px]">
                {/* Top Full Uncropped Browser Screenshot Frame */}
                <div className="w-full shrink-0">
                  <ProjectPreviewGraphic project={project} />
                </div>

                {/* Clean Bottom Info Area (Zero Text Over Image) */}
                <div className="flex flex-1 flex-col justify-between p-5 text-left text-white sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="rounded-full px-3 py-0.5 text-[11px] font-bold uppercase"
                        style={{ backgroundColor: project.accentColor }}
                      >
                        {project.badgeText ?? project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition-colors group-hover:border-[#28f67a]/50 group-hover:bg-[#28f67a] group-hover:text-[#111111]">
                        <span>{project.liveUrl ? "Live Visit" : "Explore"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-[20px] leading-snug font-bold text-white sm:text-[22px]">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-white/75">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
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
