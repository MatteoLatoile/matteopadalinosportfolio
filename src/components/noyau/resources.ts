import type * as THREE from "three";
import { buildFilamentGeometry, createFilamentMaterial, createRingMaterial } from "./materials";
import { buildRingGeometry, RING_PRESETS } from "./ring-geometry";

/**
 * Registre des ressources GPU du Noyau.
 *
 * Géométries, shaders et uniformes sont des objets WebGL : ils vivent en dehors
 * du cycle de rendu de React, sont mutés à chaque frame et libérés à la main.
 * Les garder ici plutôt que dans un hook évite de faire passer pour de l'état
 * React ce qui n'en est pas, et permet de réutiliser une géométrie déjà
 * construite si le canvas est remonté.
 *
 * Une seule sculpture est affichée à la fois : le registre n'a donc pas besoin
 * de compter ses utilisateurs.
 */

export type Quality = "full" | "reduced";

export type NoyauResources = {
  ringGeometry: THREE.BufferGeometry;
  ringMaterial: THREE.ShaderMaterial;
  filamentGeometry: THREE.BufferGeometry;
  filamentMaterial: THREE.ShaderMaterial;
};

const FILAMENT_COUNT: Record<Quality, number> = {
  full: 35,
  reduced: 16,
};

const registry = new Map<Quality, NoyauResources>();

/** Idempotent : construit au premier appel, renvoie la même instance ensuite. */
export function getNoyauResources(quality: Quality): NoyauResources {
  const existing = registry.get(quality);
  if (existing) return existing;

  const created: NoyauResources = {
    ringGeometry: buildRingGeometry(RING_PRESETS[quality]),
    ringMaterial: createRingMaterial(),
    filamentGeometry: buildFilamentGeometry(FILAMENT_COUNT[quality]),
    filamentMaterial: createFilamentMaterial(),
  };

  registry.set(quality, created);
  return created;
}

/** Libère la mémoire GPU. Un appel ultérieur à `getNoyauResources` reconstruit. */
export function releaseNoyauResources(quality: Quality): void {
  const entry = registry.get(quality);
  if (!entry) return;

  registry.delete(quality);
  entry.ringGeometry.dispose();
  entry.ringMaterial.dispose();
  entry.filamentGeometry.dispose();
  entry.filamentMaterial.dispose();
}

