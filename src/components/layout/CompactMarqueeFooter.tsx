"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function CompactMarqueeFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111111] text-white">
      {/* Giant Get In Touch Marquee Top Band */}
      <div className="overflow-hidden border-b border-white/10 py-6">
        <Link href="/contact" className="block">
          <div className="animate-marquee-fast flex w-max items-center whitespace-nowrap font-heading text-[48px] leading-none font-extrabold tracking-tight text-white/90 sm:text-[72px]">
            {Array(6)
              .fill("Get In Touch _ Let's Build Together _ ")
              .map((txt, i) => (
                <span key={i} className="mr-6">
                  {txt}
                </span>
              ))}
          </div>
        </Link>
      </div>

      <div className="container-1290 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt="CoziNexa"
                className="h-12 w-12 rounded-full border border-white/20 object-cover"
              />
              <div>
                <div className="font-heading text-[24px] font-extrabold">
                  Cozi<span className="text-[#a78bfa]">Nexa</span>
                </div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#28f67a] uppercase">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-[15px] text-white/70">
              {SITE_CONFIG.location} • {SITE_CONFIG.workingHours}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:bg-[#146ef5]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:bg-[#28f67a] hover:text-[#111111]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3 text-[15px] text-white/75">
            <h3 className="font-heading text-[18px] font-bold text-white">Direct Contact</h3>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#146ef5]" />
              <a href={`tel:+91${SITE_CONFIG.phoneRaw}`}>{SITE_CONFIG.phoneDisplay}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#146ef5]" />
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#146ef5]" />
              <span>{SITE_CONFIG.location}</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[15px] text-white/75">
            <h3 className="font-heading text-[18px] font-bold text-white">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              {SITE_CONFIG.quickLinks.map((link) => (
                <Link key={link.label} href={link.href} className="hover:text-[#28f67a]">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[14px] text-white/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] transition hover:bg-[#28f67a]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
