import type { Metadata } from "next";
import { ProjectGallery } from "@/components/project-gallery";
import { getDictionary, resolveLocale } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";
import { caseStudies } from "@/lib/case-studies";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = await getDictionary(locale);
  return {
    title: meta.pages.projects.title,
    description: meta.pages.projects.description,
    alternates: alternatesFor(locale, "projects"),
  };
}

export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return <ProjectGallery t={t.projects.gallery} studies={caseStudies(t)} glyphs={glyphsFor(locale)} />;
}
