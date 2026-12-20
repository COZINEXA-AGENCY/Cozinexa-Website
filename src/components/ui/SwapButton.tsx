"use client";

import React from "react";
import Link from "next/link";

interface SwapButtonProps {
  label: string;
  hoverLabel?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  variant?: "white-green" | "yellow-dark" | "blue-green" | "black-blue";
  className?: string;
  disabled?: boolean;
  target?: string;
}

export function SwapButton({
  label,
  hoverLabel,
  href,
  type = "button",
  onClick,
  variant = "white-green",
  className = "",
  disabled = false,
  target,
}: SwapButtonProps) {
  const variantClasses: Record<string, string> = {
    "white-green":
      "bg-white text-[#111111] hover:bg-[#28f67a] hover:text-[#111111]",
    "yellow-dark":
      "bg-[#ffd043] text-[#111111] hover:bg-[#111111] hover:text-white",
    "blue-green":
      "bg-[#146ef5] text-white hover:bg-[#28f67a] hover:text-[#111111]",
    "black-blue":
      "bg-[#111111] text-white hover:bg-[#146ef5] hover:text-white",
  };

  const baseClasses = `cn-swap-btn rounded-[7px] px-8 py-3 font-heading text-[16px] font-bold ${variantClasses[variant]} ${className}`;
  const content = (
    <>
      <span className="cn-swap-text">{label}</span>
      <span className="cn-swap-hover" aria-hidden="true">
        {hoverLabel ?? label}
      </span>
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {content}
    </button>
  );
}
