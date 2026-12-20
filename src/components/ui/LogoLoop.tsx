"use client";

import React from "react";

interface TechItem {
  name: string;
  color: string;
  short: string;
}

interface LogoLoopProps {
  items: TechItem[];
  direction?: "left" | "right";
}

export function LogoLoop({ items, direction = "left" }: LogoLoopProps) {
  const doubled = [...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div
        className={`flex w-max items-center gap-10 md:gap-12 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {doubled.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex h-[54px] shrink-0 items-center gap-3 rounded-full border border-[#031be1]/10 bg-white px-5 shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
              style={{ backgroundColor: item.color }}
            >
              {item.short}
            </span>
            <span className="font-heading text-[15px] font-bold text-[#111111]">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
