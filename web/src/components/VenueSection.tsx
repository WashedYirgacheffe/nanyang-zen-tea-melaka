"use client";

import { useState } from "react";
import { Check, Copy, MapPin, MessageCircle } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SITE_CONFIG, buildWhatsAppUrl, mediaUrl } from "@/lib/config";

interface VenueSectionProps {
  locale: Locale;
  dict: Dictionary["venue"];
}

export function VenueSection({ locale, dict }: VenueSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.address.grabCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappMsg =
    locale === "zh"
      ? "您好，请问南洋禅茶文化传承中心（马六甲鸡场街）的具体位置与今日公益开放时间？"
      : "Hello, could you share directions and today's free open hours for Nanyang Zen Tea & Incense Heritage Center in Melaka?";

  return (
    <section id="venue" className="rail-section px-5 py-20 sm:px-10 sm:py-28">
      <div className="max-w-2xl mb-12">
        <h2 className="display-wide text-3xl sm:text-4xl lg:text-[2.6rem] text-[var(--ink)] mb-4">
          {dict.title}
        </h2>
        <p className="text-base text-[var(--muted)] leading-relaxed max-w-[60ch]">
          {dict.intro}
        </p>
      </div>

      {/* Equal-Edge Asymmetric Uncaptioned Gallery (Rule 1: zero captions under images) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 mb-12">
        <div className="group lg:col-span-7 aspect-[16/11] overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
          <img
            src={mediaUrl("/images/venue_facade.jpg")}
            alt="Melaka Jonker Street emerald corner heritage shophouse"
            className="photo-zoom h-full w-full object-cover"
          />
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="group aspect-[16/9] overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
            <img
              src={mediaUrl("/images/cheng_hoon_teng.jpg")}
              alt="Cheng Hoon Teng Temple Melaka"
              className="photo-zoom h-full w-full object-cover"
            />
          </div>
          <div className="group aspect-[16/9] overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
            <img
              src={mediaUrl("/images/zen_space_interior.jpg")}
              alt="Second floor Nanyang Zen sanctuary interior"
              className="photo-zoom h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Walking Circle + Arrival Tools */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pt-10 border-t border-dashed border-[var(--line)]">
        <div className="lg:col-span-6">
          <h3 className="text-base font-bold text-[var(--ink)] mb-4">
            {dict.walkingTitle}
          </h3>
          <ul className="divide-y divide-dashed divide-[var(--line)] border-t border-b border-dashed border-[var(--line)]">
            {dict.walkingItems.map((item, idx) => (
              <li
                key={item.place}
                className="flex items-center justify-between gap-4 py-4 text-base"
              >
                <span className="font-medium text-[var(--ink)]">{item.place}</span>
                <span
                  className={`shrink-0 text-sm ${
                    idx === 0 ? "font-bold text-[var(--jade)]" : "text-[var(--muted)]"
                  }`}
                >
                  {item.distance}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[var(--ink)] mb-4">
              {dict.toolsTitle}
            </h3>
            <p className="text-base text-[var(--ink)] mb-2.5">
              {SITE_CONFIG.address[locale]}
            </p>
            <p className="text-sm text-[var(--muted)] mb-2.5">
              <strong className="text-[var(--ink)]">{dict.hoursLabel}：</strong>
              {SITE_CONFIG.hours[locale]}
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
              {dict.parkingNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-dashed border-[var(--line)]">
            <a
              href={SITE_CONFIG.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-step inline-flex h-11 items-center gap-2 bg-[var(--jade)] px-5 text-sm font-semibold text-white hover:bg-[var(--jade-deep)]"
            >
              <MapPin className="h-4 w-4" />
              {dict.openMaps}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-[var(--ink)] transition-[color] duration-150 hover:text-[var(--jade)] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[var(--jade)]" /> : <Copy className="h-4 w-4" />}
              {copied ? dict.copiedGrab : dict.copyGrab}
            </button>

            <a
              href={buildWhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-[var(--ink)] transition-[color] duration-150 hover:text-[var(--jade)]"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.whatsappAsk}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
