import type fr from "./dictionaries/fr";

/**
 * Élargit les types littéraux d'un objet `as const` tout en conservant sa
 * structure exacte, y compris la longueur des tuples.
 *
 * Le dictionnaire français sert de contrat : les autres langues sont validées
 * par `satisfies Dictionary`, ce qui signale à la compilation toute clé
 * manquante, surnuméraire ou de forme différente.
 */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends object
        ? { readonly [K in keyof T]: Widen<T[K]> }
        : T;

export type Dictionary = Widen<typeof fr>;

/** Slice livrée à tous les composants client via le provider. */
export type ShellDictionary = {
  readonly siteName: Dictionary["meta"]["siteName"];
  readonly nav: Dictionary["nav"];
  readonly a11y: Dictionary["a11y"];
  readonly loader: Dictionary["loader"];
  /**
   * Titres affichés par le loader de transition, indexés par identifiant de
   * route puis par slug de projet. Construit côté serveur pour éviter
   * d'embarquer l'intégralité des études de cas dans le bundle client.
   */
  readonly loaderTitles: Readonly<Record<string, string>>;
};

export type CaseDictionary = Dictionary["cases"][keyof Dictionary["cases"]];
export type StudioDictionary = Dictionary["studio"];
export type ExpertiseDictionary = Dictionary["expertise"];
export type AboutDictionary = Dictionary["about"];
export type ContactDictionary = Dictionary["contact"];
export type GalleryDictionary = Dictionary["projects"]["gallery"];
export type StoryDictionary = Dictionary["projects"]["story"];
