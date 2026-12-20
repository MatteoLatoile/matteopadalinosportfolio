/**
 * Projets présentés dans la section « Projets ».
 *
 * Contrat de contenu : aucun résultat client, chiffre, témoignage ou capture
 * n'est inventé. `summary` et `facts` sont volontairement vides pour Nashra et
 * Siraj Orient — complète-les toi-même. Les champs vides ne sont pas rendus.
 *
 * Médias : dépose tes fichiers dans `public/media/` puis renseigne `media`.
 * - `ratio` est le format du cadre réservé dans la mise en page :
 *   "wide" (16/9, captures SaaS et vidéos), "tall" (4/5), "square" (1/1).
 * - Tant que `media` est vide, un cadre abstrait est affiché à la place.
 *   Ce n'est pas une fausse capture : aucune interface n'y est simulée.
 */

export type ProjectMedia = {
  /** Chemin depuis /public, ex. "/media/nashra-01.jpg" */
  src: string;
  /** Texte alternatif décrivant l'image. Obligatoire. */
  alt: string;
  width: number;
  height: number;
  /** Vidéo muette en boucle plutôt qu'une image. */
  video?: boolean;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Nature du travail, en quelques mots. */
  kind: string;
  /** Description rédigée. Vide = non rendue. */
  summary: string;
  /** Paires clé/valeur techniques. Vide = non rendues. */
  facts: ReadonlyArray<{ label: string; value: string }>;
  /** Lien externe réel, ou chaîne vide. */
  href: string;
  ratio: "wide" | "tall" | "square";
  media: ReadonlyArray<ProjectMedia>;
};

export const projects: ReadonlyArray<Project> = [
  {
    slug: "nashra",
    index: "01",
    title: "Nashra",
    kind: "Produit",
    summary: "",
    facts: [],
    href: "",
    ratio: "wide",
    media: [],
  },
  {
    slug: "siraj-orient",
    index: "02",
    title: "Siraj Orient",
    kind: "Produit",
    summary: "",
    facts: [],
    href: "",
    ratio: "wide",
    media: [],
  },
  {
    slug: "geo-cinema",
    index: "03",
    title: "GEO CINEMA",
    kind: "Laboratoire",
    // Seule information tirée du brief : la chaîne d'outils utilisée.
    summary:
      "Expérimentations de rendu documentaire et d'images générées par le code, avec KODACHROME comme second volet.",
    facts: [
      { label: "Outils", value: "Remotion, Blender" },
      { label: "Volets", value: "GEO CINEMA, KODACHROME" },
    ],
    href: "",
    ratio: "wide",
    media: [],
  },
];
