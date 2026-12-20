import { notFound } from "next/navigation";

/**
 * Toute URL inconnue sous un préfixe de langue.
 *
 * Sans cette route, Next rendrait sa page 404 interne — en anglais, hors
 * maquette et sans `lang`/`dir`. En passant par ici, la frontière
 * `not-found.tsx` de `[locale]` prend le relais : page 404 traduite, dans la
 * direction de lecture et l'identité visuelle du site.
 */
export default function CatchAll(): never {
  notFound();
}
