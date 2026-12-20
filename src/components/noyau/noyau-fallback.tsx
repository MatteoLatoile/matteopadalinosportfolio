import { PATH, pathPoint, liquidWidth } from "./path";

/**
 * Repli statique du Noyau — rendu côté serveur, sans WebGL ni JavaScript.
 *
 * La silhouette est calculée avec la même équation que l'anneau 3D : en
 * l'absence de WebGL ou en mouvement réduit, la composition reste la même
 * sculpture, simplement figée. Forme abstraite, aucune figure.
 */

const GAP_CENTER = 0;
const GAP_HALF = 0.008;
const STATIONS = 260;
const THICKNESS = 0.225;

const round = (value: number) => Math.round(value * 1000) / 1000;

function sectionWidth(t: number, s: number): number {
  return liquidWidth(t, s, THICKNESS);
}

/** Ruban à largeur variable : deux offsets de part et d'autre de la ligne centrale. */
function buildSilhouette(): string {
  const tStart = GAP_CENTER + GAP_HALF;
  const tEnd = GAP_CENTER - GAP_HALF + 1;

  const outer: Array<[number, number]> = [];
  const inner: Array<[number, number]> = [];
  const point: [number, number, number] = [0, 0, 0];
  const ahead: [number, number, number] = [0, 0, 0];
  const behind: [number, number, number] = [0, 0, 0];

  for (let i = 0; i <= STATIONS; i += 1) {
    const s = i / STATIONS;
    const t = tStart + (tEnd - tStart) * s;

    pathPoint(t, point);
    pathPoint(t + 1e-3, ahead);
    pathPoint(t - 1e-3, behind);

    const dx = ahead[0] - behind[0];
    const dy = ahead[1] - behind[1];
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length;
    const ny = dx / length;

    const width = sectionWidth(t, s);
    outer.push([point[0] + nx * width, point[1] + ny * width]);
    inner.push([point[0] - nx * width, point[1] - ny * width]);
  }

  const forward = outer.map(([x, y], i) => `${i === 0 ? "M" : "L"}${round(x)} ${round(-y)}`).join("");
  const backward = inner
    .reverse()
    .map(([x, y]) => `L${round(x)} ${round(-y)}`)
    .join("");

  return `${forward}${backward}Z`;
}

/** Champ radial figé — positions déterministes, donc identiques serveur et client. */
function buildField(): Array<{ x: number; y: number; r: number; o: number }> {
  const dots: Array<{ x: number; y: number; r: number; o: number }> = [];
  let seed = 20261219;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const point: [number, number, number] = [0, 0, 0];

  for (let i = 0; i < 13; i += 1) {
    const t = random();
    const angle = random() * Math.PI * 2;
    const amplitude = 0.1 + Math.pow(random(), 1.7) * 0.3;

    pathPoint(t, point);
    dots.push({
      x: point[0] + Math.cos(angle) * amplitude,
      y: -(point[1] + Math.sin(angle) * amplitude * 0.82),
      r: 0.014 + Math.pow(random(), 2.2) * 0.05,
      o: 0.5 + random() * 0.5,
    });
  }

  return dots;
}

const silhouette = buildSilhouette();
const field = buildField();
const viewBox = `${round(-PATH.rx * 1.15)} ${round(-PATH.ry * 1.3)} ${round(PATH.rx * 2.3)} ${round(PATH.ry * 2.6)}`;

export function NoyauFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Dégradé de studio : plafond clair, bande d'horizon sombre, sol.
            C'est la même lecture que le shader, mise à plat. */}
        <linearGradient id="noyau-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#d7dbda" />
          <stop offset="0.47" stopColor="#2c3037" />
          <stop offset="0.56" stopColor="#5d6a66" />
          <stop offset="0.72" stopColor="#c8d4cf" />
          <stop offset="1" stopColor="#f2f4f3" />
        </linearGradient>
        <radialGradient id="noyau-bead" cx="0.34" cy="0.28" r="0.78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#c9d0cd" />
          <stop offset="0.74" stopColor="#4a5055" />
          <stop offset="1" stopColor="#8e9794" />
        </radialGradient>
        <radialGradient id="noyau-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7ff0ca" stopOpacity="0.34" />
          <stop offset="0.6" stopColor="#7ff0ca" stopOpacity="0.1" />
          <stop offset="1" stopColor="#7ff0ca" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo menthe diffus */}
      <ellipse cx="0" cy="0" rx={round(PATH.rx * 0.98)} ry={round(PATH.ry * 0.98)} fill="url(#noyau-halo)" />

      {/* Gouttes figées autour de l'anneau */}
      <g>
        {field.map((dot, index) => (
          <circle
            key={index}
            cx={round(dot.x)}
            cy={round(dot.y)}
            r={round(dot.r)}
            fill="url(#noyau-bead)"
            opacity={round(dot.o)}
          />
        ))}
      </g>

      {/* Silhouette de l'anneau, brèche comprise */}
      <path d={silhouette} fill="url(#noyau-chrome)" stroke="#9aa2a0" strokeWidth="0.004" />
    </svg>
  );
}


