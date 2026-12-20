import type { Locale } from "./config";
import { isRtl } from "./config";

/**
 * Glyphes directionnels.
 *
 * Les flèches sont du texte, pas des icônes : plutôt que de les retourner en
 * CSS (ce qui entrerait en conflit avec les `transform` d'animation déjà
 * posées), on choisit le caractère correspondant au sens de lecture.
 */
export type Glyphs = {
  /** Flèche d'ouverture, en diagonale montante vers l'extérieur. */
  readonly open: string;
  /** Même flèche, état sélectionné : diagonale descendante vers l'intérieur. */
  readonly openActive: string;
  /** Retour en arrière dans un parcours. */
  readonly back: string;
  /** Avancer dans un parcours. */
  readonly forward: string;
  /** Descendre vers la suite de la page — jamais inversé. */
  readonly down: string;
  /** Lecture d'une séquence. */
  readonly play: string;
  /** Rotation à appliquer à `open` lorsqu'un état actif la fait pivoter. */
  readonly spin: string;
};

const ltr: Glyphs = { open: "↗", openActive: "↘", back: "←", forward: "→", down: "↓", play: "▶", spin: "45deg" };
const rtl: Glyphs = { open: "↖", openActive: "↙", back: "→", forward: "←", down: "↓", play: "◀", spin: "-45deg" };

export const glyphsFor = (locale: Locale): Glyphs => (isRtl(locale) ? rtl : ltr);

/**
 * Détection d'écriture arabe.
 *
 * L'arabe ne supporte pas l'interlettrage (il brise les ligatures) : la feuille
 * de styles le neutralise pour toute la version arabe. Les libellés purement
 * latins — noms de technologies, titres de projets comme GEO CINEMA — peuvent
 * en revanche conserver leur chasse d'origine ; ce marqueur permet de les
 * réactiver au cas par cas.
 */
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export const isLatinOnly = (text: string): boolean => !ARABIC.test(text);

/** Attribut à étaler sur un élément dont le contenu est purement latin. */
export function latin(text: string): { "data-latin"?: "" } {
  return isLatinOnly(text) ? { "data-latin": "" } : {};
}
