"use client";

import React from "react";

interface TechLogoItem {
  id: string;
  label: string;
  renderIcon: () => React.ReactNode;
}

const HERO_TECH_LOGOS: TechLogoItem[] = [
  {
    id: "wordpress",
    label: "WordPress",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="none" stroke="#1E8CBE" strokeWidth="2.4" />
        <path
          fill="#1E8CBE"
          d="M6.4 24c0 7 4.1 13 10 15.8L7.9 16.5A17.4 17.4 0 0 0 6.4 24Zm29.5-.9c0-2.2-.8-3.7-1.4-4.8-.9-1.4-1.7-2.6-1.7-4 0-1.6 1.2-3 2.9-3h.2A17.6 17.6 0 0 0 24 6.4c-6.1 0-11.5 3.1-14.7 7.9l1.2.1c1.9 0 4.9-.2 4.9-.2 1-.1 1.1 1.4.1 1.5 0 0-1 .1-2.1.2l6.7 19.9 4-12.1-2.9-7.8c-1-.1-1.9-.2-1.9-.2-1-.1-.9-1.6.1-1.5 0 0 3 .2 4.8.2 1.9 0 4.9-.2 4.9-.2 1-.1 1.1 1.4.1 1.5 0 0-1 .1-2.1.2l6.6 19.8 1.9-6.1c.8-2.6 1.4-4.5 1.4-6.5ZM24.3 25.5l-5.5 16c1.6.5 3.4.7 5.2.7 2.1 0 4.2-.4 6.1-1.1l-.1-.4-5.7-15.2Zm15.1-9.9c.1.6.1 1.2.1 1.9 0 1.9-.3 4-1.4 6.7l-5.6 16.3A17.6 17.6 0 0 0 41.6 24c0-3-.8-5.9-2.2-8.4Z"
        />
      </svg>
    ),
  },
  {
    id: "react",
    label: "React",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
        <circle cx="24" cy="24" r="3.6" fill="#00D8FF" />
        <g fill="none" stroke="#00D8FF" strokeWidth="2.2">
          <ellipse cx="24" cy="24" rx="19" ry="7.3" />
          <ellipse cx="24" cy="24" rx="19" ry="7.3" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="19" ry="7.3" transform="rotate(120 24 24)" />
        </g>
      </svg>
    ),
  },
  {
    id: "html5",
    label: "HTML5",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
        <path fill="#E34F26" d="M8.5 5h31l-2.8 32L24 41.5 11.3 37z" />
        <path fill="#EF652A" d="M24 7.7v31l10.3-2.9L36.7 7.7z" />
        <path
          fill="#EBEBEB"
          d="M24 19.6h-5.2l-.4-4.1H24v-4H14l.1 1.1 1 11.1H24v-4.1Zm0 10.7-.1.1-4.5-1.2-.3-3.2h-4l.5 6.4 8.3 2.3.1-.1v-4.3Z"
        />
        <path
          fill="#FFFFFF"
          d="M24 19.6v4.1h4.8l-.5 5.2-4.3 1.2v4.3l8.3-2.3.1-.7.9-10.7.1-1.1H24Zm0-8.1v4h9.7l.1-.9.2-2 .1-1.1H24Z"
        />
      </svg>
    ),
  },
  {
    id: "woocommerce",
    label: "WooCommerce",
    renderIcon: () => (
      <svg viewBox="0 0 64 46" className="h-10 w-auto sm:h-11" aria-hidden="true">
        <path
          fill="#7F54B3"
          d="M6 4h52a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H39.5L35 42.5a1 1 0 0 1-1.8-.6V36H6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z"
        />
        {/* Crisp stylized Woo lettering */}
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 13.5l3.2 13 3.8-9.5 3.8 9.5 3.2-13"
        />
        <ellipse
          cx="34.5"
          cy="21.5"
          rx="5.2"
          ry="5.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          transform="rotate(-8 34.5 21.5)"
        />
        <ellipse
          cx="49"
          cy="21.5"
          rx="5.2"
          ry="5.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          transform="rotate(-8 49 21.5)"
        />
      </svg>
    ),
  },
];

export function HeroTechLogos() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
      {HERO_TECH_LOGOS.map((tech) => (
        <div
          key={tech.id}
          title={tech.label}
          aria-label={tech.label}
          className="flex items-center justify-center transition-transform duration-300 hover:scale-110"
        >
          {tech.renderIcon()}
        </div>
      ))}
    </div>
  );
}
