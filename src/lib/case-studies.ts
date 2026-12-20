import type { Dictionary } from "@/i18n/types";

/**
 * Études de cas.
 *
 * Seules les données non textuelles vivent ici : couleurs, médias, liens.
 * Tous les textes sont dans les dictionnaires (`src/i18n/dictionaries`) et sont
 * assemblés à la demande par `caseStudies()` — aucune donnée n'est dupliquée
 * d'une langue à l'autre.
 */

export const caseSlugs = ["nashra", "siraj-orient", "ukhtakaful", "mathwa", "geo-cinema"] as const;

export type CaseSlug = (typeof caseSlugs)[number];

export type CaseVisual = {
  readonly slug: CaseSlug;
  readonly accent: string;
  readonly ink: string;
  readonly background: string;
  readonly image: string;
  readonly video?: string;
  readonly videoPoster?: string;
  readonly secondary?: string;
  readonly url?: string;
};

export const caseVisuals: Readonly<Record<CaseSlug, CaseVisual>> = {
  nashra: {
    slug: "nashra",
    accent: "#a8e7bc",
    ink: "#eaf4ed",
    background: "#101b16",
    image: "/cases/nashra-cover-4k.jpg",
    video: "/cases/nashra-video.mp4",
    url: "https://usenashra.com",
  },
  "siraj-orient": {
    slug: "siraj-orient",
    accent: "#81b4ff",
    ink: "#f0f5ff",
    background: "#102344",
    image: "/cases/siraj-orient-cover-4k.jpg",
    url: "https://www.siraj-orient.com",
  },
  ukhtakaful: {
    slug: "ukhtakaful",
    accent: "#e3c0a3",
    ink: "#f8eee6",
    background: "#534236",
    image: "/cases/ukhtakaful-cover-4k.jpg",
    secondary: "/cases/ukhtakaful-formation.png",
    url: "https://ukhtakaful.com",
  },
  mathwa: {
    slug: "mathwa",
    accent: "#f2d6a7",
    ink: "#fff9ec",
    background: "#28352e",
    image: "/cases/mathwa-cover-4k.jpg",
    video: "/cases/mathwa.mp4",
  },
  "geo-cinema": {
    slug: "geo-cinema",
    accent: "#e0a971",
    ink: "#faf2e5",
    background: "#292522",
    image: "/cases/geo-cinema-cover-4k.jpg",
    video: "/cases/kodachrome-video.mp4",
    videoPoster: "/cases/kodachrome-cover-4k.jpg",
    secondary: "/cases/kodachrome-cover-4k.jpg",
  },
};

export type Decision = Dictionary["cases"][CaseSlug]["decisions"][number];

/** Une étude de cas complète : apparence + textes de la langue demandée. */
export type CaseStudy = CaseVisual & Dictionary["cases"][CaseSlug];

/** Les études de cas dans l'ordre de la galerie, pour une langue donnée. */
export function caseStudies(dictionary: Dictionary): ReadonlyArray<CaseStudy> {
  return caseSlugs.map((slug) => ({ ...caseVisuals[slug], ...dictionary.cases[slug] }));
}

export function caseStudy(dictionary: Dictionary, slug: string): CaseStudy | null {
  if (!(caseSlugs as ReadonlyArray<string>).includes(slug)) return null;
  const key = slug as CaseSlug;
  return { ...caseVisuals[key], ...dictionary.cases[key] };
}

/** Index d'une étude de cas, pour calculer « projet suivant ». */
export const caseIndex = (slug: CaseSlug): number => caseSlugs.indexOf(slug);
