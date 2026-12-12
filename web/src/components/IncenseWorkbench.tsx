"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary, Locale } from "@/lib/i18n";

interface IncenseWorkbenchProps {
  locale: Locale;
  dict: Dictionary["incense"];
}

export function IncenseWorkbench({ locale, dict }: IncenseWorkbenchProps) {
  const [active, setActive] = useState(0);
  const current = dict.steps[active];
  const progress = ((active + 1) / dict.steps.length) * 100;

  return (
    <section
      id="incense"
      className="rail-section bg-[var(--jade-deep)] text-white px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="display-wide text-4xl sm:text-5xl text-white mb-5">
            {dict.title}
          </h2>
          <p className="text-base sm:text-lg text-[var(--jade-tint)] leading-relaxed mb-10 max-w-[44ch]">
            {dict.intro}
          </p>

          <Link
            href={`/${locale}/affinity`}
            className="btn-step inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-sm font-bold text-[var(--jade-deep)] hover:bg-[var(--surface)]"
          >
            {dict.affinityCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* High-Contrast Dark Architectural Ritual Workbench */}
        <div className="lg:col-span-7 border border-white/15 bg-white/[0.04]">
          {/* Segmented Step Bar */}
          <div
            role="tablist"
            aria-label="Seal incense ritual steps"
            className="grid grid-cols-5 border-b border-dashed border-white/15"
          >
            {dict.steps.map((step, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={step.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(idx)}
                  className={`relative py-4 text-center text-sm font-semibold transition-[color,background-color] duration-150 cursor-pointer ${
                    selected
                      ? "bg-white/10 text-white"
                      : "text-[var(--jade-tint)]/70 hover:text-white"
                  }`}
                >
                  <span className="block text-xs opacity-65 mb-0.5">0{idx + 1}</span>
                  <span>{step.name}</span>
                  {selected && (
                    <motion.span
                      layoutId="workbench-step-bar"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-white"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Step Detail with Oversized Architectural Step Numeral */}
          <div className="p-7 sm:p-12">
            <div className="mb-8 h-[2px] w-full bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-white"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8"
                >
                  <span
                    className="text-5xl sm:text-6xl font-black tracking-tighter text-white/25 shrink-0 select-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    0{active + 1}
                  </span>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight">
                      {current.name}
                    </div>
                    <p className="text-base sm:text-lg text-[var(--jade-tint)] leading-relaxed max-w-[48ch]">
                      {current.desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
