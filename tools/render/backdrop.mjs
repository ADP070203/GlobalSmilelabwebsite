/**
 * The studio backdrop from DESIGN.md section 5, computed per pixel so the
 * stills match the CSS gradient exactly:
 *
 *   radial-gradient(ellipse 70% 60% at 50% 44%,
 *     #1f4a63 0%, #17384d 30%, #102a3b 62%, #0a1c28 100%)
 */
const STOPS = [
  [0.0, [0x1f, 0x4a, 0x63]],
  [0.3, [0x17, 0x38, 0x4d]],
  [0.62, [0x10, 0x2a, 0x3b]],
  [1.0, [0x0a, 0x1c, 0x28]],
];

function colourAt(t) {
  if (t >= 1) return STOPS[STOPS.length - 1][1];
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, a] = STOPS[i - 1];
      const [t1, b] = STOPS[i];
      const k = (t - t0) / (t1 - t0);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
  }
  return STOPS[0][1];
}

/** Deterministic noise, so a re-render gives byte-identical stills. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Raw RGB buffer of the backdrop. The centre can move with the object. */
export function backdropRaw(width, height, centreX = 0.5, centreY = 0.44) {
  const out = Buffer.alloc(width * height * 3);
  const rx = 0.7 * width;
  const ry = 0.6 * height;
  const cx = centreX * width;
  const cy = centreY * height;
  const random = mulberry32(7);
  let o = 0;
  for (let y = 0; y < height; y++) {
    const dy = (y + 0.5 - cy) / ry;
    for (let x = 0; x < width; x++) {
      const dx = (x + 0.5 - cx) / rx;
      const c = colourAt(Math.sqrt(dx * dx + dy * dy));
      // Half a level of dither, so the smooth gradient cannot band.
      const d = random() - 0.5;
      out[o++] = Math.round(c[0] + d);
      out[o++] = Math.round(c[1] + d);
      out[o++] = Math.round(c[2] + d);
    }
  }
  return out;
}

/** Fine monochrome film grain over a raw buffer, in place. `sigma` is in 8-bit levels. */
export function addGrain(buffer, width, height, channels, sigma) {
  const random = mulberry32(11);
  for (let i = 0; i < width * height; i++) {
    // Sum of three uniforms: close enough to a normal distribution.
    const n = (random() + random() + random() - 1.5) * 2 * sigma;
    const o = i * channels;
    for (let c = 0; c < 3; c++) {
      const v = buffer[o + c] + n;
      buffer[o + c] = v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
    }
  }
  return buffer;
}
