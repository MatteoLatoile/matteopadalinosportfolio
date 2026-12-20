import * as THREE from "three";
import { PATH, pathPoint, pathTangent, liquidWidth } from "./path";

/**
 * Anneau « Noyau » — construit entièrement en code.
 *
 * Ce n'est pas un tore : la ligne centrale est une ellipse irrégulière et non
 * plane, la section tourne localement (torsion gaussienne), la matière est
 * creusée de strates, et une brèche asymétrique ouvre l'anneau sur deux faces
 * de coupe de tailles différentes.
 */

const TAU = Math.PI * 2;

/** Centre angulaire de la brèche — volontairement décentré. */
const GAP_CENTER = 0;
const GAP_HALF = 0.008;

export type RingOptions = {
  /** Stations le long de l'arc. */
  segments: number;
  /** Points de la section. */
  radial: number;
  /** Rayon moyen de la section. */
  thickness: number;
};

export const RING_PRESETS: Record<"full" | "reduced", RingOptions> = {
  full: { segments: 560, radial: 48, thickness: 0.225 },
  reduced: { segments: 320, radial: 32, thickness: 0.225 },
};

/** Torsion localisée : deux foyers, le reste de l'anneau n'est pas vrillé. */
function twistAt(t: number): number {
  const u = t - Math.floor(t);
  const a = (u - 0.21) / 0.075;
  const b = (u - 0.86) / 0.05;
  return 1.75 * Math.exp(-a * a) + 0.6 * Math.exp(-b * b);
}

/**
 * Profil de la section.
 * @param t position le long de l'anneau
 * @param s position normalisée le long de l'arc solide (0 et 1 = faces de coupe)
 * @param phi angle dans la section
 */
function sectionRadius(t: number, s: number, phi: number, thickness: number): number {
  const ellipse = 1 + 0.09 * Math.cos(2 * phi + t * 6.28);
  return liquidWidth(t, s, thickness) * ellipse;
}

export function buildRingGeometry(options: RingOptions): THREE.BufferGeometry {
  const { segments, radial, thickness } = options;

  const tStart = GAP_CENTER + GAP_HALF;
  const tEnd = GAP_CENTER - GAP_HALF + 1;

  const rows = segments + 1;
  const tubeVertices = rows * radial;
  const capVertices = 2 * (radial + 1);
  const total = tubeVertices + capVertices;

  // Buffers alloués une seule fois.
  const positions = new Float32Array(total * 3);
  const normals = new Float32Array(total * 3);
  const surf = new Float32Array(total * 3);

  const indices: number[] = [];

  // Repère à transport parallèle : évite le vrillage parasite d'un repère de Frenet.
  const tangent = new THREE.Vector3();
  const previousTangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const rotation = new THREE.Quaternion();
  const center = new THREE.Vector3();
  const scratch: [number, number, number] = [0, 0, 0];

  // Mémorise les anneaux de bord pour les faces de coupe.
  const capRings: Array<{ t: number; center: THREE.Vector3; tangent: THREE.Vector3 }> = [];

  for (let i = 0; i < rows; i += 1) {
    const s = i / segments;
    const t = tStart + (tEnd - tStart) * s;

    center.fromArray(pathPoint(t, scratch));
    tangent.fromArray(pathTangent(t, scratch));

    if (i === 0) {
      // Premier repère : n'importe quelle direction orthogonale fait l'affaire.
      const seed = Math.abs(tangent.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
      normal.copy(seed).cross(tangent).normalize();
    } else {
      rotation.setFromUnitVectors(previousTangent, tangent);
      normal.applyQuaternion(rotation);
      // Réorthogonalisation : empêche la dérive numérique sur 500 stations.
      normal.addScaledVector(tangent, -normal.dot(tangent)).normalize();
    }

    previousTangent.copy(tangent);
    binormal.copy(tangent).cross(normal).normalize();

    const twist = twistAt(t);

    for (let j = 0; j < radial; j += 1) {
      const phi = (j / radial) * TAU;
      const radius = sectionRadius(t, s, phi, thickness);
      const angle = phi + twist;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const offset = (i * radial + j) * 3;

      positions[offset] = center.x + (normal.x * cos + binormal.x * sin) * radius;
      positions[offset + 1] = center.y + (normal.y * cos + binormal.y * sin) * radius;
      positions[offset + 2] = center.z + (normal.z * cos + binormal.z * sin) * radius;

      surf[offset] = t - Math.floor(t);
      surf[offset + 1] = j / radial;
      surf[offset + 2] = 0;
    }

    if (i === 0 || i === rows - 1) {
      capRings.push({ t, center: center.clone(), tangent: tangent.clone() });
    }

    if (i < segments) {
      for (let j = 0; j < radial; j += 1) {
        const next = (j + 1) % radial;
        const a0 = i * radial + j;
        const a1 = i * radial + next;
        const b0 = (i + 1) * radial + j;
        const b1 = (i + 1) * radial + next;
        indices.push(a0, b0, b1, a0, b1, a1);
      }
    }
  }

  // Faces de coupe : sommets dupliqués pour obtenir une arête vive.
  capRings.forEach((cap, capIndex) => {
    const isHead = capIndex === 0;
    const base = tubeVertices + capIndex * (radial + 1);
    const sourceRow = isHead ? 0 : segments;
    const facing = isHead ? -1 : 1;

    const centerOffset = base * 3;
    positions[centerOffset] = cap.center.x;
    positions[centerOffset + 1] = cap.center.y;
    positions[centerOffset + 2] = cap.center.z;
    surf[centerOffset] = cap.t - Math.floor(cap.t);
    surf[centerOffset + 1] = 0;
    surf[centerOffset + 2] = 1;

    for (let j = 0; j < radial; j += 1) {
      const from = (sourceRow * radial + j) * 3;
      const to = (base + 1 + j) * 3;
      positions[to] = positions[from];
      positions[to + 1] = positions[from + 1];
      positions[to + 2] = positions[from + 2];
      surf[to] = surf[from];
      surf[to + 1] = surf[from + 1];
      surf[to + 2] = 1;
    }

    for (let j = 0; j < radial; j += 1) {
      const next = (j + 1) % radial;
      if (facing < 0) {
        indices.push(base, base + 1 + next, base + 1 + j);
      } else {
        indices.push(base, base + 1 + j, base + 1 + next);
      }
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("aSurf", new THREE.BufferAttribute(surf, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  // Les faces de coupe reçoivent leur propre normale, perpendiculaire à la coupe.
  const normalAttribute = geometry.getAttribute("normal") as THREE.BufferAttribute;
  capRings.forEach((cap, capIndex) => {
    const base = tubeVertices + capIndex * (radial + 1);
    const facing = capIndex === 0 ? -1 : 1;
    for (let j = 0; j <= radial; j += 1) {
      normalAttribute.setXYZ(
        base + j,
        cap.tangent.x * facing,
        cap.tangent.y * facing,
        cap.tangent.z * facing,
      );
    }
  });
  normalAttribute.needsUpdate = true;

  geometry.computeBoundingSphere();
  return geometry;
}

/** Rayon moyen de l'anneau — sert à cadrer la caméra et le champ de particules. */
export const RING_SCALE = Math.max(PATH.rx, PATH.ry);


