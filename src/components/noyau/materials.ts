import * as THREE from "three";
import { PATH_GLSL, pathPoint } from "./path";

/**
 * Matériaux du Noyau — chrome liquide, écrits à la main.
 *
 * Le chrome ne se simule pas avec des lampes : il reflète son environnement.
 * Plutôt que de charger une carte d'environnement (un fichier de plus, et du
 * réseau au chargement), la scène de studio est calculée dans le shader :
 * plafond clair, bande d'horizon sombre, sol, et deux boîtes à lumière. C'est
 * la bande sombre qui fait lire le métal poli.
 *
 * Aucune passe de post-traitement : les perles chromées sont ombrées dans leur
 * propre fragment, le grain est un overlay CSS.
 */

const TONEMAP_GLSL = /* glsl */ `
// ACES approché puis encodage sRGB. Le canvas est réglé en espace linéaire,
// la conversion est donc faite ici, une seule fois.
vec3 noyauTonemap(vec3 color) {
  vec3 mapped = clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0);
  return pow(mapped, vec3(1.0 / 2.2));
}
`;

/** Environnement de studio, partagé par l'anneau et les perles. */
const ENVIRONMENT_GLSL = /* glsl */ `
uniform vec3 uMint;

vec3 studioEnvironment(vec3 dir) {
  float y = clamp(dir.y, -1.0, 1.0);

  // Studio franchement bi-zone : plafond blanc au-dessus d'une ligne haute,
  // tout le reste sombre, sol clair rasant tout en bas. C'est ce contraste
  // net — et pas un dégradé doux — qui fait lire le chrome.
  vec3 env = mix(vec3(0.035, 0.042, 0.055), vec3(1.08), smoothstep(0.04, 0.42, y));
  env = mix(env, vec3(0.74, 0.76, 0.75), (1.0 - smoothstep(-0.92, -0.3, y)));

  // Mur sombre derrière la caméra : seconde zone noire, qui balaie la pièce
  // quand elle tourne.
  env *= 1.0 - smoothstep(0.2, 0.92, -dir.z) * 0.62;

  // Deux boîtes à lumière : les reflets allongés qui signent le chrome.
  float key = smoothstep(0.72, 0.995, dot(dir, normalize(vec3(-0.45, 0.80, 0.40))));
  float kick = smoothstep(0.88, 1.0, dot(dir, normalize(vec3(0.72, 0.22, -0.45))));
  env += vec3(1.0) * key * 1.5;
  env += vec3(0.86, 1.0, 0.95) * kick * 1.1;

  // Teinte menthe dans les valeurs moyennes, là où la référence la montre.
  float mid = 1.0 - abs(y);
  env = mix(env, env * uMint * 1.18, mid * mid * 0.45);

  return env;
}
`;

const ringVertex = /* glsl */ `
attribute vec3 aSurf;

varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vSurf;

void main() {
  vSurf = aSurf;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const ringFragment = /* glsl */ `
precision highp float;

uniform float uDisperse;
uniform float uCore;

varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vSurf;

${ENVIRONMENT_GLSL}
${TONEMAP_GLSL}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 r = reflect(-v, n);
  float isCap = vSurf.z;

  // Strates : bandes de poli orientées dans la section. Elles modulent la
  // netteté du reflet, pas sa couleur — le reflet file ainsi le long de la
  // pièce, comme sur un profilé usiné puis poli.
  float lamination = step(0.5, fract(vSurf.y * 9.0));
  float turning = pow(abs(sin(vSurf.x * 3.14159265 * 96.0)), 6.0);
  float groove = pow(abs(sin(vSurf.x * 3.14159265 * 20.0)), 8.0);
  float rough = 0.025 + 0.008 * groove + 0.004 * turning + 0.002 * lamination;
  rough = mix(rough, 0.035, isCap);

  // Reflet net contre reflet diffus : la rugosité fait glisser de l'un à l'autre.
  vec3 sharp = studioEnvironment(r);
  vec3 soft = studioEnvironment(normalize(mix(r, n, 0.8)));
  vec3 env = mix(sharp, soft, clamp(rough * 1.7, 0.0, 1.0));

  // Chrome : réflectance quasi totale, Fresnel marqué sur les bords.
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 f0 = mix(vec3(0.93, 0.945, 0.955), vec3(0.93), isCap);
  vec3 reflectance = f0 + (1.0 - f0) * fresnel;

  vec3 color = env * reflectance;

  // Liseré menthe sur l'arête : rappel de la couleur d'accent, tenu court.
  color = mix(color, uMint * 1.05, fresnel * 0.16 * uCore);

  // Faces de coupe : métal brut, non poli.
  color = mix(color, studioEnvironment(n) * 0.72, isCap * 0.05);

  // Au scroll, la sculpture s'efface vers le fond clair — elle ne se disloque pas.
  color = mix(color, vec3(0.98), uDisperse * 0.55);

  gl_FragColor = vec4(noyauTonemap(color), 1.0);
}
`;

const beadVertex = /* glsl */ `
precision highp float;

attribute vec4 aSeed;
attribute vec3 aRandom;

uniform float uTime;
uniform float uFlow;
uniform float uDisperse;
uniform float uSize;
uniform float uScale;
uniform float uMaxSize;

