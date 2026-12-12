import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { dictionaries, isValidLocale } from "@/lib/i18n";
import { AFFINITY_ITEMS, getLocalizedAffinity } from "@/data/affinity";
import { mediaUrl } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { HeroStage } from "@/components/HeroStage";
import { PhotoChapters } from "@/components/PhotoChapters";
import { IncenseWorkbench } from "@/components/IncenseWorkbench";
import { VenueSection } from "@/components/VenueSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = dictionaries[locale];
  const previewOfferings = [AFFINITY_ITEMS[0], AFFINITY_ITEMS[2], AFFINITY_ITEMS[4]];

  return (
    <>
      <Navbar locale={locale} dict={dict.nav} />

      <main className="rail-shell bg-white">
        {/* S1: Monumental Centered Hero + Deep-Emerald Framed Sanctuary Stage */}
        <HeroStage locale={locale} dict={dict.hero} />

        {/* S2: 3-Column Non-Sectarian Mission Grid */}
        <section className="rail-section px-5 py-24 sm:px-10 sm:py-32">
          <h2 className="display-wide text-4xl sm:text-5xl text-[var(--ink)] mb-14">
            {dict.mission.title}
          </h2>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-dashed md:divide-[var(--line)] border-t border-dashed border-[var(--line)] pt-10">
            {dict.mission.items.map((item, idx) => (
              <div
                key={item.title}
                className={idx === 0 ? "md:pr-9" : idx === 1 ? "md:px-9" : "md:pl-9"}
              >
                <h3 className="text-xl font-black tracking-tight text-[var(--jade)] mb-3">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--muted)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* S3: Photo-Chapters Narrative Moment (Dark-Emerald Active Chapter + Sticky Monograph Photo) */}
        <PhotoChapters dict={dict.chapters} />

        {/* S4: Deep-Emerald Scroll Peak — 5-Step Malaysian Agarwood Ritual Workbench */}
        <IncenseWorkbench locale={locale} dict={dict.incense} />

        {/* S5: Free Cultural Offerings Monograph Preview -> /affinity */}
        <section className="rail-section px-5 py-24 sm:px-10 sm:py-32">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-14">
            <div className="max-w-2xl">
              <h2 className="display-wide text-4xl sm:text-5xl text-[var(--ink)] mb-4">
                {dict.affinityPreview.title}
              </h2>
              <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
                {dict.affinityPreview.intro}
              </p>
            </div>

            <Link
              href={`/${locale}/affinity`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--jade)] transition-[opacity] duration-150 hover:opacity-75 shrink-0"
            >
              {dict.affinityPreview.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {previewOfferings.map((item) => {
              const copy = getLocalizedAffinity(item, locale);
              return (
                <Link
                  key={item.id}
                  href={`/${locale}/affinity`}
                  className="group card-lift block bg-[var(--surface)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={mediaUrl(item.image)}
                      alt={copy.name}
                      className="photo-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-black tracking-tight text-[var(--ink)] mb-1 group-hover:text-[var(--jade)] transition-[color] duration-150">
                      {copy.name}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">{copy.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* S6: Melaka Heritage Shophouse Venue & 5-Minute Walking Circle */}
        <VenueSection locale={locale} dict={dict.venue} />

        {/* S7: Common Questions Accordion */}
        <FaqAccordion dict={dict.faq} />

        {/* S8: Non-Profit Visit & Meditation Booking Form (CF Worker + D1) */}
        <BookingSection locale={locale} dict={dict.booking} />
      </main>

      <Footer locale={locale} dict={dict.footer} closing={dict.closing} nav={dict.nav} />
    </>
  );
}
