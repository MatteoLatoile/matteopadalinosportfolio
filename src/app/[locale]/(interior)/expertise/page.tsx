import type { Metadata } from "next";
import { Expertise } from "@/components/expertise";
import { getDictionary, resolveLocale } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = await getDictionary(locale);
  return {
    title: meta.pages.expertise.title,
    description: meta.pages.expertise.description,
    alternates: alternatesFor(locale, "expertise"),
  };
}

export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return <Expertise locale={locale} t={t.expertise} glyphs={glyphsFor(locale)} />;
}
