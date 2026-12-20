import type { Metadata } from "next";
import { defaultLocale, localeMeta, locales, path, type Locale, type RouteId } from "@/i18n/config";

/**
 * Origine absolue du site — nécessaire aux URL canoniques, aux `hreflang` et au
 * sitemap.
 *
 * Priorité : `NEXT_PUBLIC_SITE_URL` (à définir pour la production), puis le
 * domaine de production fourni par Vercel, puis l'origine de développement.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const absolute = (locale: Locale, route: RouteId, slug?: string): string =>
  `${siteUrl}${path(locale, route, slug)}`;

/**
 * Canonique de la page courante + table `hreflang` complète.
 * `x-default` pointe vers la langue servie aux préférences non prises en charge.
 */
export function alternatesFor(locale: Locale, route: RouteId, slug?: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const item of locales) languages[localeMeta[item].hreflang] = absolute(item, route, slug);
  languages["x-default"] = absolute(defaultLocale, route, slug);

  return { canonical: absolute(locale, route, slug), languages };
}
