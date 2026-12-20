import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { getDictionary, resolveLocale } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = await getDictionary(locale);
  return {
    title: meta.pages.contact.title,
    description: meta.pages.contact.description,
    alternates: alternatesFor(locale, "contact"),
  };
}

export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return <Contact siteName={t.meta.siteName} t={t.contact} glyphs={glyphsFor(locale)} />;
}
