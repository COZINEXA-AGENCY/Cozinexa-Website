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
          {/* Left Visual Panel with Floating Badges + Brand Card */}
          <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[10px] bg-[#0a1345] p-5 shadow-2xl lg:col-span-6 lg:min-h-[640px]">
            <img
              src="/images/contact-studio.jpg"
              alt="CoziNexa Jaipur Team Lead"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0a1345]/95 via-black/25 to-black/35"
            />

            {/* 3 Stacked Floating Pills */}
            <div className="relative z-10 flex flex-col items-start gap-2.5 p-2">
              <span className="rounded-full bg-[#146ef5] px-4 py-1.5 font-heading text-[16px] font-bold text-white shadow-lg">
                {SITE_CONFIG.metrics.projectsDelivered} Projects Delivered
              </span>
              <span className="rounded-full bg-[#28f67a] px-4 py-1 font-heading text-[13px] font-extrabold text-[#111111] shadow-lg">
                {SITE_CONFIG.location}
              </span>
              <span className="rounded-full bg-[#d6f037] px-4 py-1.5 font-heading text-[15px] font-bold text-[#111111] shadow-lg">
                {SITE_CONFIG.workingHours}
              </span>
            </div>

            {/* Bottom #146ef5 Brand Card */}
            <div className="relative z-10 mt-auto flex flex-col justify-between rounded-[10px] bg-[#146ef5] p-6 text-white shadow-xl sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_CONFIG.logoPath}
                  alt="CoziNexa Badge"
                  className="h-16 w-16 rounded-full border-2 border-white/40 object-cover"
                />
                <div>
                  <div className="font-heading text-[28px] leading-none font-extrabold">
                    CoziNexa
                  </div>
                  <p className="mt-1.5 text-[13px] font-semibold tracking-[0.16em] text-[#d6f037] uppercase">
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
          <div className="rounded-[10px] bg-[#146ef5] p-6 text-white shadow-2xl sm:p-10 lg:col-span-6 lg:p-12">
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
