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
      className="rail-section bg-[var(--surface)]/55 px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="display-wide text-3xl sm:text-4xl text-[var(--ink)] mb-4">
            {dict.title}
          </h2>
          <p className="text-base text-[var(--muted)] leading-relaxed mb-8 max-w-[46ch]">
            {dict.intro}
          </p>

          <Link
            href={`/${locale}/affinity`}
            className="btn-step inline-flex h-11 items-center gap-2 bg-[var(--jade)] px-6 text-sm font-semibold text-white hover:bg-[var(--jade-deep)]"
          >
            {dict.affinityCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Architectural Step Workbench */}
        <div className="lg:col-span-7 border border-[var(--line)] bg-white">
          {/* Segmented Step Bar */}
          <div
            role="tablist"
            aria-label="Seal incense ritual steps"
            className="grid grid-cols-5 border-b border-dashed border-[var(--line)]"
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
                      ? "bg-[var(--surface)]/70 text-[var(--jade)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span className="block text-xs opacity-60 mb-0.5">0{idx + 1}</span>
                  <span>{step.name}</span>
                  {selected && (
                    <motion.span
                      layoutId="workbench-step-bar"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--jade)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Step Detail + Minimalist Progress Line */}
          <div className="p-6 sm:p-10">
            <div className="mb-6 h-[2px] w-full bg-[var(--line)] overflow-hidden">
              <motion.div
                className="h-full bg-[var(--jade)]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="min-h-[112px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-2xl font-bold text-[var(--ink)] mb-3">
                    {current.name}
                  </div>
                  <p className="text-base text-[var(--muted)] leading-relaxed max-w-[54ch]">
                    {current.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
