"use client";

import React, { useState } from "react";
import { ArrowRight, Layers, Sparkles, ShieldCheck, Zap, Code2, Smartphone } from "lucide-react";

const AGENCY_STACK_CARDS = [
  {
    id: 1,
    tag: "Live Platform",
    title: "SHADENZA Career SaaS",
    subtitle: "Next.js App Router • Dual Student & Org Portals",
    bg: "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)",
    icon: Layers,
  },
  {
    id: 2,
    tag: "Live Marketplace",
    title: "GharDilaDo PropTech",
    subtitle: "React + Supabase + Cloudinary Rental Search",
    bg: "linear-gradient(135deg, #064e3b 0%, #0d9488 100%)",
    icon: ShieldCheck,
  },
  {
    id: 3,
    tag: "Jaipur Studio",
    title: "CoziNexa Engineering",
    subtitle: "Build • Innovate • Grow — Open 24 Hours",
    bg: "linear-gradient(135deg, #0a1345 0%, #6c00ff 100%)",
    icon: Sparkles,
  },
  {
    id: 4,
    tag: "Performance",
    title: "Sub-Second Web Speed",
    subtitle: "Core Web Vitals & Technical SEO Baked In",
    bg: "linear-gradient(135deg, #111827 0%, #146ef5 100%)",
    icon: Zap,
  },
  {
    id: 5,
    tag: "Mobile Suite",
    title: "Android & iOS Apps",
    subtitle: "Smooth Cross-Platform Experiences",
    bg: "linear-gradient(135deg, #312e81 0%, #7c3aed 100%)",
    icon: Smartphone,
  },
  {
    id: 6,
    tag: "Custom Systems",
    title: "Tailored CRM & ERP",
    subtitle: "Automated Pipelines, Billing & Role Controls",
    bg: "linear-gradient(135deg, #1e293b 0%, #0ea5e9 100%)",
    icon: Code2,
  },
];

export function DraggableCardStack() {
  const [cards, setCards] = useState(AGENCY_STACK_CARDS);

  const cycleTopCard = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <div className="relative mx-auto flex h-[360px] w-full max-w-[380px] items-center justify-center sm:h-[400px] sm:max-w-[400px]">
      {cards
        .slice(0, 4)
        .reverse()
        .map((card, reverseIdx, arr) => {
          const stackPos = arr.length - 1 - reverseIdx; // 0 = front
          const rotations = [0, -5, 6, -9];
          const offsetsX = [0, -10, 12, -16];
          const offsetsY = [0, 8, 16, 22];
          const Icon = card.icon;

          return (
            <button
              key={card.id}
              type="button"
              onClick={cycleTopCard}
              aria-label={`Cycle card: ${card.title}`}
              className="absolute inset-0 m-auto flex h-[310px] w-[300px] cursor-pointer flex-col justify-between rounded-[20px] border-[4.5px] border-white p-7 text-left text-white shadow-[0_20px_50px_rgba(17,24,39,0.18)] transition-all duration-500 ease-out hover:scale-[1.02] sm:h-[345px] sm:w-[345px]"
              style={{
                background: card.bg,
                transform: `translate(${offsetsX[stackPos]}px, ${offsetsY[stackPos]}px) rotate(${rotations[stackPos]}deg)`,
                zIndex: 10 - stackPos,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm">
                  {card.tag}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div>
                <h3 className="font-heading text-[24px] leading-snug font-bold">
                  {card.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                  {card.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[12px] font-semibold text-white/80">
                <span>Click to view next card</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          );
        })}
    </div>
  );
}
