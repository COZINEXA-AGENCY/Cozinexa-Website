"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/data/site";

export function BubbleMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed top-5 right-0 left-0 z-[99] px-3 sm:top-8 sm:px-8">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-12 max-w-[1440px] items-center justify-between sm:h-14"
        >
          {/* Floating Left Brand Pill */}
          <Link
            href="/"
            className="pointer-events-auto flex h-12 items-center gap-2.5 rounded-full bg-white px-4 shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-transform duration-200 hover:scale-[1.03] sm:h-14 sm:px-5"
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt="CoziNexa Logo"
              className="h-8 w-8 rounded-full object-cover sm:h-9 sm:w-9"
            />
            <span className="font-heading text-[18px] font-extrabold tracking-tight sm:text-[20px]">
              <span className="text-[#0a1345]">Cozi</span>
              <span className="text-[#6c00ff]">Nexa</span>
            </span>
          </Link>

          {/* Floating Right Circular Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="pointer-events-auto flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-[6px] rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.14)] transition-transform duration-200 hover:scale-105 sm:h-14 sm:w-14"
          >
            <span
              className={`block h-[2.5px] w-6 rounded-full bg-[#111111] transition-transform duration-300 ${
                isOpen ? "translate-y-[4.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2.5px] w-6 rounded-full bg-[#111111] transition-transform duration-300 ${
                isOpen ? "-translate-y-[4.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Full-Screen BubbleMenu Overlay */}
      <div
        className={`fixed inset-0 z-[98] flex items-center justify-center bg-black/45 px-4 pt-24 pb-10 backdrop-blur-[2px] transition-all duration-300 ${
          isOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setIsOpen(false);
        }}
      >
        <div className="mx-auto flex w-full max-w-[1220px] flex-wrap items-center justify-center gap-y-4 sm:gap-y-5">
          {SITE_CONFIG.navLinks.map((item, idx) => {
            const active = pathname === item.href;
            return (
              <div
                key={item.href}
                className="flex w-full justify-center px-2 sm:w-1/2 lg:w-1/3"
              >
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  style={
                    {
                      "--pill-rotate": isOpen ? item.rotation : "0deg",
                      "--pill-hover-bg": item.hoverBg,
                      "--pill-hover-text": item.hoverText,
                      transitionDelay: isOpen ? `${idx * 40}ms` : "0ms",
                      ...(active
                        ? {
                            backgroundColor: item.hoverBg,
                            color: item.hoverText,
                          }
                        : {}),
                    } as React.CSSProperties
                  }
                  className={`cn-bubble-pill flex min-h-[82px] w-full max-w-[390px] items-center justify-center rounded-full px-8 py-6 text-center font-heading text-[28px] font-bold shadow-[0_12px_36px_rgba(0,0,0,0.22)] transition-all duration-300 sm:min-h-[120px] sm:text-[36px] lg:min-h-[140px] lg:text-[44px] ${
                    isOpen ? "opacity-100" : "translate-y-6 scale-90 opacity-0"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
