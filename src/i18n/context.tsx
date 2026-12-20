"use client";

import { createContext, useContext, type ReactNode } from "react";
import {
  axis as axisOf,
  directionOf,
  isRtl,
  path,
  type Direction,
  type Locale,
  type RouteId,
} from "./config";
import type { ShellDictionary } from "./types";

type I18nValue = {
  readonly locale: Locale;
  readonly dir: Direction;
  readonly rtl: boolean;
  /** +1 en lecture LTR, -1 en RTL : utilisé pour inverser les animations. */
  readonly axis: 1 | -1;
  readonly shell: ShellDictionary;
  /** URL publique localisée — à utiliser pour tous les `Link`. */
  readonly href: (route: RouteId, slug?: string) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  shell,
  children,
}: {
  locale: Locale;
  shell: ShellDictionary;
  children: ReactNode;
}) {
  // La langue vient de l'URL : la valeur est stable pour toute la navigation
  // d'une même langue, inutile de la mémoriser.
  const value: I18nValue = {
    locale,
    dir: directionOf(locale),
    rtl: isRtl(locale),
    axis: axisOf(locale),
    shell,
    href: (route, slug) => path(locale, route, slug),
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n doit être utilisé à l'intérieur de <I18nProvider>.");
  return value;
}
