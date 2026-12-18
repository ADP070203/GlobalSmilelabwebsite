/**
 * Shared numbers for the crown scene: "how a crown is made".
 *
 * Units: the crown is 1.0 wide (mesio-distal, on X), about 0.91 deep (Z,
 * buccal = +Z) and 0.72 tall. Its cervical margin is the plane y = 0, so the
 * prepared tooth, the model, the block and the camera are all placed around
 * that line. The crown never leaves the Y axis.
 */

export const CROWN = {
  width: 1.0,
  height: 0.72,
  /** Where the camera looks when the crown is alone. */
  centreY: 0.37,
} as const;

/** The sawn section of the dental model: stump in the middle, half a neighbour on each side. */
export const MODEL = {
  /** Sawn ends on X. */
  endX: 1.03,
  /** Half depth of the base on Z. */
  halfZ: 0.64,
  bottomY: -0.74,
  /** Centres of the neighbouring teeth. */
  neighbourX: 1.02,
  /** The scan stops here (ragged), the printed model carries on to the base. */
  scanFloorY: -0.4,
} as const;

/** The ceramic block the crown is milled from, with its holder on +X. */
export const BLOCK = {
  minX: -0.68,
  maxX: 0.98,
  minY: -0.17,
  maxY: 0.89,
  halfZ: 0.62,
  /** The milled face stops here: what is left is the slab that carries the sprue. */
  stubX: 0.74,
  sprueY: 0.4,
  sprueRadius: 0.075,
  holderLength: 0.3,
  holderRadius: 0.2,
} as const;

export const COLORS = {
  /** Glazed ceramic (DESIGN.md section 5). */
  enamel: '#efe8d8',
  fissure: '#e4dac4',
  cervical: '#e7d8b6',
  /** Pre-sintered ceramic: chalky, matte, not pure white. */
  chalk: '#e9e7e1',
  /** The block is lit head-on, so it is a step darker than the milled crown to stay below white. */
  block: '#d3d1cb',
  /** The printed model the crown is fitted on. */
  model: '#97a6b4',
  holder: '#c9cdce',
  /** The lab blue of the scan and the design, rgb(116, 182, 226). */
  scan: '#74b6e2',
  /** Studio (DESIGN.md section 5): key light, room, fill panel. */
  key: '#fff4e6',
  room: '#102a3b',
  fill: '#1f4a63',
} as const;

/** The one rectangular key light, upper left in front, aimed at the origin. */
export const KEY_LIGHT = {
  position: [-4.0, 4.5, 5.0] as const,
  width: 3,
  height: 3,
} as const;

export const CAMERA = {
  /** 85 mm full-frame equivalent. */
  fov: 16,
  azimuthDeg: 20,
  elevationDeg: 15,
  near: 1,
  far: 60,
} as const;

/**
 * The centred strip of the frame the object may use, as width / height:
 * 560 of 1600 x 900 on desktop, the whole 540 x 720 frame on phones. The pose
 * turns "this much of the scene must be visible" into a camera distance with it.
 */
export const STRIP = {
  desktop: 560 / 900,
  mobile: 540 / 720,
} as const;

/** Story timing as fractions of the pin. Five beats of equal length. */
export const BEAT_STARTS = [0, 0.2, 0.4, 0.6, 0.8] as const;

export const TIMELINE = {
  /** The hero's crown holds, then gives way to the scan. */
  crownOut: [0.012, 0.07],
  scanPoints: [0.035, 0.145],
  scanMesh: [0.065, 0.185],
  /** Design: wireframe from the margin up, then the surface. */
  designWire: [0.215, 0.3],
  designFill: [0.295, 0.365],
  /** Milling: the scan leaves, the block is placed around the design, then cut back. */
  scanOut: [0.385, 0.42],
  blockOutline: [0.42, 0.45],
  blockSolid: [0.445, 0.48],
  milling: [0.49, 0.585],
  /** Finishing: the sprue is cut, then shade, then glaze. */
  release: [0.6, 0.632],
  shade: [0.672, 0.735],
  glaze: [0.728, 0.785],
  /** Fit: the crown lifts, the model arrives under it, the crown is seated. */
  lift: [0.79, 0.84],
  modelIn: [0.814, 0.862],
  seat: [0.872, 0.955],
} as const;

/** Total turn of the object family on Y across the story (limit in DESIGN.md: 25 degrees). */
export const TURN_START_DEG = 6;
export const TURN_END_DEG = -14;

/** How high the crown waits above the stump before it is seated. */
export const LIFT = 0.62;
