import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStory } from "@/components/project-story";
import { locales } from "@/i18n/config";
import { assertLocale, getDictionary } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";
import { caseIndex, caseSlugs, caseStudies, caseStudy, type CaseSlug } from "@/lib/case-studies";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => caseSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: segment, slug } = await params;
  const locale = assertLocale(segment);
  const t = await getDictionary(locale);
  const project = caseStudy(t, slug);
  if (!project) return { title: t.projects.story.notFound };

  return {
    title: project.title,
    description: project.summary,
    alternates: alternatesFor(locale, "projects", slug),
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.image }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale: segment, slug } = await params;
  const locale = assertLocale(segment);
  const t = await getDictionary(locale);
  const project = caseStudy(t, slug);
  if (!project) notFound();

  const studies = caseStudies(t);
  const next = studies[(caseIndex(slug as CaseSlug) + 1) % studies.length];

  return (
    <ProjectStory key={slug} project={project} next={next} t={t.projects.story} glyphs={glyphsFor(locale)} />
  );
}
