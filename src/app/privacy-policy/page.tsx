import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { CompactMarqueeFooter } from "@/components/layout/CompactMarqueeFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read CoziNexa's Privacy Policy explaining how project inquiry, WhatsApp, email, and website contact details are collected and protected.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-[#111111]">
      <section className="bg-[#111111] pt-36 pb-16 text-white">
        <div className="container-1290">
          <h1 className="font-heading text-[38px] font-bold sm:text-[54px]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-white/70">Last updated: {new Date().getFullYear()}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-1290 max-w-[860px] space-y-6 text-[16px] leading-relaxed text-[#4b5563]">
          <p>
            {SITE_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting the contact and project details you share through our website.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            1. Information We Collect
          </h2>
          <p>
            When you submit an inquiry form or contact us via WhatsApp or email, we collect your name, phone number, optional email address, service preference, budget range, and project description solely to respond to your request.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            2. How We Use Information
          </h2>
          <p>
            We use your information only to prepare project estimates, schedule consultations, and deliver requested services. We do not sell or rent client contact information to third parties.
          </p>
          <h2 className="font-heading text-[22px] font-bold text-[#111111]">
            3. Contact Us
          </h2>
          <p>
            For any privacy questions, email us at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#146ef5]">
              {SITE_CONFIG.email}
            </a>{" "}
            or call {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </section>

      <CompactMarqueeFooter />
    </div>
  );
}
