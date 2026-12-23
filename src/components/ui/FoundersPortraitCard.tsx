import React from "react";

interface FoundersPortraitCardProps {
  badgeRight?: string;
  className?: string;
  roundedClass?: string;
  borderClass?: string;
}

export function FoundersPortraitCard({
  badgeRight,
  className = "",
  roundedClass = "rounded-[12px]",
  borderClass = "border border-white/15",
}: FoundersPortraitCardProps) {
  return (
    <div
      className={`group overflow-hidden bg-[#0a1345] shadow-2xl ${roundedClass} ${borderClass} ${className}`}
    >
      {/* Cropped top 78% keeps both portraits, suits & folded arms cleanly above legacy boxes */}
      <div className="relative aspect-[1312/935] w-full overflow-hidden bg-[#eef2f8]">
        <img
          src="/images/founders.jpg"
          alt="Arvind Singh Hada and Chandrabhan Singh Solanki — Co-Founders of CoziNexa"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#070d26]/75 to-transparent"
        />
      </div>

      {/* Unified Single Co-Founders Glass Banner */}
      <div className="relative border-t border-white/15 bg-gradient-to-r from-[#070d26] via-[#0d194d] to-[#070d26] px-4 py-3.5 text-center text-white sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[#28f67a]/35 bg-[#28f67a]/15 px-3 py-0.5 font-heading text-[10px] font-extrabold tracking-[0.16em] text-[#28f67a] uppercase sm:text-[11px]">
            Co-Founders • CoziNexa
          </span>
          {badgeRight && (
            <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 font-heading text-[10px] font-bold text-white/90 sm:text-[11px]">
              {badgeRight}
            </span>
          )}
        </div>

        <div className="mt-2 font-heading text-[16px] leading-snug font-extrabold tracking-tight text-white sm:text-[19px]">
          Arvind Singh Hada <span className="font-semibold text-[#60a5fa]">&amp;</span> Chandrabhan Singh Solanki
        </div>

        <p className="mt-0.5 text-[11px] font-medium text-white/70 sm:text-[12px]">
          Agency Leadership, Technology &amp; Digital Solutions
        </p>
      </div>
    </div>
  );
}
