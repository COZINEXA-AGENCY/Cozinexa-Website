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
              Led by Co-Founders <strong className="font-semibold text-[#111111]">Arvind Singh Hada</strong> and <strong className="font-semibold text-[#111111]">Chandrabhan Singh Solanki</strong>, we don&apos;t just write code—we architect digital assets built to win customers. With direct co-founder collaboration from our Jaipur studio, transparent pricing, and 24/7 WhatsApp support, CoziNexa ships faster without agency bloat.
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
                  {SITE_CONFIG.metrics.deliverySprint}
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[#696969]">MVP Delivery</div>
              </SpotlightCard>

              <SpotlightCard variant="light" className="rounded-2xl p-4" spotlightColor="rgba(16, 185, 129, 0.16)">
                <div className="font-heading text-[24px] font-extrabold text-[#10b981] sm:text-[26px]">
                  24 Hrs
                </div>
                <div className="mt-0.5 text-[12px] font-semibold text-[#696969]">Jaipur Studio</div>
              </SpotlightCard>
            </div>
          </div>

          {/* Right Clean Framed Jaipur Studio Team Visual */}
          <div className="lg:col-span-7">
            <div className="group overflow-hidden rounded-[20px] border border-[#031be1]/12 bg-[#f7f8fe] shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#031be1]/10 bg-white px-5 py-3.5">
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#146ef5] uppercase">
                    CoziNexa Engineering Studio • Jaipur
                  </div>
                  <div className="font-heading text-[14px] font-bold text-[#111111]">
                    In-House Design &amp; Full-Stack Execution
                  </div>
                </div>
                <span className="rounded-full bg-[#111111] px-3.5 py-1 font-heading text-[11px] font-extrabold text-[#28f67a]">
                  Zero Outsourcing
                </span>
              </div>

              <div className="overflow-hidden bg-[#eef2f8]">
                <img
                  src="/images/why-choose-team.jpg"
                  alt="CoziNexa Jaipur engineering and UI/UX team collaborating on product architecture"
                  className="block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
