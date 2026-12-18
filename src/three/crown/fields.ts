/**
 * Implicit solids for the crown story. Pure maths, no Three.js.
 *
 * Every solid is `f(x, y, z) < 0` inside. The fields are close enough to a
 * signed distance near the surface for normals, baked occlusion and "is this
 * point inside that solid" tests. All share one coordinate system: the
 * crown's cervical margin is the plane y = 0, mesial is +x, buccal is +z.
 */
import { MODEL } from './constants';

export type Field = (x: number, y: number, z: number) => number;

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Polynomial smooth maximum with blend radius r. */
export function smax(a: number, b: number, r: number): number {
  const h = Math.max(r - Math.abs(a - b), 0) / r;
  return Math.max(a, b) + h * h * r * 0.25;
}

/** Cheap repeatable value noise, for the ragged edge of the scan. */
export function hash3(x: number, y: number, z: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

// ---------------------------------------------------------------------------
// Molar

interface Lobe {
  x: number;
  z: number;
  h: number;
  slope: number;
  ax: number;
  az: number;
  tip: number;
}

// Mesial = +x. Lingual cusps a little taller and sharper than the buccal ones,
// mesial a little taller than distal, as on a lower molar.
const LOBES: Lobe[] = [
  { x: 0.235, z: 0.2, h: 0.7, slope: 0.74, ax: 1.0, az: 0.9, tip: 0.1 }, // mesio-buccal
  { x: -0.25, z: 0.195, h: 0.668, slope: 0.72, ax: 1.0, az: 0.9, tip: 0.1 }, // disto-buccal
  { x: 0.24, z: -0.225, h: 0.72, slope: 0.78, ax: 1.0, az: 0.88, tip: 0.09 }, // mesio-lingual
  { x: -0.245, z: -0.22, h: 0.688, slope: 0.76, ax: 1.0, az: 0.88, tip: 0.09 }, // disto-lingual
  { x: 0.435, z: -0.01, h: 0.6, slope: 0.7, ax: 0.72, az: 3.4, tip: 0.09 }, // mesial marginal ridge
  { x: -0.445, z: -0.01, h: 0.586, slope: 0.7, ax: 0.72, az: 3.4, tip: 0.09 }, // distal marginal ridge
];

const FISSURE_SHARPNESS = 82;
const HALF_X = 0.5;
const HALF_Z = 0.455;
const PLAN_EXPONENT = 2.7;
const TOP_Y = 0.72;

export interface ToothSample {
  f: number;
  /** How much of the occlusal constraint is active here, 0 to 1. */
  topWeight: number;
  /** 0 on a cusp flank, about 1 in a fissure, about 2 where fissures cross. */
  crease: number;
  /** 0 to 1 inside the buccal and lingual grooves. */
  groove: number;
}

const lobeScratch = new Array<number>(LOBES.length).fill(0);

function occlusal(x: number, z: number, out: ToothSample): number {
  let hard = -Infinity;
  let sum = 0;
  for (let i = 0; i < LOBES.length; i++) {
    const l = LOBES[i];
    const dx = (x - l.x) / l.ax;
    const dz = (z - l.z) / l.az;
    const v = l.h - l.slope * (Math.sqrt(dx * dx + dz * dz + l.tip * l.tip) - l.tip);
    lobeScratch[i] = v;
    if (v > hard) hard = v;
  }
  for (let i = 0; i < LOBES.length; i++) sum += Math.exp(FISSURE_SHARPNESS * (lobeScratch[i] - hard));
  const excess = Math.log(sum) / FISSURE_SHARPNESS;
  out.crease = (excess * FISSURE_SHARPNESS) / Math.LN2;
  // Supplemental grooves: two short, shallow creases on each side of the
  // central fissure, fading toward the cusp tips and the marginal ridges.
  const fade = Math.exp(-(z * z) / (0.17 * 0.17)) * smoothstep(0.4, 0.2, Math.abs(x));
  const wave = Math.cos((x - 0.02) * 21.0 + z * 6.0);
  const supplemental = 0.012 * fade * smoothstep(0.55, 1.0, wave);
  out.crease += supplemental * 30;
  return hard + excess - supplemental;
}

/** Side wall radius factor at height y (1 at the height of contour). */
function sideProfile(y: number, wx: number): number {
  const c = 0.45 + 0.03 * wx;
  const d = TOP_Y - c;
  const bottom = -(0.24 + 0.04 * wx);
  const top = -(0.21 - 0.12 * wx);
  const b3 = (top / (d * d) - bottom / (c * c)) / (d + c);
  const a2 = bottom / (c * c) + b3 * c;
  // Below the margin the root trunk carries on almost straight.
  const u = Math.max(y, -0.06) - c;
  return 1 + a2 * u * u + b3 * u * u * u;
}

/** Plan radius of the tooth at height y: 1 on the side wall. */
function plan(x: number, z: number): number {
  const hx = HALF_X * (1 + 0.035 * (z / HALF_Z));
  const n = PLAN_EXPONENT;
  return Math.pow(Math.pow(Math.abs(x) / hx, n) + Math.pow(Math.abs(z) / HALF_Z, n), 1 / n);
}

/**
 * The molar. `baseY` is where it is cut flat: 0 for the crown (its margin),
 * lower for the neighbouring teeth, which carry on into the gum.
 */
export function toothSample(x: number, y: number, z: number, out: ToothSample, baseY = 0): ToothSample {
  const height = occlusal(x, z, out);
  const dTop = y - height;
  const grooveX = x + 0.008;
  const groove =
    (z > 0 ? 0.085 : 0.055) *
    Math.exp(-(grooveX * grooveX) / (0.07 * 0.07)) *
    smoothstep(0.06, 0.56, y) *
    smoothstep(0.12, 0.3, Math.abs(z));
  const wx = (x * x) / (x * x + z * z + 1e-6);
  const dSide = (plan(x, z) - (sideProfile(y, wx) - groove)) * 0.47;

  let f = smax(dTop, dSide, 0.065);
  f = smax(f, baseY - y, 0.018);

  out.f = f;
  out.groove = groove / 0.085;
  out.topWeight = smoothstep(-0.03, 0.03, dTop - dSide);
  return out;
}

const scratch: ToothSample = { f: 0, topWeight: 0, crease: 0, groove: 0 };

/** The crown: the molar cut flat at its margin. */
export const crownField: Field = (x, y, z) => toothSample(x, y, z, scratch, 0).f;

// ---------------------------------------------------------------------------
// The prepared tooth (stump)

/** Stump radius factor (same plan as the crown) at height y. */
function stumpProfile(y: number): number {
  const cervical = 0.705;
  if (y <= 0) return cervical;
  // Chamfer: a concave quarter curve from the margin in to the axial wall.
  const chamfer = 0.055;
  if (y < chamfer) {
    const t = y / chamfer;
    return cervical - 0.11 * Math.sqrt(1 - (1 - t) * (1 - t));
  }
  // Axial wall, tapering about seven degrees.
  return 0.595 - 0.115 * ((y - chamfer) / 0.4);
}

export const stumpField: Field = (x, y, z) => {
  const dSide = (plan(x, z) - stumpProfile(y)) * 0.47;
  // Occlusal reduction follows the cusps: lower along the central groove.
  const top = 0.345 + 0.085 * smoothstep(0.02, 0.26, Math.abs(z)) - 0.02 * smoothstep(0.1, 0.4, Math.abs(x));
  let f = smax(y - top, dSide, 0.07);
  f = smax(f, -0.4 - y, 0.02);
  return f;
};

// ---------------------------------------------------------------------------
// Neighbouring teeth, sawn through at the ends of the model

function neighbourField(side: 1 | -1): Field {
  const scale = side === 1 ? 0.94 : 1.0;
  return (x, y, z) => {
    // Mirror the distal neighbour so its taller cusps differ from the crown's.
    const lx = ((x - side * MODEL.neighbourX) * side) / scale;
    const tooth = toothSample(-lx, (y + 0.02) / scale, z / scale, scratch, -0.34).f * scale;
    return smax(tooth, side * x - MODEL.endX, 0.012);
  };
}

export const mesialNeighbourField = neighbourField(1);
export const distalNeighbourField = neighbourField(-1);

// ---------------------------------------------------------------------------
// Gum and model base

/** Height of the gum at (x, z). */
export function gumHeight(x: number, z: number): number {
  const az = Math.abs(z);
  // Papillae rise between the teeth; the margin dips a little mid-tooth.
  const between = Math.exp(-Math.pow((Math.abs(x) - 0.52) / 0.13, 2));
  const papilla = 0.075 * between * smoothstep(0.52, 0.2, az);
  const ridge = -0.04 - 0.42 * Math.pow(Math.max(0, az - 0.3) / 0.34, 2.2);
  return ridge + papilla;
}

export const baseField: Field = (x, y, z) => {
  const dTop = y - gumHeight(x, z);
  const dSide = Math.abs(z) - MODEL.halfZ;
  let f = smax(dTop, dSide, 0.09);
  f = smax(f, Math.abs(x) - MODEL.endX, 0.012);
  f = smax(f, MODEL.bottomY - y, 0.02);
  return f;
};

/** Everything on the model except the crown. */
export const MODEL_FIELDS: readonly Field[] = [stumpField, mesialNeighbourField, distalNeighbourField, baseField];

// ---------------------------------------------------------------------------
// Occlusion

/**
 * Occlusion of a surface point by other solids, 0 (open) to 1: marches a
 * short way out along the normal and asks how close the other solids come.
 */
export function occlusionBy(
  others: readonly Field[],
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
  reach = 0.22,
): number {
  let occ = 0;
  const steps = 5;
  for (let k = 1; k <= steps; k++) {
    const d = (reach * k) / steps;
    const px = x + nx * d;
    const py = y + ny * d;
    const pz = z + nz * d;
    let nearest = Infinity;
    for (const field of others) {
      const v = field(px, py, pz);
      if (v < nearest) nearest = v;
    }
    occ += Math.max(0, (d - nearest) / d) / (k * 0.6 + 0.4);
  }
  return Math.min(1, occ * 0.42);
}

/** True when a point is inside any of the given solids (with a little slack). */
export function insideAny(others: readonly Field[], x: number, y: number, z: number, slack = 0.004): boolean {
  for (const field of others) if (field(x, y, z) < -slack) return true;
  return false;
}
