/**
 * Meshes a star-shaped implicit solid: a subdivided cube is projected onto
 * the surface along rays from an interior point, and normals come from the
 * gradient of the field, so shading is smooth at any density.
 */
import { BoxGeometry, BufferAttribute, type BufferGeometry } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Field } from '../fields';

export interface SolidOptions {
  field: Field;
  /** A point from which the whole surface is visible from inside. */
  centre: readonly [number, number, number];
  /** Segments per cube edge. */
  segments: number;
  /** Stretch of the ray directions, to even out the mesh on long solids. */
  stretch?: readonly [number, number, number];
  /** Extra stretch for rays that point up (denser occlusal surface when below 1). */
  upBias?: number;
  /** Longest ray. */
  reach?: number;
}

const EPS = 1e-4;

/** Where the ray from the centre along (dx, dy, dz) leaves the solid. */
export function castToSurface(
  field: Field,
  centre: readonly [number, number, number],
  dx: number,
  dy: number,
  dz: number,
  reach: number,
  out: Float32Array | number[],
  offset: number,
): void {
  const len = Math.hypot(dx, dy, dz) || 1;
  dx /= len;
  dy /= len;
  dz /= len;
  let lo = 0;
  let hi = reach;
  for (let k = 0; k < 40; k++) {
    const mid = (lo + hi) * 0.5;
    if (field(centre[0] + dx * mid, centre[1] + dy * mid, centre[2] + dz * mid) < 0) lo = mid;
    else hi = mid;
  }
  const t = (lo + hi) * 0.5;
  out[offset] = centre[0] + dx * t;
  out[offset + 1] = centre[1] + dy * t;
  out[offset + 2] = centre[2] + dz * t;
}

export function gradient(field: Field, x: number, y: number, z: number, out: Float32Array | number[], offset: number): void {
  const gx = field(x + EPS, y, z) - field(x - EPS, y, z);
  const gy = field(x, y + EPS, z) - field(x, y - EPS, z);
  const gz = field(x, y, z + EPS) - field(x, y, z - EPS);
  const l = Math.hypot(gx, gy, gz) || 1;
  out[offset] = gx / l;
  out[offset + 1] = gy / l;
  out[offset + 2] = gz / l;
}

/** Indexed geometry with `position` and `normal`. Quads are two triangles: (a, b, d) and (b, c, d). */
export function createSolidGeometry(o: SolidOptions): BufferGeometry {
  const box = new BoxGeometry(2, 2, 2, o.segments, o.segments, o.segments);
  box.deleteAttribute('normal');
  box.deleteAttribute('uv');
  const geometry = mergeVertices(box, 1e-5);
  box.dispose();

  const position = geometry.getAttribute('position') as BufferAttribute;
  const count = position.count;
  const positions = position.array as Float32Array;
  const normals = new Float32Array(count * 3);
  const [sx, sy, sz] = o.stretch ?? [1, 1, 1];
  const upBias = o.upBias ?? 1;
  const reach = o.reach ?? 3;

  for (let i = 0; i < count; i++) {
    const dx = positions[i * 3] * sx;
    let dy = positions[i * 3 + 1] * sy;
    const dz = positions[i * 3 + 2] * sz;
    if (dy > 0) dy *= upBias;
    castToSurface(o.field, o.centre, dx, dy, dz, reach, positions, i * 3);
    gradient(o.field, positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2], normals, i * 3);
  }
  position.needsUpdate = true;
  geometry.setAttribute('normal', new BufferAttribute(normals, 3));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/** Positions of the unique edges of an indexed mesh, as line segment pairs. `quads` leaves out each quad's diagonal. */
export function edgePositions(geometry: BufferGeometry, quads: boolean, keep?: (triangle: number) => boolean): Float32Array {
  const index = geometry.getIndex()!;
  const position = geometry.getAttribute('position');
  const seen = new Set<number>();
  const out: number[] = [];
  const n = position.count;
  const add = (a: number, b: number) => {
    const key = a < b ? a * n + b : b * n + a;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(position.getX(a), position.getY(a), position.getZ(a), position.getX(b), position.getY(b), position.getZ(b));
  };
  if (quads) {
    for (let i = 0; i < index.count; i += 6) {
      // BoxGeometry writes each quad as (a, b, d), (b, c, d): b-d is the diagonal.
      const a = index.getX(i);
      const b = index.getX(i + 1);
      const d = index.getX(i + 2);
      const c = index.getX(i + 4);
      add(a, b);
      add(b, c);
      add(c, d);
      add(d, a);
    }
  } else {
    for (let i = 0; i < index.count; i += 3) {
      if (keep && !keep(i / 3)) continue;
      const a = index.getX(i);
      const b = index.getX(i + 1);
      const c = index.getX(i + 2);
      add(a, b);
      add(b, c);
      add(c, a);
    }
  }
  return new Float32Array(out);
}
