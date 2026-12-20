import React from "react";
import { LogoLoop } from "@/components/ui/LogoLoop";
import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from "@/data/services";

export function TechnologiesSection() {
  return (
    <section className="bg-white py-[85px] sm:py-[115px]">
      <div className="container-1290 text-center">
        <span className="inline-flex items-center rounded-[10px] border border-[#031be1]/10 bg-white px-5 py-1.5 font-heading text-[14px] font-bold text-[#146ef5]">
          Technologies
        </span>
        <h2 className="mt-4 font-heading text-[32px] leading-[1.2] font-bold text-[#111111] sm:text-[42px] lg:text-[44px]">
          Integrating Cutting-Edge Web &amp; App Technologies
        </h2>
        <p className="mx-auto mt-3 max-w-[620px] text-[16px] leading-relaxed text-[#696969]">
          Proven modern frameworks and cloud tools powering products like SHADENZA, GharDilaDo, and custom enterprise platforms.
        </p>
      </div>

      <div className="mt-12 space-y-5">
        <LogoLoop items={TECH_STACK_ROW_1} direction="left" />
        <LogoLoop items={TECH_STACK_ROW_2} direction="right" />
      </div>
    </section>
  );
}
