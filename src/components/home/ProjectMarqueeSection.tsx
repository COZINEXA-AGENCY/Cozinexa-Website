"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ProjectPreviewGraphic } from "@/components/ui/ProjectPreviewGraphic";
import { SwapButton } from "@/components/ui/SwapButton";

export function ProjectMarqueeSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const floatScrollRef = useRef(0);
  const isPausedRef = useRef(false);
  const directionRef = useRef<1 | -1>(1);
  const pauseUntilRef = useRef<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrowState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Always start cleanly from the first project (GharDilaDo)
    el.scrollLeft = 0;
    floatScrollRef.current = 0;
    updateArrowState();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      if (!isPausedRef.current && now >= pauseUntilRef.current) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 8) {
          const speedPxPerMs = 0.065; // smooth ~65px/s continuous glide
          const next = floatScrollRef.current + directionRef.current * speedPxPerMs * dt;

          if (next >= maxScroll) {
            floatScrollRef.current = maxScroll;
            el.scrollLeft = maxScroll;
            directionRef.current = -1;
            pauseUntilRef.current = now + 1100;
          } else if (next <= 0) {
            floatScrollRef.current = 0;
            el.scrollLeft = 0;
            directionRef.current = 1;
            pauseUntilRef.current = now + 1100;
          } else {
            floatScrollRef.current = next;
            el.scrollLeft = next;
          }
          updateArrowState();
        }
      } else {
        floatScrollRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    // Brief initial pause so user clearly sees Project #1 first before sliding begins
    pauseUntilRef.current = performance.now() + 900;
    rafId = window.requestAnimationFrame(tick);

    const onResize = () => updateArrowState();
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const stepScroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    pauseUntilRef.current = performance.now() + 2500;
    directionRef.current = dir === "right" ? 1 : -1;
    el.scrollBy({
      left: dir === "right" ? 460 : -460,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="py-16 sm:py-24"
      style={{
        background: "linear-gradient(#ffffff 0%, #f8fafc 100%)",
      }}
    >
      <div className="container-1290">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
          <div>
            <h2 className="bg-gradient-to-r from-[#111111] via-[#146ef5] to-[#6c00ff] bg-clip-text font-heading text-[32px] leading-[1.2] font-bold text-transparent sm:text-[42px] lg:text-[44px]">
              Explore Our Latest Projects
            </h2>
            <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed text-[#657288]">
              Live production platforms engineered by CoziNexa for speed, clarity, and real-world growth.
            </p>
          </div>

          {/* Slider Prev / Next Controls */}
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => stepScroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#146ef5]/20 bg-white text-[#146ef5] shadow-sm transition hover:bg-[#146ef5] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepScroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#146ef5]/20 bg-white text-[#146ef5] shadow-sm transition hover:bg-[#146ef5] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Single-Pass 4-Project Slider (Starts at #1, Zero Duplicates) */}
      <div
        ref={trackRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onScroll={updateArrowState}
        className="no-scrollbar mt-10 flex w-full gap-6 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12"
      >
        {PORTFOLIO_PROJECTS.map((project) => {
          const cardStyle = {
            "--card-hover-bg": project.hoverGradient,
            "--card-hover-border": project.hoverBorder,
            "--card-hover-glow": project.hoverGlow,
          } as React.CSSProperties;

          const cardInner = (
            <div
              style={cardStyle}
              className="cn-project-card group flex h-full w-[320px] shrink-0 flex-col overflow-hidden rounded-[26px] border bg-[#0b1021] shadow-lg sm:w-[440px] lg:w-[480px] xl:w-[500px] sm:rounded-[28px]"
            >
              {/* Unique Premium Brand Hover Wash */}
              <div aria-hidden="true" className="cn-project-card-bg" />

              {/* Top Full Uncropped Browser Screenshot Frame */}
              <div className="relative z-10 w-full shrink-0">
                <ProjectPreviewGraphic project={project} />
              </div>

              {/* Clean Bottom Info Area */}
              <div className="relative z-10 flex flex-1 flex-col justify-between p-5 text-left text-white sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="rounded-full px-3 py-0.5 text-[11px] font-bold uppercase shadow-sm"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {project.badgeText ?? project.category}
                    </span>
                    <span className="cn-project-card-cta inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white">
                      <span>{project.liveUrl ? "Live Visit" : "Explore"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-[20px] leading-snug font-bold text-white sm:text-[22px]">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-white/80">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-3">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold text-white/90 backdrop-blur-xs"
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
              key={project.id}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block shrink-0"
            >
              {cardInner}
            </a>
          ) : (
            <Link key={project.id} href="/project-grid" className="block shrink-0">
              {cardInner}
            </Link>
          );
        })}
      </div>

      <div className="mt-10 text-center">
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
