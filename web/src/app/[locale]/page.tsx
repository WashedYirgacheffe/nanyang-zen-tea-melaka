import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { dictionaries, isValidLocale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { IncenseStepper } from "@/components/IncenseStepper";
import { VenueSection } from "@/components/VenueSection";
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

  return (
    <>
      <Navbar locale={locale} dict={dict.nav} />

      <main>
        {/* S1: Full-Bleed Architectural Hero (Procreate-inspired y=0 bleed, zero pills, zero bottom KPI strip) */}
        <section className="relative min-h-[92svh] w-full flex items-end bg-[var(--jade-deep)] overflow-hidden">
          <img
            src={mediaUrl("/images/venue_facade.jpg")}
            alt={dict.nav.brand}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,56,42,0.42) 0%, rgba(7,56,42,0.14) 40%, rgba(7,56,42,0.88) 78%, rgba(7,56,42,0.97) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10 lg:pb-24">
            <h1 className="display-wide text-3xl sm:text-5xl lg:text-[4.5rem] text-white mb-6">
              {dict.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-[54ch] leading-relaxed mb-9">
              {dict.hero.subline}
            </p>
            <div>
              <a
                href="#book"
                className="inline-flex items-center gap-2.5 bg-white text-[var(--jade-deep)] px-7 py-3.5 text-sm font-bold transition-[background-color,transform] duration-200 hover:bg-[var(--surface)] active:scale-[0.99]"
              >
                {dict.hero.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* S2: Mission & Heritage Lineage (Unicorn Studio 1px hairline framing) */}
        <section className="bg-white hairline-b">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <h2 className="display-wide text-3xl sm:text-4xl text-[var(--ink)] mb-12 max-w-[94%]">
              {dict.mission.title}
            </h2>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--line)] border-t border-[var(--line)] pt-8">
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
          </div>
        </section>

        {/* S3A: Nanyang Zen Tea Monograph Split */}
        <section id="tea" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                  <img
                    src={mediaUrl("/images/zen_tea.jpg")}
                    alt={dict.tea.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h2 className="display-wide text-3xl sm:text-4xl lg:text-[2.6rem] text-[var(--ink)] mb-5 max-w-[94%]">
                  {dict.tea.title}
                </h2>
                <p className="text-base text-[var(--muted)] leading-relaxed max-w-[60ch] mb-8">
                  {dict.tea.intro}
                </p>

                <ul className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
                  {dict.tea.items.map((item) => (
                    <li key={item.title} className="py-5">
                      <h3 className="text-base font-bold text-[var(--ink)] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-base text-[var(--muted)] leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href={`/${locale}/affinity`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--jade)] transition-[opacity] duration-150 hover:opacity-75"
                  >
                    {dict.tea.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* S3B: Malaysian Agarwood Incense + Interactive 5-Step Progression */}
        <IncenseStepper locale={locale} dict={dict.incense} />

        {/* S4: Melaka Heritage Shophouse Venue & 5-Minute Walking Circle */}
        <VenueSection locale={locale} dict={dict.venue} />

        {/* S5: Non-Profit Visit & Meditation Booking Form (CF Turnstile + CF Worker + D1) */}
        <BookingSection locale={locale} dict={dict.booking} />
      </main>

      <Footer locale={locale} dict={dict.footer} nav={dict.nav} />
    </>
  );
}
