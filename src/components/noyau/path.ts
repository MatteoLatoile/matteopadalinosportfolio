/** Shared CPU and GLSL path for the liquid-metal sculpture. */
export const PATH = { rx: 1.48, ry: 1.08 } as const;
const TAU = Math.PI * 2;

export function pathPoint(t: number, out: [number, number, number]): [number, number, number] {
  const a = TAU * t;
  out[0] = 2.8 * t - 1.4;
  out[1] = 0.63 * Math.sin(a - 0.25) + 0.035 * Math.sin(2 * a + 0.8);
  out[2] = 0.19 * Math.cos(a + 0.9) + 0.035 * Math.sin(2 * a);
  return out;
}

export function pathTangent(t: number, out: [number, number, number]): [number, number, number] {
  const a = TAU * t;
  const x = 2.8;
  const y = 0.63 * TAU * Math.cos(a - 0.25) + 0.07 * TAU * Math.cos(2 * a + 0.8);
  const z = -0.19 * TAU * Math.sin(a + 0.9) + 0.07 * TAU * Math.cos(2 * a);
  const length = Math.hypot(x, y, z) || 1;
  out[0] = x / length; out[1] = y / length; out[2] = z / length;
  return out;
}

/** Large lobes, soft rounded tips, and narrow connecting bends. */
export function liquidWidth(t: number, s: number, thickness: number): number {
  const a = TAU * t;
  const inflate = 1 + 0.20 * Math.cos(2 * a + 0.55) + 0.07 * Math.sin(3 * a - 0.75);
  const tip = Math.min(1, s / 0.085, (1 - s) / 0.085);
  const roundTip = Math.sqrt(Math.max(0.001, 1 - (1 - tip) ** 2));
  return thickness * inflate * roundTip;
}

export const PATH_GLSL = /* glsl */ `
const float NOYAU_TAU = 6.28318530718;
vec3 noyauPath(float t) {
  float a = t * NOYAU_TAU;
  return vec3(
    2.8 * t - 1.4,
    0.63 * sin(a - 0.25) + 0.035 * sin(2.0 * a + 0.8),
    0.19 * cos(a + 0.9) + 0.035 * sin(2.0 * a)
  );
}
vec3 noyauTangent(float t) {
  const float eps = 1e-3;
  return normalize(noyauPath(t + eps) - noyauPath(t - eps));
}
`;