varying float vAlpha;
varying float vTint;

${PATH_GLSL}

void main() {
  // Avance le long de la trajectoire de l'anneau, à vitesse propre.
  float t = fract(aSeed.x + uTime * aSeed.w * uFlow);

  vec3 center = noyauPath(t);
  vec3 tang = noyauTangent(t);
  vec3 ref = abs(tang.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  vec3 nrm = normalize(cross(ref, tang));
  vec3 bin = normalize(cross(tang, nrm));

  // Orbite hélicoïdale autour de la ligne centrale : les gouttes suivent
  // l'anneau au lieu de flotter au hasard.
  float angle = aSeed.y + uTime * 0.32 * aSeed.w + t * 9.0;
  float amp = aSeed.z * (0.88 + 0.12 * sin(uTime * 0.7 + aSeed.y));
  vec3 pos = center + (nrm * cos(angle) + bin * sin(angle)) * amp;

  // Dispersion progressive vers les projets, sans impulsion ni éclatement.
  float spread = uDisperse * uDisperse;
  vec3 outward = normalize(vec3(center.xy, center.z * 0.35) + 1e-4);
  pos += outward * spread * (0.3 + aRandom.z * 0.95);
  pos.z += (aRandom.z - 0.5) * spread * 0.45;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  vTint = aRandom.z;
  vAlpha = aRandom.y * (1.0 - smoothstep(0.1, 0.9, uDisperse));

  gl_PointSize = clamp(uSize * aRandom.x * uScale / max(-mv.z, 0.05), 1.0, uMaxSize);
}
`;

const beadFragment = /* glsl */ `
precision highp float;

uniform vec3 uBeadDark;
uniform vec3 uBeadLight;

varying float vAlpha;
varying float vTint;

${TONEMAP_GLSL}

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  // Chaque point est ombré comme une bille : normale reconstruite dans le
  // sprite, dégradé de studio, point spéculaire. Sur fond clair, c'est ce
  // modelé qui fait lire des gouttes de métal plutôt que de la poussière.
  vec3 bn = vec3(p.x, -p.y, sqrt(max(1.0 - r2, 0.0)));
  float vertical = smoothstep(0.08, 0.92, bn.y * 0.5 + 0.5);

  vec3 color = mix(uBeadDark, uBeadLight, vertical);
  float spec = pow(max(dot(bn, normalize(vec3(-0.42, 0.74, 0.52))), 0.0), 26.0);
  color += vec3(1.0) * spec * 0.95;

  // Bord assombri : la goutte se détache du papier.
  color *= mix(0.72, 1.0, (1.0 - smoothstep(0.45, 1.0, r2)));

  float alpha = (1.0 - smoothstep(0.82, 1.0, r2)) * vAlpha * mix(0.75, 1.0, vTint);
  gl_FragColor = vec4(noyauTonemap(color), alpha);
}
`;

const MINT = new THREE.Color("#7ff0ca");

export function createRingMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: ringVertex,
    fragmentShader: ringFragment,
    uniforms: {
      uMint: { value: MINT.clone() },
      uCore: { value: 1 },
      uDisperse: { value: 0 },
    },
  });
}

export function createFilamentMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: beadVertex,
    fragmentShader: beadFragment,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uFlow: { value: 1 },
      uDisperse: { value: 0 },
      uSize: { value: 1.7 },
      uScale: { value: 300 },
      uMaxSize: { value: 26 },
      uBeadDark: { value: new THREE.Color("#2e323a") },
      uBeadLight: { value: new THREE.Color("#f4f6f5") },
    },
  });
}

/**
 * Champ de gouttes : un seul BufferGeometry, attributs préalloués.
 * Aucun composant React par particule, aucune allocation par frame.
 */
export function buildFilamentGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const randoms = new Float32Array(count * 3);
  const scratch: [number, number, number] = [0, 0, 0];

  for (let i = 0; i < count; i += 1) {
    const t0 = Math.random();

    // Trois populations : gouttes collées à la matière, orbite moyenne, et
    // quelques satellites détachés.
    const roll = Math.random();
    const amplitude =
      roll < 0.34
        ? 0.085 + Math.random() * 0.055
        : roll < 0.84
          ? 0.14 + Math.random() * 0.11
          : 0.26 + Math.random() * 0.2;

    seeds[i * 4] = t0;
    seeds[i * 4 + 1] = Math.random() * Math.PI * 2;
    seeds[i * 4 + 2] = amplitude;
    seeds[i * 4 + 3] = 0.1 + Math.random() * 0.22;

    // Tailles très variées : quelques grosses gouttes, beaucoup de fines.
    randoms[i * 3] = 0.22 + Math.pow(Math.random(), 3.2) * 2.6;
    randoms[i * 3 + 1] = 0.55 + Math.random() * 0.45;
    randoms[i * 3 + 2] = Math.random();

    pathPoint(t0, scratch);
    positions[i * 3] = scratch[0];
    positions[i * 3 + 1] = scratch[1];
    positions[i * 3 + 2] = scratch[2];
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 3));
  geometry.computeBoundingSphere();
  return geometry;
}

