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
    <section id="chapters" className="rail-section px-5 py-24 sm:px-10 sm:py-32">
      <div className="max-w-3xl mb-16">
        <h2 className="display-wide text-4xl sm:text-5xl lg:text-[3.2rem] text-[var(--ink)] mb-5">
          {dict.title}
        </h2>
        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-[58ch]">
          {dict.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left Interactive Chapters (Stronger active state, zero decorative numbering) */}
        <div className="lg:col-span-5 divide-y divide-dashed divide-[var(--line)] border-t border-b border-dashed border-[var(--line)]">
          {dict.items.map((item, idx) => {
            const isSelected = idx === active;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className={`py-7 transition-[background-color,color] duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--jade-deep)] text-white -mx-5 px-5 sm:-mx-6 sm:px-6"
                    : "hover:bg-[var(--surface)]/60"
                }`}
              >
                <h3
                  className={`text-xl font-black tracking-tight mb-2.5 ${
                    isSelected ? "text-white" : "text-[var(--ink)]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-base leading-relaxed mb-4 ${
                    isSelected ? "text-[var(--jade-tint)]" : "text-[var(--muted)]"
                  }`}
                >
                  {item.summary}
                </p>

                <ul
                  className={`space-y-1.5 text-sm ${
                    isSelected ? "text-white/90" : "text-[var(--ink)]"
                  }`}
                >
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                          isSelected ? "bg-white" : "bg-[var(--jade)]"
                        }`}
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
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface)] shadow-[0_28px_64px_-24px_rgba(7,56,42,0.22)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={mediaUrl(current.image)}
                alt={current.title}
                initial={{ opacity: 0.2, scale: 1.025 }}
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
