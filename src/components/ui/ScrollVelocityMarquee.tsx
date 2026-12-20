"use client";

import React from "react";

interface ScrollVelocityMarqueeProps {
  topText?: string;
  bottomText?: string;
}

export function ScrollVelocityMarquee({
  topText = "✦ WEB ✦ APPS ✦ SOFTWARE ✦ SYSTEMS ",
  bottomText = "✦ ROI ✦ CONVERSION ✦ GROWTH ✦ SCALE ",
}: ScrollVelocityMarqueeProps) {
  const repeatedTop = Array(4).fill(topText).join("");
  const repeatedBottom = Array(4).fill(bottomText).join("");

  return (
    <div className="w-full overflow-hidden py-6 select-none">
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee-left flex shrink-0 items-center font-heading text-[36px] leading-none font-extrabold tracking-tight text-[#111111]/90 md:text-[76px]">
          <span>{repeatedTop}</span>
          <span>{repeatedTop}</span>
        </div>
      </div>
      <div className="mt-3 flex whitespace-nowrap">
        <div className="animate-marquee-right flex shrink-0 items-center font-heading text-[36px] leading-none font-extrabold tracking-tight text-[#146ef5] md:text-[76px]">
          <span>{repeatedBottom}</span>
          <span>{repeatedBottom}</span>
        </div>
      </div>
    </div>
  );
}
