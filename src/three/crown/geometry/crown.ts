/**
 * The crown mesh, with what the material needs to take it from milled chalk
 * to the glazed piece: `aTint` is the shade (warmer at the cervical third,
 * cooler at the cusps, deeper in the fissures), `aAo` the occlusion in the
 * fissures and grooves, `aSeat` the occlusion by the model once it is seated.
 */
import { BufferAttribute, Color, type BufferGeometry } from 'three';
import { COLORS } from '../constants';
import { MODEL_FIELDS, crownField, occlusionBy, smoothstep, toothSample, type ToothSample } from '../fields';
import { createSolidGeometry } from './solid';

export interface CrownGeometryOptions {
  /** Segments per cube edge: 64 in real time, 176 offline. */
  segments?: number;
}

export const CROWN_CENTRE = [0, 0.26, 0] as const;

export function createCrownGeometry(options: CrownGeometryOptions = {}): BufferGeometry {
  const geometry = createSolidGeometry({
    field: crownField,
    centre: CROWN_CENTRE,
    segments: options.segments ?? 64,
    upBias: 0.72,
    reach: 1.4,
  });
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const count = position.count;
  const tint = new Float32Array(count * 3);
  const ao = new Float32Array(count);
  const seat = new Float32Array(count);

  const enamel = new Color(COLORS.enamel);
  const relative = (hex: string, gain = 1) => {
    const c = new Color(hex);
    return [(c.r / enamel.r) * gain, (c.g / enamel.g) * gain, (c.b / enamel.b) * gain] as const;
  };
  const fissureTint = relative(COLORS.fissure, 0.56);
  const cervicalTint = relative(COLORS.cervical);
  // Thin enamel at the cusps is more translucent: a touch cooler and greyer.
  const cuspTint = [0.945, 0.966, 0.998] as const;
  const s: ToothSample = { f: 0, topWeight: 0, crease: 0, groove: 0 };

  for (let i = 0; i < count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    toothSample(x, y, z, s, 0);

    const depth = smoothstep(0.67, 0.5, y);
    const crease = Math.min(1.5, s.crease);
    const occlusalAo = s.topWeight * (0.8 * crease * (0.45 + 0.55 * depth) + 0.55 * depth);
    const a = Math.min(1, occlusalAo + (1 - s.topWeight) * 0.42 * s.groove);
    const cervical = smoothstep(0.4, 0.02, y);
    const cusp = smoothstep(0.52, 0.71, y) * (1 - Math.min(1, occlusalAo));
    for (let k = 0; k < 3; k++) {
      let v = 1;
      v *= 1 + (cervicalTint[k] - 1) * cervical;
      v *= 1 + (cuspTint[k] - 1) * cusp;
      v *= 1 + (fissureTint[k] - 1) * a;
      tint[i * 3 + k] = v;
    }
    ao[i] = a;
    seat[i] = occlusionBy(MODEL_FIELDS, x, y, z, normal.getX(i), normal.getY(i), normal.getZ(i));
  }

  geometry.setAttribute('aTint', new BufferAttribute(tint, 3));
  geometry.setAttribute('aAo', new BufferAttribute(ao, 1));
  geometry.setAttribute('aSeat', new BufferAttribute(seat, 1));
  geometry.name = 'crown';
  return geometry;
}
