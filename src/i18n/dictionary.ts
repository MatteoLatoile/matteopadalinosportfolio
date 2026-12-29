import "server-only";

import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import type { Dictionary, ShellDictionary } from "./types";

/**
 * Chargement par langue — un seul dictionnaire part dans le bundle serveur de
 * la requête courante.
 */
const loaders: Readonly<Record<Locale, () => Promise<Dictionary>>> = {
  fr: () => import("./dictionaries/fr").then((module) => module.default),
  en: () => import("./dictionaries/en").then((module) => module.default),
  ar: () => import("./dictionaries/ar").then((module) => module.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}

/**
 * Résout le segment de route en langue typée.
 * Une langue inconnue rend la page « introuvable » plutôt qu'une page vide.
 */
export function assertLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  return locale;
}

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return assertLocale(locale);
}

/** Extrait la part du dictionnaire partagée par tous les composants client. */
export function shellOf(dictionary: Dictionary): ShellDictionary {
  const loaderTitles: Record<string, string> = {
    home: dictionary.loader.home,
    projects: dictionary.loader.projects,
    expertise: dictionary.loader.expertise,
    about: dictionary.loader.about,
    contact: dictionary.loader.contact,
    partners: dictionary.loader.partners,
  };
  for (const [slug, study] of Object.entries(dictionary.cases)) loaderTitles[slug] = study.title;

  return {
    siteName: dictionary.meta.siteName,
    nav: dictionary.nav,
    a11y: dictionary.a11y,
    loader: dictionary.loader,
    loaderTitles,
  };
}
