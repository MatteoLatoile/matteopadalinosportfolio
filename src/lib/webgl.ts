/**
 * Détection WebGL2 sans dépendance.
 * Le site doit rester entièrement fonctionnel quand cette fonction renvoie false.
 */
export function supportsWebGL2(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/** Appareil contraint : on réduit la densité de particules et le DPR. */
export function isConstrainedDevice(): boolean {
  if (typeof window === "undefined") return true;

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.matchMedia("(max-width: 860px)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;

  return coarse || narrow || cores <= 4 || (memory !== undefined && memory <= 4);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
