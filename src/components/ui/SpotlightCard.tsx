"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  variant?: "dark" | "light";
  spotlightColor?: string;
  indexLabel?: string;
  className?: string;
}

/**
 * Reusable premium container with cursor-tracking radial spotlight glow,
 * subtle hover lift, top gradient accent reveal, and optional index watermark.
 */
export function SpotlightCard({
  children,
  variant = "dark",
  spotlightColor = "rgba(20, 110, 245, 0.24)",
  indexLabel,
  className = "",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isDark = variant === "dark";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-[20px] transition-all duration-300 hover:-translate-y-1.5 ${
        isDark
          ? "border border-white/12 bg-[rgba(15,15,25,0.78)] text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:border-white/25"
          : "border border-[#031be1]/10 bg-white text-[#111111] shadow-[0_8px_28px_rgba(17,24,39,0.04)] hover:border-[#146ef5]/35 hover:shadow-[0_20px_44px_rgba(20,110,245,0.1)]"
      } ${className}`}
    >
      {/* Top gradient accent reveal on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "linear-gradient(90deg, #146ef5 0%, #28f67a 50%, #6c00ff 100%)",
        }}
      />

      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />

      {/* Optional subtle watermark index */}
      {indexLabel && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-5 right-6 font-heading text-[40px] leading-none font-extrabold select-none transition-colors duration-300 ${
            isDark
              ? "text-white/[0.06] group-hover:text-white/[0.14]"
              : "text-[#146ef5]/[0.07] group-hover:text-[#146ef5]/[0.16]"
          }`}
        >
          {indexLabel}
        </span>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

