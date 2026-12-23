import React from "react";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { SITE_CONFIG } from "@/data/site";

export function ContactSplitSection() {
  return (
    <section
      id="quote-form"
      className="relative z-[2] -mb-[150px] pt-10"
    >
      <div className="container-1290">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Visual Panel: Unobstructed Founders Photo + Brand Card Below */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#031be1]/12 bg-[#0a1345] p-4 shadow-2xl sm:p-5 lg:col-span-6">
            {/* Top Status Pills (Above Image, Zero Overlap) */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white px-3.5 py-1 font-heading text-[12px] font-extrabold text-[#0a1345] shadow">
                Co-Founders • CoziNexa
              </span>
              <span className="rounded-full bg-[#146ef5] px-3.5 py-1 font-heading text-[12px] font-bold text-white shadow">
                {SITE_CONFIG.metrics.projectsDelivered} Projects Delivered
              </span>
              <span className="rounded-full bg-[#28f67a] px-3.5 py-1 font-heading text-[12px] font-extrabold text-[#111111] shadow">
                {SITE_CONFIG.location}
              </span>
              <span className="rounded-full bg-[#d6f037] px-3.5 py-1 font-heading text-[12px] font-bold text-[#111111] shadow">
                {SITE_CONFIG.workingHours}
              </span>
            </div>

            {/* Clean Full-View Founders Portrait */}
            <div className="overflow-hidden rounded-[10px] border border-white/15 bg-[#eef2f8]">
              <img
                src="/images/founders.jpg"
                alt="Arvind Singh Hada and Chandrabhan Singh Solanki — Co-Founders of CoziNexa"
                className="block h-auto w-full object-contain"
              />
            </div>

            {/* Bottom #146ef5 Brand Card (Cleanly Below Image) */}
            <div className="mt-4 flex flex-col justify-between rounded-[10px] bg-[#146ef5] p-5 text-white shadow-xl sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_CONFIG.logoPath}
                  alt="CoziNexa Badge"
                  className="h-14 w-14 rounded-full border-2 border-white/40 object-cover sm:h-16 sm:w-16"
                />
                <div>
                  <div className="font-heading text-[24px] leading-none font-extrabold sm:text-[28px]">
                    CoziNexa
                  </div>
                  <p className="mt-1.5 text-[12px] font-semibold tracking-[0.16em] text-[#d6f037] uppercase sm:text-[13px]">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </div>
              <div className="mt-4 text-left sm:mt-0 sm:text-right">
                <p className="text-[12px] text-white/80">Direct WhatsApp</p>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-[17px] font-bold underline decoration-white/40 underline-offset-4"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right #146ef5 Form Panel */}
          <div className="rounded-[12px] bg-[#146ef5] p-6 text-white shadow-2xl sm:p-10 lg:col-span-6 lg:p-12">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-bold tracking-wider uppercase">
              Start Your Project
            </span>
            <h2 className="mt-3 font-heading text-[28px] leading-tight font-bold text-white sm:text-[36px]">
              Get a Free Custom Quote
            </h2>
            <p className="mt-2 mb-7 text-[15px] text-white/85">
              Share your requirements below—choose your service to unlock tailored INR &amp; USD budget ranges.
            </p>

            <ProjectInquiryForm variant="blue" />
          </div>
        </div>
      </div>
    </section>
  );
}
