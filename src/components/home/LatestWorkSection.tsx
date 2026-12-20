"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { LATEST_WORK_ITEMS } from "@/data/projects";

export function LatestWorkSection() {
  const [activeId, setActiveId] = useState<string>(LATEST_WORK_ITEMS[0].id);

  return (
    <section
      id="projects"
      className="radius-shape-top bg-[#f7f8fe] py-[90px] sm:py-[130px]"
    >
      <div className="container-1290">
        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#031be1]/10 bg-white px-5 py-1.5 font-heading text-[14px] font-bold text-[#146ef5]">
            Latest Works
          </span>
          <h2 className="mt-4 font-heading text-[32px] leading-[1.2] font-bold text-[#111111] sm:text-[42px] lg:text-[44px]">
            Technologies &amp; Digital Solutions We Deliver
          </h2>
        </div>

        {/* 7-Row Interactive Accordion */}
        <div className="mt-14 space-y-4">
          {LATEST_WORK_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden transition-all duration-500 ${
                  isActive
                    ? "rounded-[12px] border border-[#111111] bg-white shadow-lg"
                    : "border-b border-[#696969]/40 bg-transparent"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-expanded={isActive}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-7 text-left sm:px-8 sm:py-9"
                >
                  <div className="flex flex-wrap items-center gap-4 sm:gap-10">
                    <span className="min-w-[120px] rounded-full border border-[#031be1]/10 bg-white px-4 py-1 text-center font-heading text-[13px] font-bold text-[#146ef5] sm:min-w-[155px]">
                      {item.category}
                    </span>
                    <span className="font-heading text-[32px] leading-none font-bold tracking-tight text-[#111111] sm:text-[56px] lg:text-[78px]">
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-14 sm:w-14 ${
                      isActive
                        ? "rotate-45 border-[#146ef5] bg-[#146ef5] text-white"
                        : "-rotate-45 border-[#111111]/20 text-[#111111] hover:border-[#146ef5] hover:text-[#146ef5]"
                    }`}
                  >
                    <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </button>

                {/* Expanded Bright Lime Preview Drawer */}
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className="flex flex-col items-start justify-between gap-6 px-5 py-7 sm:px-9 sm:py-9 lg:flex-row lg:items-center"
                      style={{ backgroundColor: item.accentBg }}
                    >
                      {/* Preview UI Card */}
                      <div className="flex w-full max-w-[400px] flex-col justify-between rounded-[12px] bg-[#111111] p-5 text-white shadow-md sm:h-[205px]">
                        <div className="flex items-center justify-between text-[12px] text-white/70">
                          <span>{item.previewTitle}</span>
                          <span className="rounded-full bg-[#28f67a]/20 px-2.5 py-0.5 font-bold text-[#28f67a]">
                            {item.stats}
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.previewMetrics.map((m) => (
                            <span
                              key={m}
                              className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-heading text-[12px] font-bold"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="max-w-[540px]">
                        <h3 className="font-heading text-[24px] leading-snug font-bold text-[#111111] sm:text-[28px]">
                          {item.headline}
                        </h3>
                        <p className="mt-3 text-[16px] leading-relaxed text-[#111111]/85">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
