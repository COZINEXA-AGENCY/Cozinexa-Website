"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function MainFooter({ hasOverlap = true }: { hasOverlap?: boolean }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`relative z-[1] bg-[#111111] text-white ${
        hasOverlap ? "pt-[180px] sm:pt-[220px]" : "pt-24"
      }`}
    >
      {/* Subtle geometric radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-25"
        style={{
          background:
            "radial-gradient(circle at 50% 100%, rgba(20, 110, 245, 0.35), transparent 65%)",
        }}
      />

      <div className="container-1290 relative pb-14">
        {/* Top 4-Column Widget Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand + Tagline + Social */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt="CoziNexa"
                className="h-14 w-14 rounded-full border-2 border-white/20 object-cover"
              />
              <div>
                <div className="font-heading text-[28px] leading-none font-extrabold">
                  <span className="text-white">Cozi</span>
                  <span className="text-[#a78bfa]">Nexa</span>
                </div>
                <p className="mt-1 text-[12px] font-semibold tracking-[0.2em] text-[#28f67a] uppercase">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
              Engineering fast, high-converting websites, mobile apps, and custom
              software systems from Jaipur for ambitious brands worldwide.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CoziNexa Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CoziNexa WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#28f67a] hover:bg-[#28f67a] hover:text-[#111111]"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email CoziNexa"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Contact Us */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-[20px] font-bold text-white">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-4 text-[15px] text-white/75">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#146ef5]" />
                <a
                  href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.phoneDisplay} (Call & WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#146ef5]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#146ef5]" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#28f67a]" />
                <span className="font-semibold text-[#28f67a]">
                  {SITE_CONFIG.workingHours}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[20px] font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] text-white/75">
              {SITE_CONFIG.quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#28f67a]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[20px] font-bold text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] text-white/75">
              {SITE_CONFIG.serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#28f67a]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Specialty Solutions Band */}
        <div className="mt-12 border-t border-white/10 pt-7">
          <h4 className="font-heading text-[14px] font-bold tracking-wider text-white/50 uppercase">
            Solutions & Packages
          </h4>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/70">
            {SITE_CONFIG.packageLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Service Areas Band */}
        <div className="mt-7 border-t border-white/10 pt-7">
          <h4 className="font-heading text-[14px] font-bold tracking-wider text-white/50 uppercase">
            Areas We Serve
          </h4>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-white/65">
            {SITE_CONFIG.serviceAreas.map((area) => (
              <span key={area} className="after:ml-4 after:text-white/25 after:content-['•'] last:after:content-none">
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Centered Scroll-to-Top */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-[14px] text-white/65 md:flex-row">
          <p>
            Copyright &copy; {new Date().getFullYear()} {SITE_CONFIG.name}, all rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex h-[54px] w-[54px] cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] shadow-lg transition hover:-translate-y-1 hover:bg-[#28f67a]"
          >
            <ArrowUp className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
