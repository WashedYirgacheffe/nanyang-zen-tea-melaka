"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary["nav"];
  isAffinity?: boolean;
}

export function Navbar({ locale, dict, isAffinity = false }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const prefix = `/${locale}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)]/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark */}
        <Link
          href={prefix}
          className="inline-flex items-center gap-2.5 text-sm sm:text-base font-black tracking-tight text-[var(--ink)] transition-[opacity] duration-150 hover:opacity-75"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 bg-[var(--jade)]"
          />
          <span>{dict.brand}</span>
        </Link>

        {/* Centered Single-Line Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--muted)]">
          <Link
            href={`${prefix}#chapters`}
            className="transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            {dict.tea}
          </Link>
          <Link
            href={`${prefix}#incense`}
            className="transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            {dict.incense}
          </Link>
          <Link
            href={`${prefix}/affinity`}
            className={`transition-[color] duration-150 ${
              isAffinity ? "text-[var(--jade)] font-semibold" : "hover:text-[var(--ink)]"
            }`}
          >
            {dict.affinity}
          </Link>
          <Link
            href={`${prefix}#venue`}
            className="transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            {dict.venue}
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href={`/${otherLocale}${isAffinity ? "/affinity" : ""}`}
            className="inline-flex h-8 items-center justify-center border border-[var(--line)] px-3 text-xs font-semibold text-[var(--ink)] transition-[border-color,color] duration-150 hover:border-[var(--jade)] hover:text-[var(--jade)]"
          >
            {dict.switchLang}
          </Link>
          <Link
            href={`${prefix}#book`}
            className="btn-step inline-flex h-8 items-center justify-center bg-[var(--jade)] px-4 text-xs font-semibold text-white hover:bg-[var(--jade-deep)]"
          >
            {dict.book}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center -mr-2 text-[var(--ink)]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Full-Width Menu */}
      {open && (
        <div className="md:hidden border-t border-dashed border-[var(--line)] bg-white px-6 py-5 flex flex-col gap-1 text-base font-medium text-[var(--ink)]">
          <Link href={`${prefix}#chapters`} onClick={() => setOpen(false)} className="py-2.5">
            {dict.tea}
          </Link>
          <Link href={`${prefix}#incense`} onClick={() => setOpen(false)} className="py-2.5">
            {dict.incense}
          </Link>
          <Link href={`${prefix}/affinity`} onClick={() => setOpen(false)} className="py-2.5">
            {dict.affinity}
          </Link>
          <Link href={`${prefix}#venue`} onClick={() => setOpen(false)} className="py-2.5">
            {dict.venue}
          </Link>
          <Link href={`${prefix}#book`} onClick={() => setOpen(false)} className="py-2.5 text-[var(--jade)] font-semibold">
            {dict.book}
          </Link>
          <Link
            href={`/${otherLocale}${isAffinity ? "/affinity" : ""}`}
            onClick={() => setOpen(false)}
            className="mt-2 pt-3 border-t border-dashed border-[var(--line)] text-sm text-[var(--muted)]"
          >
            {otherLocale === "en" ? "Switch to English" : "切换至中文"}
          </Link>
        </div>
      )}
    </header>
  );
}
