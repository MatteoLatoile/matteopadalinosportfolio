import { NextResponse, type NextRequest } from "next/server";
import { caseSlugs } from "@/lib/case-studies";
import {
  LOCALE_COOKIE,
  defaultLocale,
  internalPath,
  isLocale,
  locales,
  parsePath,
  path,
  routes,
  type Locale,
  type RouteId,
} from "@/i18n/config";

/**
 * DÃ©tection de langue et routes localisÃ©es.
 *
 * 1. `/` et toute URL sans prÃ©fixe de langue sont redirigÃ©es vers la langue du
 *    visiteur. Le choix manuel mÃ©morisÃ© dans le cookie est prioritaire sur les
 *    prÃ©fÃ©rences du navigateur.
 * 2. Les segments publics propres Ã  une langue (le franÃ§ais conserve
 *    `/fr/projets` et `/fr/a-propos`) sont rÃ©Ã©crits vers la route interne
 *    correspondante : aucune page n'est dupliquÃ©e et l'URL affichÃ©e ne change
 *    pas, donc aucun clignotement.
 */

/** Analyse `Accept-Language` : Ã©tiquettes triÃ©es par qualitÃ© dÃ©croissante. */
function preferredLanguages(header: string | null): ReadonlyArray<string> {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => {
      const [tag, ...parameters] = part.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));
      const value = quality ? Number.parseFloat(quality.slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), quality: Number.isFinite(value) ? value : 0 };
    })
    .filter((entry) => entry.tag.length > 0 && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .map((entry) => entry.tag);
}

/**
 * Langue Ã  servir. Le cookie l'emporte ; sinon la premiÃ¨re prÃ©fÃ©rence prise en
 * charge, en comparant la sous-Ã©tiquette de langue (`fr-CA` â†’ `fr`) ; sinon
 * l'anglais.
 */
function detectLocale(request: NextRequest): Locale {
  const stored = request.cookies.get(LOCALE_COOKIE)?.value;
  if (stored && isLocale(stored)) return stored;

  for (const tag of preferredLanguages(request.headers.get("accept-language"))) {
    if (tag === "*") break;
    const base = tag.split("-")[0];
    const match = locales.find((locale) => locale === tag || locale === base);
    if (match) return match;
  }

  return defaultLocale;
}

/** Le segment public diffÃ¨re-t-il du dossier interne pour cette langue ? */
function needsRewrite(locale: Locale, route: RouteId): boolean {
  return routes[route].segments[locale] !== routes[route].internal;
}

/**
 * PrÃ©chargement des polices arabes, rÃ©servÃ© aux documents de la version arabe.
 * PosÃ© en en-tÃªte HTTP plutÃ´t que dans le balisage : le navigateur peut lancer
 * le tÃ©lÃ©chargement avant mÃªme d'analyser la feuille de styles, et aucune
 * autre langue n'est concernÃ©e.
 */
const ARABIC_FONT_PRELOAD = [
  "</fonts/arabic/noto-kufi-arabic-wght.woff2>; rel=preload; as=font; type=\"font/woff2\"; crossorigin",
  "</fonts/arabic/ibm-plex-sans-arabic-400.woff2>; rel=preload; as=font; type=\"font/woff2\"; crossorigin",
].join(", ");

/** Vrai pour une navigation classique, faux pour un flux RSC ou un prÃ©chargement. */
const isDocument = (request: NextRequest): boolean =>
  !request.headers.get("rsc") && !request.headers.get("next-router-prefetch");

function withFontPreload(response: NextResponse, locale: Locale, request: NextRequest): NextResponse {
  if (locale === "ar" && isDocument(request)) response.headers.set("Link", ARABIC_FONT_PRELOAD);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const parsed = parsePath(pathname);
  const requestHeaders = new Headers(request.headers);
  if (parsed.locale) {
    requestHeaders.set("x-portfolio-locale", parsed.locale);
  }

  // Pas de prÃ©fixe de langue : on redirige vers la langue dÃ©tectÃ©e, en
  // conservant la page demandÃ©e lorsqu'elle est reconnue (anciennes URL
  // franÃ§aises comprises).
  if (!parsed.locale) {
    const locale = detectLocale(request);
    const destination = parsed.route
      ? path(locale, parsed.route, parsed.slug)
      : `/${locale}${pathname}`;
    const url = new URL(`${destination}${search}`, request.url);
    return NextResponse.redirect(url, 307);
  }

  // PrÃ©fixe prÃ©sent mais segment inconnu : on laisse Next rendre la page
  // Â« introuvable Â» localisÃ©e.
  if (!parsed.route) return withFontPreload(NextResponse.next({ request: { headers: requestHeaders } }), parsed.locale, request);

  // Ã‰tude de cas inexistante : on ne rÃ©Ã©crit pas vers la route projet, sinon la
  // page se rend puis appelle `notFound()` aprÃ¨s le dÃ©but du flux â€” et le
  // statut resterait 200. En laissant l'URL tomber sur la route attrape-tout,
  // le serveur rÃ©pond bien 404 avant de streamer.
  if (parsed.route === "projects" && parsed.slug &&
      !(caseSlugs as ReadonlyArray<string>).includes(parsed.slug)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${parsed.locale}/404`;
    return withFontPreload(NextResponse.rewrite(url, { request: { headers: requestHeaders } }), parsed.locale, request);
  }

  // Le segment interne reste techniquement joignable (`/fr/projects`) : on le
  // renvoie vers le segment public de la langue pour Ã©viter deux URL servant la
  // mÃªme page.
  const segment = pathname.split("/").filter(Boolean)[1] ?? "";
  const expected = routes[parsed.route].segments[parsed.locale];
  if (segment !== expected) {
    const url = new URL(`${path(parsed.locale, parsed.route, parsed.slug)}${search}`, request.url);
    return NextResponse.redirect(url, 308);
  }

  if (needsRewrite(parsed.locale, parsed.route)) {
    const url = request.nextUrl.clone();
    url.pathname = internalPath(parsed.locale, parsed.route, parsed.slug);
    return withFontPreload(NextResponse.rewrite(url, { request: { headers: requestHeaders } }), parsed.locale, request);
  }

  return withFontPreload(NextResponse.next({ request: { headers: requestHeaders } }), parsed.locale, request);
}

export const config = {
  // Tout sauf les ressources internes de Next, l'API et les fichiers publics.
  matcher: [
    "/((?!_next/|api/|favicon.ico|robots.txt|sitemap.xml|fonts/|cases/|textures/|.*\\.[^/]+$).*)",
  ],
};
