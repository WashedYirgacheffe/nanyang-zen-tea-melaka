"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/config";

interface IncenseStepperProps {
  locale: Locale;
  dict: Dictionary["incense"];
}

export function IncenseStepper({ locale, dict }: IncenseStepperProps) {
  const [active, setActive] = useState(0);
  const current = dict.steps[active];

  return (
    <section id="incense" className="bg-[var(--surface)] hairline-y">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Content + Interactive 5-Step Seal Incense Selector */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2 className="display-wide text-3xl sm:text-4xl lg:text-[2.6rem] text-[var(--ink)] mb-5 max-w-[94%]">
              {dict.title}
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed max-w-[60ch] mb-9">
              {dict.intro}
            </p>

            {/* Non-button underline segmented step selector */}
            <div
              role="tablist"
              aria-label="Seal incense steps"
              className="flex items-center gap-6 border-b border-[var(--line)] overflow-x-auto pb-0.5"
            >
              {dict.steps.map((step, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={step.name}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActive(idx)}
                    className={`relative pb-3 text-sm font-semibold whitespace-nowrap transition-[color] duration-200 cursor-pointer ${
                      isSelected ? "text-[var(--jade)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="mr-1.5 opacity-60">{idx + 1}.</span>
                    {step.name}
                    {isSelected && (
                      <motion.span
                        layoutId="incense-tab-underline"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--jade)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[84px] py-5 border-b border-[var(--line)]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base text-[var(--ink)] leading-relaxed max-w-[58ch]"
                >
                  {current.desc}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Family & Free Offering Highlights */}
            <div className="divide-y divide-[var(--line)] mt-2">
              {dict.highlights.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="text-base font-bold text-[var(--ink)] mb-1.5">{item.title}</h3>
                  <p className="text-base text-[var(--muted)] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={`/${locale}/affinity`}
                className="inline-flex items-center gap-2.5 bg-[var(--jade)] text-white px-6 py-3.5 text-sm font-semibold transition-[background-color,transform] duration-200 hover:bg-[var(--jade-deep)] active:scale-[0.99]"
              >
                {dict.affinityCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Monograph Photo */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="aspect-[4/3] w-full overflow-hidden bg-white">
              <img
                src={mediaUrl("/images/incense_ceremony.jpg")}
                alt={dict.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
