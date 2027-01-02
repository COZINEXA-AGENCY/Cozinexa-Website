import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review CoziNexa's Terms of Service covering website, mobile app, and custom software project proposals, scope, and engagement guidelines.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-white text-[#111111]">
      <section className="bg-[#111111] pt-36 pb-16 text-white">
        <div className="container-1290">
          <h1 className="font-heading text-[38px] font-bold sm:text-[54px]">
            Terms of Service
          </h1>
          <p className="mt-2 text-white/70">Last updated: {new Date().getFullYear()}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-1290 max-w-[860px] space-y-6 text-[16px] leading-relaxed text-[#4b5563]">
          <p>
            By accessing {SITE_CONFIG.name}&apos;s website or requesting project services, you agree to the terms outlined below.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            1. Scope &amp; Proposals
          </h2>
          <p>
            All website, mobile application, and custom software engagements begin with a mutually agreed written scope, milestone schedule, and pricing estimate.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            2. Intellectual Property
          </h2>
          <p>
            Upon full milestone completion and settlement, final project deliverables and custom codebases agreed under contract transfer to the client as specified in the service agreement.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            3. Contact
          </h2>
          <p>
            Questions regarding these terms can be sent to{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#146ef5]">
              {SITE_CONFIG.email}
            </a>{" "}
            ({SITE_CONFIG.location}).
          </p>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
