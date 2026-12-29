/**
 * Socle d'internationalisation — source unique de vérité.
 *
 * Ce module est volontairement sans dépendance (ni React, ni `next/*`) afin
 * d'être consommé indifféremment par le proxy, les composants serveur et les
 * composants client.
 */

export const locales = ["fr", "en", "ar"] as const;

export type Locale = (typeof locales)[number];

/** Langue servie lorsque les préférences du visiteur ne sont pas prises en charge. */
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as ReadonlyArray<string>).includes(value);

/* -------------------------------------------------------------------------
   Caractéristiques de chaque langue
------------------------------------------------------------------------- */

export type Direction = "ltr" | "rtl";

type LocaleMeta = {
  /** Valeur de l'attribut `lang` sur <html>. */
  readonly lang: string;
  /** Sens de lecture appliqué à <html dir>. */
  readonly dir: Direction;
  /** Étiquette courte du sélecteur de langue. */
  readonly short: string;
  /** Nom de la langue dans la langue elle-même (attribut `hreflang` humain). */
  readonly name: string;
  /** Locale Open Graph. */
  readonly openGraph: string;
  /** Étiquette `hreflang` publiée dans <link> et dans le sitemap. */
  readonly hreflang: string;
};

export const localeMeta: Readonly<Record<Locale, LocaleMeta>> = {
  fr: { lang: "fr", dir: "ltr", short: "FR", name: "Français", openGraph: "fr_FR", hreflang: "fr" },
  en: { lang: "en", dir: "ltr", short: "EN", name: "English", openGraph: "en_US", hreflang: "en" },
  ar: { lang: "ar", dir: "rtl", short: "AR", name: "العربية", openGraph: "ar_AR", hreflang: "ar" },
};

export const directionOf = (locale: Locale): Direction => localeMeta[locale].dir;

export const isRtl = (locale: Locale): boolean => localeMeta[locale].dir === "rtl";

/**
 * Coefficient appliqué aux déplacements horizontaux des animations.
 * En lecture RTL, une composition qui « entre par la gauche » doit entrer par
 * la droite : on inverse le signe plutôt que de dupliquer les timelines.
 */
export const axis = (locale: Locale): 1 | -1 => (isRtl(locale) ? -1 : 1);

/* -------------------------------------------------------------------------
   Routes localisées

   `segments` contient le segment public de chaque langue ; `internal` est le
   nom du dossier réellement présent dans `src/app/[locale]`. Quand les deux
   diffèrent (le français conserve ses URL historiques), `proxy.ts` réécrit
   l'URL publique vers la route interne : aucune page n'est dupliquée.
------------------------------------------------------------------------- */

export type RouteId = "home" | "projects" | "expertise" | "about" | "contact" | "partners";

type RouteDefinition = {
  readonly internal: string;
  readonly segments: Readonly<Record<Locale, string>>;
};

export const routes: Readonly<Record<RouteId, RouteDefinition>> = {
  home: { internal: "", segments: { fr: "", en: "", ar: "" } },
  projects: {
    internal: "projects",
    segments: { fr: "projets", en: "projects", ar: "projects" },
  },
  expertise: {
    internal: "expertise",
    segments: { fr: "expertise", en: "expertise", ar: "expertise" },
  },
  about: {
    internal: "about",
    segments: { fr: "a-propos", en: "about", ar: "about" },
  },
  partners: { internal: "partners", segments: { fr: "partenaires", en: "partners", ar: "partners" } },
  contact: {
    internal: "contact",
    segments: { fr: "contact", en: "contact", ar: "contact" },
  },
};

export const routeIds = Object.keys(routes) as ReadonlyArray<RouteId>;

/** URL publique d'une route, éventuellement suivie d'un slug de projet. */
export function path(locale: Locale, route: RouteId, slug?: string): string {
  const segment = routes[route].segments[locale];
  return `/${[locale, segment, slug].filter(Boolean).join("/")}`;
}

/** URL interne correspondante (celle qui existe dans `src/app/[locale]`). */
export function internalPath(locale: Locale, route: RouteId, slug?: string): string {
  const segment = routes[route].internal;
  return `/${[locale, segment, slug].filter(Boolean).join("/")}`;
}

type ResolvedPath = { route: RouteId; slug?: string };

/**
 * Reconnaît un segment public dans n'importe quelle langue.
 * Permet de conserver la page courante quand on change de langue, et de
 * rattacher les anciennes URL sans préfixe à leur équivalent localisé.
 */
export function resolveSegment(segment: string, rest: ReadonlyArray<string>): ResolvedPath | null {
  if (!segment) return { route: "home" };
  for (const route of routeIds) {
    const known = Object.values(routes[route].segments).includes(segment) ||
      routes[route].internal === segment;
    if (!known) continue;
    if (route === "projects" && rest.length === 1) return { route, slug: rest[0] };
    if (route === "partners" && rest.length === 1 && rest[0] === "portal") return { route, slug: rest[0] };
    return rest.length === 0 ? { route } : null;
  }
  return null;
}

/** Découpe une URL en langue + route, quelle que soit la langue des segments. */
export function parsePath(pathname: string): { locale: Locale | null } & Partial<ResolvedPath> {
  const parts = pathname.split("/").filter(Boolean);
  const [first, ...rest] = parts;
  if (first && isLocale(first)) {
    const resolved = resolveSegment(rest[0] ?? "", rest.slice(1));
    return { locale: first, ...(resolved ?? {}) };
  }
  const resolved = resolveSegment(first ?? "", rest);
  return { locale: null, ...(resolved ?? {}) };
}

/** Nom du cookie qui mémorise un choix manuel de langue. */
export const LOCALE_COOKIE = "portfolio-locale";
/** Un an : le choix du visiteur prime sur la détection automatique. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
