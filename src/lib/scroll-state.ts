/**
 * État partagé entre le DOM et la scène 3D.
 *
 * Un seul système de scroll pilote le site : ScrollTrigger écrit ici, la boucle
 * de rendu Three.js lit. Objet mutable volontairement — aucun re-render React
 * par frame, aucune allocation.
 */
export const scrollState = {
  /** 0 → 1 : progression de la sortie du hero vers la section Projets. */
  heroExit: 0,
  /** Pointeur normalisé -1 → 1, origine au centre de la fenêtre. */
  pointerX: 0,
  pointerY: 0,
  /** Le pointeur a-t-il bougé au moins une fois (évite un recentrage brutal). */
  pointerActive: false,
};

export type ScrollState = typeof scrollState;
