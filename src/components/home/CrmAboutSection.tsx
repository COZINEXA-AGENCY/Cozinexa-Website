import React from "react";
import { ArrowUpRight } from "lucide-react";
import { StarBorderButton } from "@/components/ui/StarBorderButton";
import { ScrollVelocityMarquee } from "@/components/ui/ScrollVelocityMarquee";

export function CrmAboutSection() {
  return (
    <section className="bg-white pt-10 pb-36">
      <div className="container-1290">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[20px] border border-[#031be1]/10 shadow-xl">
              <img
                src="/images/crm-dashboard.jpg"
                alt="CoziNexa CRM & Business Software Dashboard"
                className="h-[280px] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-heading text-[32px] leading-[1.2] font-bold text-[#111111] sm:text-[40px] lg:text-[44px]">
              Streamline Operations with Custom CRM, ERP &amp; Business Portals
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.85] text-[#696969]">
              Stop losing leads in scattered spreadsheets. At CoziNexa, we build tailored internal dashboards, role-based portals, automated billing systems, and real-time analytics tools that keep your entire team aligned 24/7.
            </p>
            <div className="mt-7">
              <StarBorderButton href="/custom-software-development">
                <span>Know More</span>
                <ArrowUpRight className="h-4 w-4 text-[#28f67a]" />
              </StarBorderButton>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Kinetic Text Marquee */}
      <div className="mt-16">
        <ScrollVelocityMarquee />
      </div>
    </section>
  );
}
