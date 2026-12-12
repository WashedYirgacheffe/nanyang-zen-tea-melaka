"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary, Locale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/config";

interface HeroStageProps {
  locale: Locale;
  dict: Dictionary["hero"];
}

export function HeroStage({ locale, dict }: HeroStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = dict.stageViews[activeIdx];

  return (
    <section
      data-enter=""
      className="px-5 pt-28 pb-12 sm:px-10 sm:pt-36 sm:pb-20"
    >
      {/* Monumental Centered Display Typography (Bolder scale, quieted support copy) */}
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="display-wide-center text-5xl sm:text-7xl lg:text-[5.4rem] text-[var(--ink)] mb-7">
          {dict.headlineLine1}
          <br />
          {dict.headlineLine2}
        </h1>

        <p className="mx-auto max-w-[48ch] text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-10">
          {dict.subline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-14 sm:mb-20">
          <a
            href="#book"
            className="btn-step inline-flex h-13 items-center gap-2.5 rounded-full bg-[var(--jade)] px-8 text-sm font-bold text-white hover:bg-[var(--jade-deep)]"
          >
            {dict.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href={`/${locale}/affinity`}
            className="inline-flex h-13 items-center text-sm font-bold text-[var(--ink)] transition-[color] duration-150 hover:text-[var(--jade)] hover:underline"
          >
            {dict.secondaryLink}
          </Link>
        </div>
      </div>

      {/* High-Contrast Deep-Emerald Framed Architectural Sanctuary Stage */}
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden bg-[var(--jade-deep)] p-2 sm:p-3 shadow-[0_32px_70px_-24px_rgba(7,56,42,0.32)]">
          {/* Dark Architectural View Switcher Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3.5">
            <div
              role="tablist"
              aria-label="Sanctuary views"
              className="flex items-center gap-6 overflow-x-auto"
            >
              {dict.stageViews.map((view, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={view.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative pb-1 text-sm font-semibold whitespace-nowrap transition-[color] duration-150 cursor-pointer ${
                      selected
                        ? "text-white"
                        : "text-[var(--jade-tint)]/70 hover:text-white"
                    }`}
                  >
                    {view.label}
                    {selected && (
                      <motion.span
                        layoutId="hero-stage-underline"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 -bottom-[15px] h-[2px] bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-xs font-medium text-[var(--jade-tint)]/80">
              Melaka · Jonker Street
            </span>
          </div>

          {/* Wide Architectural Photograph Frame */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--jade-deep)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.key}
                src={mediaUrl(current.image)}
                alt={current.label}
                initial={{ opacity: 0.2, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
