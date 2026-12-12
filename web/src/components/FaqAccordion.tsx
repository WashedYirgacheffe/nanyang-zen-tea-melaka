"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n";

interface FaqAccordionProps {
  dict: Dictionary["faq"];
}

export function FaqAccordion({ dict }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="rail-section px-5 py-20 sm:px-10 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display-wide text-3xl sm:text-4xl text-[var(--ink)]">
            {dict.title}
          </h2>
        </div>

        <div className="lg:col-span-8 divide-y divide-dashed divide-[var(--line)] border-t border-b border-dashed border-[var(--line)]">
          {dict.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-bold text-[var(--ink)] transition-[color] duration-150 hover:text-[var(--jade)] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="shrink-0 text-[var(--muted)]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-base text-[var(--muted)] leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
