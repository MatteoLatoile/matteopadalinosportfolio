/**
 * Point unique de configuration du contenu factuel.
 *
 * Rien n'est inventé ici : chaque champ laissé vide n'est tout simplement pas
 * rendu par l'interface. Remplis-les quand tu veux les publier.
 */

export const site = {
  name: "Mattéo Padalino",
  role: "Consultant en solutions digitales et automatisation",

  /** Adresse de contact. Vide = aucun lien mailto n'est rendu. */
  email: "",

  /** Ville ou zone d'intervention affichée en pied de page. Vide = masqué. */
  location: "",

  /**
   * Liens externes. Ajoute uniquement des URL réelles ; une entrée sans `href`
   * est ignorée au rendu.
   */
  links: [
    { label: "GitHub", href: "" },
    { label: "LinkedIn", href: "" },
  ] satisfies ReadonlyArray<{ label: string; href: string }>,
} as const;

export type SiteLink = (typeof site.links)[number];

/** Liens réellement renseignés. */
export const activeLinks = site.links.filter((link) => link.href.length > 0);
