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
      className="px-5 pt-28 pb-10 sm:px-10 sm:pt-36 sm:pb-16"
    >
      {/* Centered Monumental Headline (LeiBox spatial rhythm + wide bold sans) */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="display-wide-center text-4xl sm:text-6xl lg:text-[4.25rem] text-[var(--ink)] mb-6">
          {dict.headlineLine1}
          <br />
          {dict.headlineLine2}
        </h1>

        <p className="mx-auto max-w-[52ch] text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-9">
          {dict.subline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-12 sm:mb-16">
          <a
            href="#book"
            className="btn-step inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--jade)] px-7 text-sm font-semibold text-white hover:bg-[var(--jade-deep)]"
          >
            {dict.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href={`/${locale}/affinity`}
            className="inline-flex h-12 items-center text-sm font-semibold text-[var(--ink)] underline-offset-4 transition-[color] duration-150 hover:text-[var(--jade)] hover:underline"
          >
            {dict.secondaryLink}
          </Link>
        </div>
      </div>

      {/* Framed Architectural Sanctuary Stage (Zero captions under photo) */}
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-2 sm:p-3">
          {/* Interactive View Switcher Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-dashed border-[var(--line)] bg-white px-4 py-3">
            <div
              role="tablist"
              aria-label="Sanctuary views"
              className="flex items-center gap-5 overflow-x-auto"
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
                        ? "text-[var(--jade)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {view.label}
                    {selected && (
                      <motion.span
                        layoutId="hero-stage-underline"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-[var(--jade)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-xs font-medium text-[var(--muted)]">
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
                initial={{ opacity: 0.25, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
