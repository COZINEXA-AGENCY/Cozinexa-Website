"use client";

import React from "react";
import Link from "next/link";

interface StarBorderButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export function StarBorderButton({
  href,
  onClick,
  children,
  className = "",
  target,
  rel,
}: StarBorderButtonProps) {
  const inner = (
    <span className="relative inline-block overflow-hidden rounded-[20px] p-[1.5px] group">
      {/* Animated gradient border sweep matching reference StarBorder */}
      <span
        aria-hidden="true"
        className="animate-star-bottom pointer-events-none absolute -bottom-[10px] -right-[250%] z-0 h-[50%] w-[300%] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, #28f67a 0%, #146ef5 45%, transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="animate-star-top pointer-events-none absolute -top-[10px] -left-[250%] z-0 h-[50%] w-[300%] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, #6c00ff 0%, #146ef5 45%, transparent 70%)",
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5 rounded-[19px] border border-[#222222] bg-[#000000] px-[26px] py-[15px] font-heading text-[16px] font-bold text-white transition-colors duration-300 group-hover:bg-[#0a1345]">
        {children}
      </span>
    </span>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={`inline-block ${className}`}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={`inline-block ${className}`}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`inline-block ${className}`}>
      {inner}
    </button>
  );
}
