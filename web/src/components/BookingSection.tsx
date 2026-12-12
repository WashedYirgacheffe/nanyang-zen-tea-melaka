"use client";

import { useState, useCallback, FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { TurnstileWidget } from "./TurnstileWidget";

interface BookingSectionProps {
  locale: Locale;
  dict: Dictionary["booking"];
}

export function BookingSection({ locale, dict }: BookingSectionProps) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [program, setProgram] = useState(dict.programs[0]);
  const [date, setDate] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (SITE_CONFIG.cfApiBase) {
        const res = await fetch(`${SITE_CONFIG.cfApiBase}/api/visit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            locale,
            name,
            guests: Number(guests),
            program,
            preferredDate: date,
            contact,
            note,
            turnstileToken,
          }),
        });
        if (!res.ok) {
          throw new Error("Request failed");
        }
      }
      setSubmitted(true);
    } catch {
      setError(
        locale === "zh"
          ? "提交暂未成功，您可直接点击下方 WhatsApp 联系接待义工。"
          : "Submission failed. Please message our volunteers directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary =
    locale === "zh"
      ? `您好，我刚在南洋禅茶文化传承中心官网预约了公益参访：\n称呼：${name}\n人数：${guests}人\n项目：${program}\n日期：${date || "待定"}\n联系方式：${contact}${note ? `\n备注：${note}` : ""}`
      : `Hello, I just submitted a free visit request:\nName: ${name}\nGuests: ${guests}\nSession: ${program}\nDate: ${date || "Flexible"}\nContact: ${contact}${note ? `\nNote: ${note}` : ""}`;

  return (
    <section id="book" className="bg-[var(--surface)] hairline-t">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-wide text-3xl sm:text-4xl lg:text-[2.6rem] text-[var(--ink)] mb-5 max-w-[94%]">
              {dict.title}
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed mb-8 max-w-[44ch]">
              {dict.intro}
            </p>
            <div className="pt-6 border-t border-[var(--line)] text-sm text-[var(--muted)] leading-relaxed max-w-[44ch]">
              {dict.notice}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-[var(--line)]">
            {submitted ? (
              <div className="py-6">
                <CheckCircle2 className="h-8 w-8 text-[var(--jade)] mb-4" />
                <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                  {dict.successTitle}
                </h3>
                <p className="text-base text-[var(--muted)] leading-relaxed mb-8">
                  {dict.successDesc}
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--jade)] text-white px-6 py-3.5 text-sm font-semibold transition-[background-color] duration-200 hover:bg-[var(--jade-deep)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.whatsappConfirm}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    {dict.reset}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={dict.namePlaceholder}
                      className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--jade)] focus:outline-none transition-[border-color] duration-150"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.guestsLabel}
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] focus:border-[var(--jade)] focus:outline-none"
                    >
                      {["1", "2", "3", "4", "5", "6+"].map((n) => (
                        <option key={n} value={n === "6+" ? "6" : n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.programLabel}
                    </label>
                    <select
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] focus:border-[var(--jade)] focus:outline-none"
                    >
                      {dict.programs.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">
                      {dict.dateLabel}
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] focus:border-[var(--jade)] focus:outline-none"
                    />
                  </div>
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
                    placeholder={dict.contactPlaceholder}
                    className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--jade)] focus:outline-none transition-[border-color] duration-150"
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
                    className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--jade)] focus:outline-none transition-[border-color] duration-150"
                  />
                </div>

                <TurnstileWidget onVerify={handleTurnstile} />

                {error && <p className="text-sm text-red-700">{error}</p>}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[var(--jade)] text-white px-7 py-3.5 text-sm font-semibold transition-[background-color,opacity] duration-200 hover:bg-[var(--jade-deep)] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? dict.submitting : dict.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
