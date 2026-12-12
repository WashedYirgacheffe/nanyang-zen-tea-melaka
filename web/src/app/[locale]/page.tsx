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
        {/* S1: Centered Monumental Hero + Interactive Framed Sanctuary Stage */}
        <HeroStage locale={locale} dict={dict.hero} />

        {/* S2: 3-Column Non-Sectarian Mission Grid inside dashed architectural rails */}
        <section className="rail-section px-5 py-20 sm:px-10 sm:py-24">
          <h2 className="display-wide text-3xl sm:text-4xl text-[var(--ink)] mb-12">
            {dict.mission.title}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-dashed md:divide-[var(--line)] border-t border-dashed border-[var(--line)] pt-8">
            {dict.mission.items.map((item, idx) => (
              <div
                key={item.title}
                className={idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"}
              >
                <h3 className="text-base font-bold text-[var(--jade)] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--muted)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* S3: Photo-Chapters Dealt Narrative Moment (Sticky Uncaptioned Photo + 3 Chapters) */}
        <PhotoChapters dict={dict.chapters} />

        {/* S4: Interactive 5-Step Malaysian Agarwood Seal Incense Workbench */}
        <IncenseWorkbench locale={locale} dict={dict.incense} />

        {/* S5: Free Cultural Offerings Preview (3-Column Monograph Showcase -> /affinity) */}
        <section className="rail-section px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div className="max-w-xl">
              <h2 className="display-wide text-3xl sm:text-4xl text-[var(--ink)] mb-3">
                {dict.affinityPreview.title}
              </h2>
              <p className="text-base text-[var(--muted)] leading-relaxed">
                {dict.affinityPreview.intro}
              </p>
            </div>

            <Link
              href={`/${locale}/affinity`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--jade)] transition-[opacity] duration-150 hover:opacity-75 shrink-0"
            >
              {dict.affinityPreview.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewOfferings.map((item) => {
              const copy = getLocalizedAffinity(item, locale);
              return (
                <Link
                  key={item.id}
                  href={`/${locale}/affinity`}
                  className="group card-lift block border border-[var(--line)] bg-white hover:border-[var(--jade)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                    <img
                      src={mediaUrl(item.image)}
                      alt={copy.name}
                      className="photo-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[var(--ink)] mb-1 group-hover:text-[var(--jade)] transition-[color] duration-150">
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

        {/* S7: Common Questions Accordion (inspired by LeiBox FAQ) */}
        <FaqAccordion dict={dict.faq} />

        {/* S8: Non-Profit Visit & Meditation Booking Form (CF Worker + D1) */}
        <BookingSection locale={locale} dict={dict.booking} />
      </main>

      <Footer locale={locale} dict={dict.footer} closing={dict.closing} nav={dict.nav} />
    </>
  );
}
