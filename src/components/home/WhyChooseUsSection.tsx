import React from "react";
import { SITE_CONFIG } from "@/data/site";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-[85px] sm:py-[120px]">
      <div className="container-1290">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy + Premium Studio Stat Cards */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-[10px] border border-[#031be1]/10 bg-white px-5 py-1.5 font-heading text-[14px] font-bold text-[#146ef5]">
              Why Choose {SITE_CONFIG.name}
            </span>

            <h2 className="mt-5 font-heading text-[32px] leading-[1.2] font-bold text-[#111111] sm:text-[42px] lg:text-[44px]">
              Experience. Precision. Results That Speak.
            </h2>

            <div className="my-6 h-px w-full bg-[#111111]/12" />

            <p className="text-[16px] leading-[1.875] text-[#696969]">
              We don&apos;t just write code—we architect digital assets built to win customers. With direct founder-level collaboration from our Jaipur engineering studio, transparent milestone pricing, and 24-hour responsiveness, CoziNexa ships faster without agency bloat.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              <SpotlightCard variant="light" className="rounded-2xl p-4" spotlightColor="rgba(20, 110, 245, 0.14)">
                <div className="font-heading text-[24px] font-extrabold text-[#146ef5] sm:text-[26px]">
                  {SITE_CONFIG.metrics.projectsDelivered}
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[#696969]">Projects Built</div>
              </SpotlightCard>

              <SpotlightCard variant="light" className="rounded-2xl p-4" spotlightColor="rgba(108, 0, 255, 0.14)">
                <div className="font-heading text-[24px] font-extrabold text-[#111111] sm:text-[26px]">
                  {SITE_CONFIG.metrics.yearsExperience}
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[#696969]">Years Crafting</div>
              </SpotlightCard>

              <SpotlightCard variant="light" className="rounded-2xl p-4" spotlightColor="rgba(16, 185, 129, 0.16)">
                <div className="font-heading text-[24px] font-extrabold text-[#10b981] sm:text-[26px]">
                  24 Hrs
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[#696969]">Jaipur Studio</div>
              </SpotlightCard>
            </div>
          </div>

          {/* Right Rounded Studio Team Photo + Floating Workplace Badges */}
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-[18px] border border-[#031be1]/12 shadow-2xl">
              <img
                src="/images/why-choose-team.jpg"
                alt="CoziNexa Jaipur engineering and design team collaborating"
                className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[450px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3">
                <div className="rounded-xl border border-white/25 bg-black/55 px-4 py-2.5 text-white backdrop-blur-md">
                  <div className="text-[11px] font-bold tracking-wider text-[#28f67a] uppercase">
                    CoziNexa Studio • Jaipur
                  </div>
                  <div className="font-heading text-[15px] font-bold">
                    Collaborative Engineering &amp; Design Pod
                  </div>
                </div>
                <span className="rounded-full bg-white px-4 py-1.5 font-heading text-[12px] font-extrabold text-[#111111] shadow-lg">
                  Zero Outsourcing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
