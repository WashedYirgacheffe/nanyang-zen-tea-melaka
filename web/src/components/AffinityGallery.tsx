"use client";

import { useState, useCallback, FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  AFFINITY_ITEMS,
  type AffinityCategory,
  type AffinityItem,
  getLocalizedAffinity,
} from "@/data/affinity";
import { SITE_CONFIG, buildWhatsAppUrl, mediaUrl } from "@/lib/config";
import { TurnstileWidget } from "./TurnstileWidget";

interface AffinityGalleryProps {
  locale: Locale;
  dict: Dictionary["affinity"];
}

export function AffinityGallery({ locale, dict }: AffinityGalleryProps) {
  const [tab, setTab] = useState<"all" | AffinityCategory>("all");
  const [selected, setSelected] = useState<AffinityItem | null>(null);

  // Drawer form state
  const [pickup, setPickup] = useState<"onsite" | "mail">("onsite");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const filtered =
    tab === "all"
      ? AFFINITY_ITEMS
      : AFFINITY_ITEMS.filter((item) => item.category === tab);

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const openDrawer = (item: AffinityItem) => {
    setSelected(item);
    setSubmitted(false);
    setError("");
  };

  const closeDrawer = () => {
    setSelected(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setError("");
    setSubmitting(true);

    const itemCopy = getLocalizedAffinity(selected, locale);

    try {
      if (SITE_CONFIG.cfApiBase) {
        const res = await fetch(`${SITE_CONFIG.cfApiBase}/api/affinity`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            locale,
            itemId: selected.id,
            itemName: itemCopy.name,
            pickupMethod: pickup,
            name,
            contact,
            note,
            turnstileToken,
          }),
        });
        if (!res.ok) throw new Error("Request failed");
      }
      setSubmitted(true);
    } catch {
      setError(
        locale === "zh"
          ? "登记暂未成功，您可直接通过 WhatsApp 联系义工结缘。"
          : "Submission failed. Please contact our volunteers on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedCopy = selected ? getLocalizedAffinity(selected, locale) : null;
  const pickupLabel =
    dict.pickupOptions.find((o) => o.value === pickup)?.label || pickup;

  const whatsappMsg = selectedCopy
    ? locale === "zh"
      ? `您好，我希望公益结缘「${selectedCopy.name}」：\n领取方式：${pickupLabel}\n称呼：${name}\n联系方式：${contact}${note ? `\n留言：${note}` : ""}`
      : `Hello, I would like to request the complimentary offering "${selectedCopy.name}":\nMethod: ${pickupLabel}\nName: ${name}\nContact: ${contact}${note ? `\nNote: ${note}` : ""}`
    : "";

  return (
    <main className="bg-white pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--jade)]"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.backHome}
          </Link>
        </div>

        {/* Page Opening Title (Direct, zero eyebrows) */}
        <div className="max-w-3xl mb-12">
          <h1 className="display-wide text-4xl sm:text-5xl lg:text-6xl text-[var(--ink)] mb-5 max-w-[94%]">
            {dict.title}
          </h1>
          <p className="text-base text-[var(--muted)] leading-relaxed max-w-[62ch]">
            {dict.intro}
          </p>
        </div>

        {/* Non-button Segmented Underline Tabs */}
        <div
          role="tablist"
          aria-label="Offering categories"
          className="flex items-center gap-8 border-b border-[var(--line)] overflow-x-auto mb-12"
        >
          {dict.tabs.map((t) => {
            const isSelected = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setTab(t.key)}
                className={`relative pb-3.5 text-sm font-semibold whitespace-nowrap transition-[color] duration-200 cursor-pointer ${
                  isSelected
                    ? "text-[var(--jade)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {t.label}
                {isSelected && (
                  <motion.span
                    layoutId="affinity-tab-line"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--jade)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Museum-Monograph 2-Column Gallery Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {filtered.map((item) => {
            const copy = getLocalizedAffinity(item, locale);
            return (
              <article
                key={item.id}
                className="flex flex-col border-b border-[var(--line)] pb-10"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)] mb-6">
                  <img
                    src={mediaUrl(item.image)}
                    alt={copy.name}
                    className="h-full w-full object-cover transition-[transform] duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[var(--ink)] mb-1">
                      {copy.name}
                    </h2>
                    <p className="text-sm font-medium text-[var(--jade)] mb-4">
                      {copy.subtitle}
                    </p>
                    <p className="text-base text-[var(--muted)] leading-relaxed mb-5">
                      {copy.story}
                    </p>

                    <dl className="space-y-2.5 text-sm border-t border-[var(--line)] pt-4 mb-6">
                      <div>
                        <dt className="inline font-semibold text-[var(--ink)]">
                          {dict.originLabel}：
                        </dt>
                        <dd className="inline text-[var(--muted)]">{copy.origin}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[var(--ink)]">
                          {dict.notesLabel}：
                        </dt>
                        <dd className="inline text-[var(--muted)]">{copy.notes}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[var(--ink)]">
                          {dict.methodLabel}：
                        </dt>
                        <dd className="inline text-[var(--ink)] font-medium">
                          {copy.method}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => openDrawer(item)}
                      className="bg-[var(--jade)] text-white px-6 py-3 text-sm font-semibold transition-[background-color] duration-200 hover:bg-[var(--jade-deep)] cursor-pointer"
                    >
                      {dict.requestBtn}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Non-Profit Pledge Banner */}
        <div className="mt-16 pt-8 border-t border-[var(--ink)] text-base font-medium text-[var(--ink)]">
          {dict.pledge}
        </div>
      </div>

      {/* Slide-Over Offering Request Drawer */}
      <AnimatePresence>
        {selected && selectedCopy && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-white border-l border-[var(--line)] overflow-y-auto p-6 sm:p-10 flex flex-col"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[var(--line)] mb-6">
                <h2 className="text-lg font-bold text-[var(--ink)]">
                  {dict.drawerTitle}
                </h2>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close drawer"
                  className="p-2 -mr-2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex gap-4 pb-6 border-b border-[var(--line)] mb-6">
                <div className="h-20 w-24 shrink-0 overflow-hidden bg-[var(--surface)]">
                  <img
                    src={mediaUrl(selected.image)}
                    alt={selectedCopy.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--ink)]">
                    {selectedCopy.name}
                  </h3>
                  <p className="text-sm text-[var(--jade)] mt-0.5">
                    {selectedCopy.subtitle}
                  </p>
                  <p className="text-sm text-[var(--muted)] mt-1">
                    {selectedCopy.method}
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="py-4">
                  <CheckCircle2 className="h-8 w-8 text-[var(--jade)] mb-4" />
                  <h3 className="text-lg font-bold text-[var(--ink)] mb-2">
                    {dict.successTitle}
                  </h3>
                  <p className="text-base text-[var(--muted)] leading-relaxed mb-6">
                    {dict.successDesc}
                  </p>
                  <a
                    href={buildWhatsAppUrl(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--jade)] text-white px-6 py-3.5 text-sm font-semibold transition-[background-color] duration-200 hover:bg-[var(--jade-deep)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.whatsappBtn}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 flex-1">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2.5">
                      {dict.pickupLabel}
                    </label>
                    <div className="space-y-2.5">
                      {dict.pickupOptions.map((opt) => (
                        <label
                          key={opt.value}
                          className="flex items-center gap-3 text-sm text-[var(--ink)] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="pickupMethod"
                            value={opt.value}
                            checked={pickup === opt.value}
                            onChange={() => setPickup(opt.value)}
                            className="accent-[var(--jade)] h-4 w-4"
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border-b border-[var(--line)] py-2.5 text-base text-[var(--ink)] focus:border-[var(--jade)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.contactLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full border-b border-[var(--line)] py-2.5 text-base text-[var(--ink)] focus:border-[var(--jade)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.noteLabel}
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={dict.notePlaceholder}
                      className="w-full border-b border-[var(--line)] py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--jade)] focus:outline-none"
                    />
                  </div>

                  <TurnstileWidget onVerify={handleTurnstile} />

                  {error && <p className="text-sm text-red-700">{error}</p>}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[var(--jade)] text-white py-3.5 text-sm font-semibold transition-[background-color,opacity] duration-200 hover:bg-[var(--jade-deep)] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? dict.submitting : dict.submitBtn}
                    </button>
                  </div>

                  <p className="text-sm text-[var(--muted)] pt-2">
                    {dict.pledge}
                  </p>
                </form>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
