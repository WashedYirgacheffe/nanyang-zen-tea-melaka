"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n";
import { mediaUrl } from "@/lib/config";

interface PhotoChaptersProps {
  dict: Dictionary["chapters"];
}

export function PhotoChapters({ dict }: PhotoChaptersProps) {
  const [active, setActive] = useState(0);
  const current = dict.items[active];

  return (
    <section id="chapters" className="rail-section px-5 py-20 sm:px-10 sm:py-28">
      <div className="max-w-2xl mb-14">
        <h2 className="display-wide text-3xl sm:text-4xl lg:text-[2.6rem] text-[var(--ink)] mb-4">
          {dict.title}
        </h2>
        <p className="text-base text-[var(--muted)] leading-relaxed max-w-[58ch]">
          {dict.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left Interactive Chapters */}
        <div className="lg:col-span-5 divide-y divide-dashed divide-[var(--line)] border-t border-b border-dashed border-[var(--line)]">
          {dict.items.map((item, idx) => {
            const isSelected = idx === active;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className={`py-6 transition-[background-color] duration-200 cursor-pointer ${
                  isSelected ? "bg-[var(--surface)]/70 -mx-4 px-4" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3
                    className={`text-lg font-bold transition-[color] duration-150 ${
                      isSelected ? "text-[var(--jade)]" : "text-[var(--ink)]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-[var(--muted)]">
                    0{idx + 1} / 0{dict.items.length}
                  </span>
                </div>

                <p className="text-base text-[var(--muted)] leading-relaxed mb-4">
                  {item.summary}
                </p>

                <ul className="space-y-1.5 text-sm text-[var(--ink)]">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--jade)]"
                      />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Right Sticky High-Res Uncaptioned Monograph Photograph */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={mediaUrl(current.image)}
                alt={current.title}
                initial={{ opacity: 0.2, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
