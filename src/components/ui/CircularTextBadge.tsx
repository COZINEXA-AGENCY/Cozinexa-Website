"use client";

import React from "react";

interface CircularTextBadgeProps {
  text?: string;
  centerLabel?: string;
  showCenterBadge?: boolean;
  className?: string;
}

export function CircularTextBadge({
  text = "CUSTOM APP * SOFTWARE * SYSTEMS * ",
  centerLabel = "24/7",
  showCenterBadge = false,
  className = "",
}: CircularTextBadgeProps) {
  return (
    <div
      className={`relative flex h-[124px] w-[124px] min-[375px]:h-[142px] min-[375px]:w-[142px] sm:h-[180px] sm:w-[180px] items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="animate-spin-slow h-full w-full text-white"
        aria-hidden="true"
      >
        <defs>
          <path
            id="cnCirclePath"
            d="M 100, 100 m -68, 0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-heading text-[16.5px] font-black tracking-[0.17em] uppercase"
        >
          <textPath href="#cnCirclePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      {showCenterBadge && (
        <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
          <span className="font-heading text-[15px] font-extrabold text-[#28f67a]">
            {centerLabel}
          </span>
          <span className="text-[9px] font-semibold tracking-wider text-white/75 uppercase">
            Open
          </span>
        </div>
      )}
    </div>
  );
}
