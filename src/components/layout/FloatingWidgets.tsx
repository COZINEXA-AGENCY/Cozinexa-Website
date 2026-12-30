"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Sparkles, X, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { trackMetaEvent } from "@/components/analytics/MetaPixel";

const PROMPTS = [
  "Want a quick quote?",
  "Talk to CoziNexa support",
  "Open 24/7 — Start a project!",
];

export function FloatingWidgets() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    trackMetaEvent("Contact", { content_name: "WhatsApp Quick Quote" });
    const text = quickMsg.trim() || "Hi CoziNexa, I want a quote for my project.";
    window.open(
      `https://wa.me/91${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setQuickMsg("");
    setChatOpen(false);
  };

  return (
    <div className="fixed right-4 bottom-4 z-[90] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Mini Quick-Quote Popup */}
      {chatOpen && (
        <div className="w-[300px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#146ef5] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src={SITE_CONFIG.logoPath}
                alt="CoziNexa"
                className="h-8 w-8 rounded-full border border-white/40 object-cover"
              />
              <div>
                <p className="font-heading text-[14px] font-bold">CoziNexa Assistant</p>
                <p className="text-[11px] text-white/85">Jaipur • Open 24 Hours</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat helper"
              className="rounded-full p-1 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleQuickWhatsApp} className="p-4">
            <p className="text-[13px] leading-snug text-[#4b5563]">
              Send your requirement directly to our WhatsApp ({SITE_CONFIG.phoneDisplay}) for a quick estimate.
            </p>
            <textarea
              rows={3}
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              placeholder="Tell us about your website, app, or software idea..."
              className="mt-3 w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-[#111111] outline-none focus:border-[#146ef5]"
            />
            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-2.5 font-heading text-[14px] font-bold text-white transition hover:brightness-95"
            >
              <Send className="h-4 w-4" />
              Chat on WhatsApp
            </button>
          </form>
        </div>
      )}

      {/* Animated Prompt Pill + Support Button */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="hidden cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-[#111111] shadow-lg transition hover:border-[#146ef5] sm:flex"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#146ef5]" />
          <span>{PROMPTS[promptIndex]}</span>
        </button>

        {/* Direct WhatsApp 60x60 FAB */}
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackMetaEvent("Contact", { content_name: "WhatsApp Floating FAB" })}
          aria-label="Chat on WhatsApp"
          className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 sm:h-[60px] sm:w-[60px]"
        >
          <MessageCircle className="h-7 w-7 fill-white text-[#25d366]" />
        </a>
      </div>
    </div>
  );
}
