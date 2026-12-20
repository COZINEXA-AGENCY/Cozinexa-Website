"use client";

import React, { useRef, useState } from "react";
import { Play, ChevronLeft, ChevronRight, X, ArrowUpRight } from "lucide-react";
import { TESTIMONIALS, TestimonialCardItem } from "@/data/testimonials";
import { SITE_CONFIG } from "@/data/site";

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [activeVideoModal, setActiveVideoModal] = useState<TestimonialCardItem | null>(null);

  const scrollToIdx = (idx: number) => {
    setActiveDot(idx);
    if (!trackRef.current) return;
    trackRef.current.scrollTo({
      left: idx * 360,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#fafafa] py-[85px] sm:py-[100px]">
      <div className="container-1290">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-heading text-[13px] font-extrabold tracking-[0.2em] text-[#146ef5] uppercase">
              Testimonials
            </span>
            <h2 className="mt-2 max-w-[740px] font-heading text-[32px] leading-[1.12] font-extrabold text-[#111827] sm:text-[44px] lg:text-[51px]">
              Don&apos;t take our word for it! Hear it from our partners.
            </h2>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => scrollToIdx(Math.max(0, activeDot - 1))}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition hover:border-[#146ef5] hover:text-[#146ef5]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                scrollToIdx(Math.min(TESTIMONIALS.length - 1, activeDot + 1))
              }
              aria-label="Next testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-xs transition hover:border-[#146ef5] hover:text-[#146ef5]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Mixed Card Track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {TESTIMONIALS.map((item) =>
            item.type === "video" ? (
              <div
                key={item.id}
                className="relative flex h-[450px] w-[260px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] border border-white/20 p-5 text-white shadow-[0_20px_48px_rgba(0,0,0,0.22)] sm:h-[480px] sm:w-[275px]"
                style={{
                  background: `radial-gradient(circle at 30% 20%, ${item.accentColor}, #0a0f1f 75%)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                    {item.reelLabel ?? "Partner Story"} ↗
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/85">
                    Case Study
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideoModal(item)}
                  aria-label={`Play story from ${item.name}`}
                  className="mx-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white text-[#111827] shadow-xl transition hover:scale-110"
                >
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </button>

                <div>
                  <p className="text-[14px] leading-snug text-white/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-4 font-heading text-[20px] font-extrabold">
                    {item.name}
                  </div>
                  <div className="text-[12px] text-white/70">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={item.id}
                className="flex min-h-[380px] w-[320px] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-[#111827]/8 bg-white p-7 shadow-[0_15px_35px_rgba(0,0,0,0.03)] sm:h-[480px] sm:w-[403px] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full font-heading text-[18px] font-extrabold text-white"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    {item.avatarInitials}
                  </div>
                  <span className="rounded-full bg-[#f7f8fe] px-3 py-1 text-[11px] font-bold text-[#146ef5]">
                    {item.company}
                  </span>
                </div>

                <p className="my-6 text-[16px] leading-[1.75] text-[#4b5563]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div>
                  <div className="font-signature text-[28px] leading-tight font-bold text-[#111827]">
                    {item.signature ?? item.name}
                  </div>
                  <div className="mt-1 text-[13px] font-medium text-[#6b7280]">
                    {item.name} — {item.role}
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollToIdx(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === activeDot ? "w-6 bg-[#146ef5]" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Story Modal for Video Cards */}
      {activeVideoModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 text-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#146ef5]/10 px-3 py-1 text-[12px] font-bold text-[#146ef5]">
                {activeVideoModal.company}
              </span>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                className="rounded-full p-1.5 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-4 font-heading text-[22px] font-bold">
              {activeVideoModal.name}
            </h3>
            <p className="text-[13px] text-[#696969]">{activeVideoModal.role}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#1f2937]">
              &ldquo;{activeVideoModal.quote}&rdquo;
            </p>
            {activeVideoModal.projectHighlight && (
              <div className="mt-4 rounded-xl bg-[#f7f8fe] p-3.5 text-[13px] font-medium text-[#146ef5]">
                {activeVideoModal.projectHighlight}
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2.5 font-heading text-[13px] font-bold text-white transition hover:bg-[#146ef5]"
              >
                <span>See More on Instagram</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/contact#quote-form"
                onClick={() => setActiveVideoModal(null)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 font-heading text-[13px] font-bold text-[#111111] transition hover:border-[#146ef5] hover:text-[#146ef5]"
              >
                Start Similar Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
