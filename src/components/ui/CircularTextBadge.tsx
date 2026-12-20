"use client";

import React from "react";

interface CircularTextBadgeProps {
  text?: string;
  centerLabel?: string;
  className?: string;
}

export function CircularTextBadge({
  text = "CUSTOM WEB • MOBILE APPS • SOFTWARE • ",
  centerLabel = "24/7",
  className = "",
}: CircularTextBadgeProps) {
  return (
    <div
      className={`relative flex h-[170px] w-[170px] sm:h-[200px] sm:w-[200px] items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="animate-spin-slow h-full w-full text-white"
        aria-hidden="true"
      >
        <defs>
          <path
            id="cnCirclePath"
            d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-heading text-[13.5px] font-extrabold tracking-[0.22em] uppercase"
        >
          <textPath href="#cnCirclePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
        <span className="font-heading text-[15px] font-extrabold text-[#28f67a]">
          {centerLabel}
        </span>
        <span className="text-[9px] font-semibold tracking-wider text-white/75 uppercase">
          Open
        </span>
      </div>
    </div>
  );
}
