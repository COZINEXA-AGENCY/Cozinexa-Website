import React from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { DraggableCardStack } from "@/components/ui/DraggableCardStack";
import { StarBorderButton } from "@/components/ui/StarBorderButton";
import { SITE_CONFIG } from "@/data/site";

const AGENCY_CAPABILITIES = [
  "Next.js & React Web Apps",
  "Android & iOS Mobile Apps",
  "Custom CRM & Admin Portals",
  "E-Commerce & Payment Flows",
  "Conversion-Focused UI/UX",
  "24/7 Direct Jaipur Support",
];

export function AboutAgencySection() {
  return (
    <section className="bg-white py-[90px] sm:py-[120px]">
      <div className="container-1290">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Draggable CardStack */}
          <div className="lg:col-span-5">
            <DraggableCardStack />
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#031be1]/15 bg-white px-5 py-1.5 font-heading text-[14px] font-bold text-[#146ef5]">
              About CoziNexa
            </span>

            <h2 className="mt-5 font-heading text-[32px] leading-[1.22] font-bold text-[#111111] sm:text-[40px] lg:text-[44px]">
              Building{" "}
              <span className="inline-block rounded-md bg-[#367cff] px-3 py-0.5 text-white">
                High-Impact
              </span>{" "}
              Digital Products That Help Businesses Scale
            </h2>

            <p className="mt-5 text-[16px] leading-[1.85] text-[#696969]">
              At CoziNexa, we combine clean engineering, modern design, and conversion strategy to ship websites, mobile apps, and custom marketplaces like SHADENZA and GharDilaDo. Based in Jaipur and open 24 hours, our team works closely with founders to turn ideas into dependable digital products.
            </p>

            {/* 2-Column 6-Item Checkmark Grid */}
            <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {AGENCY_CAPABILITIES.map((cap) => (
                <div key={cap} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#146ef5]/10 text-[#146ef5]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span className="font-heading text-[16px] font-semibold text-[#111111]">
                    {cap}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <StarBorderButton href={SITE_CONFIG.whatsappUrl} target="_blank">
                <span>Book a Call</span>
                <ArrowUpRight className="h-4 w-4 text-[#28f67a]" />
              </StarBorderButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
