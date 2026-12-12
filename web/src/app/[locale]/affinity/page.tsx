import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isValidLocale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { AffinityGallery } from "@/components/AffinityGallery";
import { Footer } from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = dictionaries[locale];
  return {
    title: dict.meta.affinityTitle,
    description: dict.meta.affinityDescription,
  };
}

export default async function AffinityPage({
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
      <Navbar locale={locale} dict={dict.nav} isAffinity />
      <div className="rail-shell bg-white">
        <AffinityGallery locale={locale} dict={dict.affinity} />
      </div>
      <Footer locale={locale} dict={dict.footer} closing={dict.closing} nav={dict.nav} />
    </>
  );
}
