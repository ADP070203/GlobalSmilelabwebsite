/**
 * The state of the crown scene for a story progress value from 0 to 1.
 *
 * `getCrownPose` is pure maths with no Three.js dependency. `applyCrownPose`
 * (in rig.ts) writes a pose onto a rig and a camera.
 *
 *   0.00 to 0.20  Scan      the finished crown gives way to the scanned preparation
 *   0.20 to 0.40  Design    the crown is drawn over the stump, wireframe then surface
 *   0.40 to 0.60  Milling   the block closes around it and is cut back to the crown
 *   0.60 to 0.80  Finishing chalk turns to shade, then glaze
 *   0.80 to 1.00  Fit       the crown is seated on the model
 */
import { BLOCK, CAMERA, CROWN, LIFT, TIMELINE as T, TURN_END_DEG, TURN_START_DEG } from './constants';

export interface CrownPose {
  progress: number;
  /** Finished or milled crown. */
  crown: {
    /** Lift above its seat, in units. */
    y: number;
    opacity: number;
    /** 0 = blue design surface off, 1 = the crown is drawn as the design. */
    design: number;
    /** The design surface fills in from the margin up to this height. */
    fillY: number;
    /** 0 = milled chalk, 1 = shaded ceramic. */
    shade: number;
    /** 0 = matte, 1 = glazed. */
    glaze: number;
    /** Strength of the milling lines. */
    mill: number;
    /** 1 = seated on the model (contact occlusion on). */
    seat: number;
  };
  /** Design wireframe: drawn from the margin up to `revealY`. */
  wire: { opacity: number; revealY: number };
  scan: {
    /** How far the points and the triangle mesh have grown outward from the stump, in units. */
    points: number;
    mesh: number;
    opacity: number;
    /** 1 = only the stump and its surroundings, the ends faded back. */
    focus: number;
  };
  block: {
    outline: number;
    opacity: number;
    /** X of the milled face. */
    faceX: number;
    /** Slide on +X as the sprue is cut. */
    releaseX: number;
    /** Milling bur: opacity and position on Z. */
    bur: number;
    burZ: number;
  };
  model: { opacity: number };
  /** Turn of everything on Y, radians. */
  turnY: number;
  /** The camera shows `view` units across the usable strip, centred on the target. */
  view: number;
  targetX: number;
  targetY: number;
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ramp = (range: readonly [number, number] | readonly number[], x: number) =>
  clamp01((x - range[0]) / (range[1] - range[0]));
/** Starts and ends at rest, so a scrubbed move never jerks. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Camera keys: progress, units across the strip, target x, target y. */
const VIEW_KEYS: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.0, 1.36, 0, CROWN.centreY],
  [T.crownOut[0], 1.36, 0, CROWN.centreY],
  [0.08, 2.56, 0, 0.0],
  [0.215, 2.56, 0, 0.0],
  [0.285, 2.0, 0, 0.22],
  [0.39, 2.0, 0, 0.22],
  [0.435, 2.6, 0.3, 0.36],
  [0.6, 2.6, 0.3, 0.36],
  [0.662, 1.36, 0, CROWN.centreY],
  [0.79, 1.36, 0, CROWN.centreY],
  [0.835, 2.66, 0, 0.16],
  [T.seat[0], 2.66, 0, 0.16],
  [T.seat[1], 2.66, 0, 0.0],
  [1.0, 2.66, 0, 0.0],
];

function viewAt(p: number): [number, number, number] {
  for (let i = 1; i < VIEW_KEYS.length; i++) {
    const b = VIEW_KEYS[i];
    if (p <= b[0]) {
      const a = VIEW_KEYS[i - 1];
      const t = ease(clamp01((p - a[0]) / Math.max(1e-6, b[0] - a[0])));
      return [mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)];
    }
  }
  const last = VIEW_KEYS[VIEW_KEYS.length - 1];
  return [last[1], last[2], last[3]];
}

export function getCrownPose(progress: number): CrownPose {
  const p = clamp01(Number.isFinite(progress) ? progress : 0);

  // The glazed crown of the hero fades over the scan; it comes back as the
  // design at 0.295, and stays for the rest of the story.
  const leaving = ease(ramp(T.crownOut, p));
  const fill = ramp(T.designFill, p);
  const returned = p >= T.designFill[0];
  const design = returned ? 1 - smooth(ramp([T.blockSolid[1], T.milling[0]], p)) : 0;
  const before = p < T.scanPoints[0] + 0.1;

  // Milling: the face runs from the far end of the block to the slab that carries the sprue.
  const milled = ramp(T.milling, p);
  const release = ease(ramp(T.release, p));
  const blockSolid = smooth(ramp(T.blockSolid, p));

  const lift = ease(ramp(T.lift, p));
  const seat = ease(ramp(T.seat, p));
  const [view, targetX, targetY] = viewAt(p);

  const scanGone = smooth(ramp(T.scanOut, p));

  return {
    progress: p,
    crown: {
      y: LIFT * (lift - seat),
      opacity: before ? 1 - leaving : returned ? 1 : 0,
      design,
      // From below the margin to above the cusps, with room for the soft edge.
      fillY: returned ? mix(-0.14, CROWN.height + 0.16, fill) : 10,
      shade: p < 0.3 ? 1 : ramp(T.shade, p),
      glaze: p < 0.3 ? 1 : smooth(ramp(T.glaze, p)),
      mill: p < T.blockSolid[1] ? 0 : 1 - smooth(ramp([T.shade[0] + 0.01, T.shade[1]], p)),
      seat: smooth(ramp([T.seat[0] + 0.045, T.seat[1]], p)),
    },
    wire: {
      opacity: smooth(ramp([T.designWire[0], T.designWire[0] + 0.02], p)) * (1 - smooth(ramp([0.325, 0.385], p))),
      revealY: mix(-0.1, CROWN.height + 0.14, ramp(T.designWire, p)),
    },
    scan: {
      points: mix(0, 1.85, ramp(T.scanPoints, p)),
      mesh: mix(0, 1.75, ramp(T.scanMesh, p)),
      opacity: 1 - scanGone,
      focus: ease(ramp([0.19, 0.235], p)),
    },
    block: {
      outline: smooth(ramp(T.blockOutline, p)) * (1 - smooth(ramp([T.blockSolid[0] + 0.02, T.blockSolid[1] + 0.01], p))),
      opacity: blockSolid * (1 - smooth(ramp(T.release, p))),
      faceX: mix(BLOCK.minX, BLOCK.stubX, milled),
      releaseX: 0.16 * release,
      bur:
        smooth(ramp([T.milling[0] - 0.012, T.milling[0] + 0.004], p)) *
        (1 - smooth(ramp([T.milling[1] - 0.004, T.milling[1] + 0.012], p))),
      burZ: 0.5 * Math.cos(milled * Math.PI * 5),
    },
    model: { opacity: smooth(ramp(T.modelIn, p)) },
    turnY: (mix(TURN_START_DEG, TURN_END_DEG, ease(ramp([T.crownOut[0], T.seat[1]], p))) * Math.PI) / 180,
    view,
    targetX,
    targetY,
  };
}

/** Camera distance that shows `view` units across a strip of the given aspect (width / height). */
export function distanceForView(view: number, stripAspect: number): number {
  const frameHeight = view / stripAspect;
  return frameHeight / (2 * Math.tan((CAMERA.fov * Math.PI) / 360));
}
