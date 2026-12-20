/**
 * Repères techniques.
 *
 * Trois motifs SVG générés par le code, rendus côté serveur et déterministes
 * (même sortie au serveur et au client, donc aucune divergence d'hydratation).
 * Aucun n'encode d'information réelle : ce sont des signes graphiques.
 */

const round = (value: number) => Math.round(value * 100) / 100;

/** Générateur congruentiel : reproductible, sans dépendance. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/* -------------------------------------------------------------------------- */

/**
 * Code-barres décoratif. Largeurs tirées d'une graine fixe : il n'encode rien
 * et ne prétend pas être lisible par un scanner.
 */
export function Barcode({ className }: { className?: string }) {
  const random = seeded(610919);
  const bars: Array<{ x: number; w: number }> = [];
  let cursor = 0;

  while (cursor < 300) {
    const w = random() < 0.32 ? 3 : random() < 0.6 ? 2 : 1;
    bars.push({ x: cursor, w });
    cursor += w + (random() < 0.45 ? 2 : 1);
  }

  return (
    <svg
      viewBox={`0 0 ${cursor} 28`}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y="0" width={bar.w} height="28" fill="currentColor" />
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

/** Projection isométrique d'un point (x, y, z) sur le plan de l'écran. */
function iso(x: number, y: number, z: number): [number, number] {
  const k = Math.cos(Math.PI / 6);
  return [(x - z) * k, (x + z) * 0.5 - y];
}

/**
 * Structure filaire isométrique : un cube, son volume prolongé et quelques
 * arêtes de construction. Dessinée en menthe, elle sert de repère spatial
 * derrière la typographie.
 */
export function IsoFrame({ className }: { className?: string }) {
  const s = 1;
  const corners: Record<string, [number, number]> = {
    a: iso(0, 0, 0),
    b: iso(s, 0, 0),
    c: iso(s, 0, s),
    d: iso(0, 0, s),
    e: iso(0, s, 0),
    f: iso(s, s, 0),
    g: iso(s, s, s),
    h: iso(0, s, s),
    // Volume prolongé vers le haut : l'arête sort du cadre.
    i: iso(s, s * 2.1, 0),
    j: iso(0, s * 2.1, 0),
  };

  const edges: Array<[string, string]> = [
    ["a", "b"], ["b", "c"], ["c", "d"], ["d", "a"],
    ["e", "f"], ["f", "g"], ["g", "h"], ["h", "e"],
    ["a", "e"], ["b", "f"], ["c", "g"], ["d", "h"],
    ["e", "j"], ["f", "i"], ["i", "j"],
    ["a", "g"], ["b", "h"],
  ];

  return (
    <svg
      viewBox="-1.9 -2.5 3.8 4.2"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="0.009" fill="none" vectorEffect="non-scaling-stroke">
        {edges.map(([from, to]) => (
          <line
            key={`${from}${to}`}
            x1={round(corners[from][0])}
            y1={round(corners[from][1])}
            x2={round(corners[to][0])}
            y2={round(corners[to][1])}
          />
        ))}
        {/* Repères de mesure aux sommets. */}
        {["a", "c", "g", "i"].map((key) => (
          <circle key={key} cx={round(corners[key][0])} cy={round(corners[key][1])} r="0.022" />
        ))}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Trame topographique : courbes de niveau d'un champ de sinusoïdes. Donne au
 * fond la matière d'un relevé imprimé, sans image externe.
 */
export function TopoField({ className }: { className?: string }) {
  const width = 1200;
  const height = 760;
  const levels = 26;
  const step = 10;

  const field = (x: number, level: number) => {
    const u = x / width;
    return (
      Math.sin(u * 7.3 + level * 0.41) * 26 +
      Math.sin(u * 13.7 + level * 0.82 + 1.7) * 13 +
      Math.sin(u * 23.1 + level * 0.23 + 3.1) * 6 +
      Math.sin(u * 3.1 + level * 1.07) * 34
    );
  };

  const paths: string[] = [];
  for (let level = 0; level < levels; level += 1) {
    const base = (level / (levels - 1)) * (height + 180) - 90;
    let d = "";
    for (let x = 0; x <= width; x += step) {
      const y = base + field(x, level);
      d += `${x === 0 ? "M" : "L"}${x} ${round(y)}`;
    }
    paths.push(d);
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1" fill="none">
        {paths.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Signe circulaire du logotype.
 *
 * Volontairement pas un ® : ce symbole affirmerait une marque déposée. Celui-ci
 * est un repère géométrique dessiné pour ce site.
 */
export function RingMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="9" />
      <circle cx="50" cy="50" r="13" fill="currentColor" />
    </svg>
  );
}
