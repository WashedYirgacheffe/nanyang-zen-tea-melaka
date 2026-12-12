import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
  dict: Dictionary["footer"];
  nav: Dictionary["nav"];
}

export function Footer({ locale, dict, nav }: FooterProps) {
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  return (
    <footer className="bg-[var(--jade-deep)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between pb-10 border-b border-white/15">
          <div>
            <div
              className="text-lg font-black tracking-tight mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {nav.brand}
            </div>
            <p className="text-sm text-white/75 max-w-[56ch]">{dict.pledge}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-white/80">
            <Link href={`/${locale}#tea`} className="hover:text-white transition-[color] duration-150">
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

        <div className="pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm text-white/60">
          <span>{dict.copyright}</span>
          <span>Melaka UNESCO Heritage Zone</span>
        </div>
      </div>
    </footer>
  );
}
