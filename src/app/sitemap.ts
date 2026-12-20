import type { MetadataRoute } from "next";
import { localeMeta, locales, routeIds, type Locale, type RouteId } from "@/i18n/config";
import { caseSlugs } from "@/lib/case-studies";
import { absolute } from "@/lib/seo";

/**
 * Sitemap multilingue.
 *
 * Chaque URL déclare ses équivalents dans les autres langues via
 * `alternates.languages`, ce qui produit les balises `xhtml:link hreflang`
 * attendues par les moteurs de recherche.
 */
function entry(route: RouteId, slug?: string): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[localeMeta[locale].hreflang] = absolute(locale, route, slug);

  return locales.map((locale: Locale) => ({
    url: absolute(locale, route, slug),
    changeFrequency: route === "home" ? ("monthly" as const) : ("yearly" as const),
    priority: route === "home" ? 1 : route === "projects" ? 0.9 : 0.8,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routeIds.flatMap((route) => entry(route)),
    ...caseSlugs.flatMap((slug) => entry("projects", slug)),
  ];
}
