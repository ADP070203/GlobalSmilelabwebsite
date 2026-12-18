/**
 * The dental model: the prepared tooth on a sawn section of the arch, with
 * half a neighbour on each side. Built twice from the same solids: as the
 * printed model the crown is fitted on, and as the scan it starts from
 * (a point cloud and a triangle mesh).
 */
import { BufferAttribute, BufferGeometry } from 'three';
import { MODEL } from '../constants';
import {
  baseField,
  crownField,
  distalNeighbourField,
  insideAny,
  mesialNeighbourField,
  occlusionBy,
  stumpField,
  type Field,
} from '../fields';
import { castToSurface, createSolidGeometry, edgePositions, gradient, type SolidOptions } from './solid';

interface Part {
  name: string;
  field: Field;
  centre: readonly [number, number, number];
  stretch: readonly [number, number, number];
  reach: number;
  /** Segments: offline, real time, scan mesh. */
  segments: readonly [number, number, number];
  points: number;
}

const NEIGHBOUR_X = (0.52 + MODEL.endX) / 2;

const PARTS: Part[] = [
  { name: 'stump', field: stumpField, centre: [0, 0.02, 0], stretch: [1, 1, 1], reach: 1.2, segments: [96, 36, 11], points: 4200 },
  {
    name: 'mesial',
    field: mesialNeighbourField,
    centre: [NEIGHBOUR_X, 0.2, 0],
    stretch: [0.55, 1.1, 1],
    reach: 1.6,
    segments: [96, 36, 11],
    points: 3600,
  },
  {
    name: 'distal',
    field: distalNeighbourField,
    centre: [-NEIGHBOUR_X, 0.2, 0],
    stretch: [0.55, 1.1, 1],
    reach: 1.6,
    segments: [96, 36, 11],
    points: 3600,
  },
  {
    name: 'base',
    field: baseField,
    centre: [0, -0.42, 0],
    stretch: [MODEL.endX, 0.34, MODEL.halfZ],
    reach: 2.4,
    segments: [112, 40, 26],
    points: 9000,
  },
];

const others = (part: Part) => PARTS.filter((p) => p !== part).map((p) => p.field);
const solid = (part: Part, segments: number): SolidOptions => ({
  field: part.field,
  centre: part.centre,
  stretch: part.stretch,
  reach: part.reach,
  segments,
});

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ModelGeometry {
  name: string;
  geometry: BufferGeometry;
}

/**
 * The printed model, one mesh per solid. `aAo` is the occlusion between the
 * solids (gum line, embrasures), `aCrown` the extra occlusion once the crown
 * is seated.
 */
export function createModelGeometries(quality: 'realtime' | 'offline'): ModelGeometry[] {
  const crown: Field[] = [crownField];
  return PARTS.map((part) => {
    const geometry = createSolidGeometry(solid(part, part.segments[quality === 'offline' ? 0 : 1]));
    const position = geometry.getAttribute('position');
    const normal = geometry.getAttribute('normal');
    const rest = others(part);
    const ao = new Float32Array(position.count);
    const seated = new Float32Array(position.count);
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = position.getZ(i);
      const nx = normal.getX(i);
      const ny = normal.getY(i);
      const nz = normal.getZ(i);
      ao[i] = occlusionBy(rest, x, y, z, nx, ny, nz);
      seated[i] = occlusionBy(crown, x, y, z, nx, ny, nz, 0.3);
    }
    geometry.setAttribute('aAo', new BufferAttribute(ao, 1));
    geometry.setAttribute('aCrown', new BufferAttribute(seated, 1));
    geometry.name = `model-${part.name}`;
    return { name: part.name, geometry };
  });
}

/** The ragged lower edge of the scan. */
function scanFloor(x: number, z: number): number {
  return MODEL.scanFloorY + 0.05 * Math.sin(x * 7.3 + 1.0) * Math.cos(z * 5.1 + 0.4) + 0.03 * Math.sin(x * 17.0 + z * 13.0);
}

