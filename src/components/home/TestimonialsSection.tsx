"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import { PLATFORM_SPOTLIGHTS } from "@/data/testimonials";

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollToIdx = (idx: number) => {
    setActiveDot(idx);
    if (!trackRef.current) return;
    trackRef.current.scrollTo({
      left: idx * 380,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#fafafa] py-[85px] sm:py-[100px]">
      <div className="container-1290">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-heading text-[13px] font-extrabold tracking-[0.2em] text-[#146ef5] uppercase">
              Shipped in Production
            </span>
            <h2 className="mt-2 max-w-[760px] font-heading text-[32px] leading-[1.12] font-extrabold text-[#111827] sm:text-[44px] lg:text-[51px]">
              Don&apos;t just take our word—inspect our live platforms.
            </h2>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => scrollToIdx(Math.max(0, activeDot - 1))}
              aria-label="Previous platform spotlight"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition hover:border-[#146ef5] hover:text-[#146ef5]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                scrollToIdx(Math.min(PLATFORM_SPOTLIGHTS.length - 1, activeDot + 1))
              }
              aria-label="Next platform spotlight"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition hover:border-[#146ef5] hover:text-[#146ef5]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Live Platform Spotlight Track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {PLATFORM_SPOTLIGHTS.map((item) => (
            <article
              key={item.id}
              className="flex w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] border border-[#111827]/10 bg-white shadow-[0_15px_35px_rgba(0,0,0,0.04)] transition hover:border-[#146ef5]/40 sm:w-[400px]"
            >
              <div>
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden p-3"
                  style={{
                    background: `radial-gradient(circle at 80% 15%, ${item.accentColor}55, transparent 60%), linear-gradient(155deg, #0b1021 0%, #111827 100%)`,
                  }}
                >
                  <div className="overflow-hidden rounded-xl border border-white/15 bg-[#090d1a] shadow-lg">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/90" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                        style={{ backgroundColor: item.accentColor }}
                      >
                        Live Platform
                      </span>
                    </div>
                    <img
                      src={item.screenshot}
                      alt={`${item.platformName} live screenshot`}
                      className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold tracking-wide text-[#146ef5] uppercase">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6b7280]">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.region}
                    </span>
                  </div>

                  <h3 className="mt-2 font-heading text-[24px] font-extrabold text-[#111827]">
                    {item.platformName}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#4b5563]">
                    {item.summary}
                  </p>

                  <div className="mt-4 space-y-1.5">
                    {item.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-[13px] font-medium text-[#111827]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 sm:px-7">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading text-[14px] font-bold text-[#146ef5] hover:underline"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact#quote-form"
                  className="rounded-lg bg-[#f7f8fe] px-3.5 py-2 font-heading text-[12px] font-bold text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  Build Similar
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {PLATFORM_SPOTLIGHTS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollToIdx(idx)}
              aria-label={`Go to ${t.platformName}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === activeDot ? "w-6 bg-[#146ef5]" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
