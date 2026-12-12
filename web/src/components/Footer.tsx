import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
  dict: Dictionary["footer"];
  closing: Dictionary["closing"];
  nav: Dictionary["nav"];
}

export function Footer({ locale, dict, closing, nav }: FooterProps) {
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  return (
    <div className="px-2.5 pb-2.5 pt-4 bg-white">
      <footer className="mx-auto max-w-[90rem] rounded-2xl bg-[var(--jade-deep)] text-white px-6 py-20 sm:px-14 sm:py-24">
        {/* Centered Monumental Closing Statement (inspired by leibox.pantoria.cn dark closing slab) */}
        <div className="mx-auto max-w-2xl text-center pb-20 border-b border-white/15">
          <h2 className="display-wide-center text-3xl sm:text-5xl text-white mb-5">
            {closing.headline}
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-9 max-w-[46ch] mx-auto">
            {closing.subline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href={`/${locale}#book`}
              className="btn-step inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-[var(--jade-deep)] hover:bg-[var(--surface)]"
            >
              {closing.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/${locale}/affinity`}
              className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/60 hover:bg-white/5"
            >
              {closing.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Clean Architectural Footer Bar */}
        <div className="pt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div
              className="inline-flex items-center gap-2.5 text-base font-black tracking-tight mb-2.5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span aria-hidden="true" className="inline-block h-3 w-3 bg-white" />
              <span>{nav.brand}</span>
            </div>
            <p className="text-sm text-white/70 max-w-[50ch]">{dict.pledge}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-white/75">
            <Link href={`/${locale}#chapters`} className="hover:text-white transition-[color] duration-150">
              {nav.tea}
            </Link>
            <Link href={`/${locale}#incense`} className="hover:text-white transition-[color] duration-150">
              {nav.incense}
            </Link>
            <Link href={`/${locale}/affinity`} className="hover:text-white transition-[color] duration-150">
              {nav.affinity}
            </Link>
            <Link href={`/${locale}#venue`} className="hover:text-white transition-[color] duration-150">
              {nav.venue}
            </Link>
            <Link href={`/${otherLocale}`} className="hover:text-white font-semibold transition-[color] duration-150">
              {nav.switchLang}
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-white/50">
          <span>{dict.copyright}</span>
          <span>Cheng Hoon Teng Temple photo: Wikimedia Commons (CC BY-SA)</span>
        </div>
      </footer>
    </div>
  );
}
