"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary["nav"];
  solid?: boolean;
}

export function Navbar({ locale, dict, solid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(solid);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (solid) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const prefix = `/${locale}`;
  const isLight = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,color] duration-200 ease-out ${
        isLight
          ? "bg-white/95 backdrop-blur-md border-b border-[var(--line)] text-[var(--ink)]"
          : "bg-transparent border-b border-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href={prefix}
          className="text-base sm:text-lg font-black tracking-tight transition-[opacity] duration-150 hover:opacity-80"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {dict.brand}
        </Link>

        {/* Desktop Single-Line Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href={`${prefix}#tea`}
            className="transition-[opacity] duration-150 hover:opacity-70"
          >
            {dict.tea}
          </Link>
          <Link
            href={`${prefix}#incense`}
            className="transition-[opacity] duration-150 hover:opacity-70"
          >
            {dict.incense}
          </Link>
          <Link
            href={`${prefix}/affinity`}
            className="transition-[opacity] duration-150 hover:opacity-70"
          >
            {dict.affinity}
          </Link>
          <Link
            href={`${prefix}#venue`}
            className="transition-[opacity] duration-150 hover:opacity-70"
          >
            {dict.venue}
          </Link>
          <Link
            href={`${prefix}#book`}
            className="transition-[opacity] duration-150 hover:opacity-70"
          >
            {dict.book}
          </Link>
          <Link
            href={`/${otherLocale}${solid ? "/affinity" : ""}`}
            className={`pl-4 border-l text-sm font-semibold transition-[opacity] duration-150 hover:opacity-70 ${
              isLight ? "border-[var(--line)] text-[var(--jade)]" : "border-white/30 text-white"
            }`}
          >
            {dict.switchLang}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-white text-[var(--ink)] border-b border-[var(--line)] px-6 py-5 flex flex-col gap-4 text-base font-medium">
          <Link href={`${prefix}#tea`} onClick={() => setOpen(false)}>
            {dict.tea}
          </Link>
          <Link href={`${prefix}#incense`} onClick={() => setOpen(false)}>
            {dict.incense}
          </Link>
          <Link href={`${prefix}/affinity`} onClick={() => setOpen(false)}>
            {dict.affinity}
          </Link>
          <Link href={`${prefix}#venue`} onClick={() => setOpen(false)}>
            {dict.venue}
          </Link>
          <Link href={`${prefix}#book`} onClick={() => setOpen(false)}>
            {dict.book}
          </Link>
          <Link
            href={`/${otherLocale}${solid ? "/affinity" : ""}`}
            onClick={() => setOpen(false)}
            className="pt-3 border-t border-[var(--line)] text-[var(--jade)] font-semibold"
          >
            {otherLocale === "en" ? "Switch to English" : "切换至中文"}
          </Link>
        </div>
      )}
    </header>
  );
}