/** Outside what the scanner recorded: below the ragged edge, or on a sawn end. */
function unscanned(x: number, y: number, z: number): boolean {
  return y < scanFloor(x, z) || Math.abs(x) > MODEL.endX - 0.02;
}

export interface ScanGeometries {
  /** `position`, `normal`, `aSeed`. */
  points: BufferGeometry;
  /** The triangle mesh, for the faint surface and for hiding what is behind it. */
  surface: BufferGeometry;
  /** Line segment pairs of the triangle edges. */
  edges: BufferGeometry;
}

/** `detail` scales the density of the mesh and the point cloud (1 = desktop frames, lower for the small phone frames). */
export function createScanGeometries(detail = 1): ScanGeometries {
  const random = mulberry32(20);
  const pointPositions: number[] = [];
  const pointNormals: number[] = [];
  const pointSeeds: number[] = [];
  const surfacePositions: number[] = [];
  const surfaceNormals: number[] = [];
  const edgeChunks: Float32Array[] = [];
  const p = [0, 0, 0];
  const n = [0, 0, 0];

  for (const part of PARTS) {
    const rest = others(part);

    const pointCount = Math.round(part.points * detail * detail);
    for (let i = 0; i < pointCount; i++) {
      // Uniform direction on the sphere, stretched like the mesh.
      const u = random() * 2 - 1;
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      castToSurface(
        part.field,
        part.centre,
        r * Math.cos(a) * part.stretch[0],
        u * part.stretch[1],
        r * Math.sin(a) * part.stretch[2],
        part.reach,
        p,
        0,
      );
      const seed = random();
      if (unscanned(p[0], p[1], p[2]) || insideAny(rest, p[0], p[1], p[2])) continue;
      gradient(part.field, p[0], p[1], p[2], n, 0);
      pointPositions.push(p[0], p[1], p[2]);
      pointNormals.push(n[0], n[1], n[2]);
      pointSeeds.push(seed);
    }

    const coarse = createSolidGeometry(solid(part, Math.max(6, Math.round(part.segments[2] * detail))));
    const position = coarse.getAttribute('position');
    const normal = coarse.getAttribute('normal');
    const index = coarse.getIndex()!;
    const out = new Uint8Array(position.count);
    const buried = new Uint8Array(position.count);
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = position.getZ(i);
      out[i] = unscanned(x, y, z) ? 1 : 0;
      buried[i] = insideAny(rest, x, y, z, 0.02) ? 1 : 0;
    }
    const keep = (triangle: number) => {
      const a = index.getX(triangle * 3);
      const b = index.getX(triangle * 3 + 1);
      const c = index.getX(triangle * 3 + 2);
      if (out[a] || out[b] || out[c]) return false;
      return !(buried[a] && buried[b] && buried[c]);
    };
    for (let t = 0; t < index.count / 3; t++) {
      if (!keep(t)) continue;
      for (let k = 0; k < 3; k++) {
        const v = index.getX(t * 3 + k);
        surfacePositions.push(position.getX(v), position.getY(v), position.getZ(v));
        surfaceNormals.push(normal.getX(v), normal.getY(v), normal.getZ(v));
      }
    }
    edgeChunks.push(edgePositions(coarse, false, keep));
    coarse.dispose();
  }

  const points = new BufferGeometry();
  points.setAttribute('position', new BufferAttribute(new Float32Array(pointPositions), 3));
  points.setAttribute('normal', new BufferAttribute(new Float32Array(pointNormals), 3));
  points.setAttribute('aSeed', new BufferAttribute(new Float32Array(pointSeeds), 1));

  const surface = new BufferGeometry();
  surface.setAttribute('position', new BufferAttribute(new Float32Array(surfacePositions), 3));
  surface.setAttribute('normal', new BufferAttribute(new Float32Array(surfaceNormals), 3));

  const total = edgeChunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const merged = new Float32Array(total);
  let offset = 0;
  for (const chunk of edgeChunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }
  const edges = new BufferGeometry();
  edges.setAttribute('position', new BufferAttribute(merged, 3));

  for (const g of [points, surface, edges]) {
    g.computeBoundingBox();
    g.computeBoundingSphere();
  }
  return { points, surface, edges };
}
