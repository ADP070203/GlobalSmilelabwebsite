#!/usr/bin/env node
/**
 * Illustrations for the service cards that have no photograph from the lab:
 * a full denture and a sports mouthguard, in the same studio style as the
 * crown story. These are 3D drawings, not photographs of the lab's work.
 *
 *     node tools/render/cards.mjs            # public/images/cards/{denture,mouthguard}.webp
 *
 * Headless Chromium renders the scene on a transparent canvas; three.js is
 * handed to the page from node_modules through request interception.
 */
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ORIGIN = 'http://render.local';
const OUT = path.join(ROOT, 'public/images/cards');
const W = 960;
const H = 720;
const SS = 2;

const PAGE = `<!doctype html><html><body style="margin:0;background:transparent">
<script type="importmap">{"imports":{"three":"${ORIGIN}/three/build/three.module.js","three/addons/":"${ORIGIN}/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = ${W * SS}, H = ${H * SS};
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.82;
document.body.appendChild(renderer.domElement);

/* The dental arch: half an ellipse, front teeth at +Z. */
function arch(a, b, maxDeg) {
  const max = (maxDeg * Math.PI) / 180;
  const at = (u) => { // u in [-1, 1]
    const th = u * max;
    const p = new THREE.Vector3(a * Math.sin(th), 0, b * Math.cos(th));
    const t = new THREE.Vector3(a * Math.cos(th), 0, -b * Math.sin(th)).normalize();
    const n = new THREE.Vector3(t.z, 0, -t.x); // outward
    if (n.dot(p) < 0) n.negate();
    return { p, t, n };
  };
  // arc length table, so teeth can be placed by distance from the midline
  const N = 400, table = [0];
  let prev = at(0).p;
  for (let i = 1; i <= N; i++) { const q = at(i / N).p; table.push(table[i - 1] + q.distanceTo(prev)); prev = q; }
  const uAtLength = (s) => {
    const sign = Math.sign(s) || 1, d = Math.min(Math.abs(s), table[N]);
    let i = 1; while (i < N && table[i] < d) i++;
    const f = (d - table[i - 1]) / (table[i] - table[i - 1] || 1);
    return sign * ((i - 1 + f) / N);
  };
  return { at, uAtLength, half: table[N] };
}

/* Sweep a closed profile (n = outward, y = up) along the arch. */
function sweep(curve, profileAt, segments = 220, ring = 72) {
  const pos = [], idx = [];
  for (let i = 0; i <= segments; i++) {
    const u = -1 + (2 * i) / segments;
    const { p, n } = curve.at(u);
    const raw = profileAt(u);
    const e = Math.min(1, (1 - Math.abs(u)) / 0.07), shrink = Math.sqrt(1 - (1 - e) * (1 - e)) * 0.96 + 0.04;
    const mx = raw.reduce((a, q) => a + q[0], 0) / raw.length;
    const pts = raw.map(([x, y]) => [mx + (x - mx) * shrink, y * shrink]);
    const prof = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'catmullrom', 0.5).getPoints(ring).slice(0, ring);
    for (const q of prof) pos.push(p.x + n.x * q.x, q.y, p.z + n.z * q.x);
  }
  for (let i = 0; i < segments; i++) for (let j = 0; j < ring; j++) {
    const a = i * ring + j, b = i * ring + ((j + 1) % ring), c = a + ring, d = b + ring;
    idx.push(a, c, b, b, c, d);
  }
  for (const i of [0, segments]) { // end caps
    const base = i * ring, centre = pos.length / 3;
    let cx = 0, cy = 0, cz = 0;
    for (let j = 0; j < ring; j++) { cx += pos[(base + j) * 3]; cy += pos[(base + j) * 3 + 1]; cz += pos[(base + j) * 3 + 2]; }
    pos.push(cx / ring, cy / ring, cz / ring);
    for (let j = 0; j < ring; j++) { const a = base + j, b = base + ((j + 1) % ring); if (i === 0) idx.push(centre, a, b); else idx.push(centre, b, a); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* A tooth: a rounded block, thinner towards the biting edge for front teeth. */
function tooth(width, height, depth, kind) {
  const g = new THREE.BoxGeometry(1, 1, 1, 14, 14, 14);
  const v = g.attributes.position, p = new THREE.Vector3();
  for (let i = 0; i < v.count; i++) {
    p.fromBufferAttribute(v, i);
    const e = 3.4;
    const r = Math.pow(Math.abs(p.x * 2) ** e + Math.abs(p.y * 2) ** e + Math.abs(p.z * 2) ** e, 1 / e);
    p.divideScalar(r).multiplyScalar(1); // superellipsoid, half extent 0.5
    const top = p.y + 0.5; // 0 at the gum, 1 at the edge
    if (kind === 'front') { p.z *= 1 - 0.55 * top; p.x *= 0.86 + 0.14 * Math.sin(top * Math.PI * 0.75); }
    else {
      p.x *= 0.9 + 0.1 * Math.sin(top * Math.PI * 0.8);
      p.z *= 0.9 + 0.1 * Math.sin(top * Math.PI * 0.8);
      if (p.y > 0.2) { // a shallow fissure cross on the chewing surface
        const dip = Math.exp(-(p.x * p.x) / 0.004) + Math.exp(-(p.z * p.z) / 0.004);
        p.y -= 0.07 * Math.min(dip, 1.2) * (p.y - 0.2) / 0.3;
      }
    }
    v.setXYZ(i, p.x * width, p.y * height, p.z * depth);
  }
  g.computeVertexNormals();
  return g;
}

function studio(scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xfff4e6, 1.5); key.position.set(-2.5, 4, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd0f2, 0.8); rim.position.set(3, 2, -3); scene.add(rim);
}

function camera(pos, look, fov) {
  const c = new THREE.PerspectiveCamera(fov, W / H, 0.1, 50);
  c.position.set(...pos); c.lookAt(...look); return c;
}

function denture() {
  const scene = new THREE.Scene(); studio(scene);
  const curve = arch(0.84, 1.06, 100);
  const gum = new THREE.MeshPhysicalMaterial({ color: '#d98a93', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  const enamel = new THREE.MeshPhysicalMaterial({ color: '#efe8d8', roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  // the gum base: a rounded ridge with a flange on the cheek side
  scene.add(new THREE.Mesh(sweep(curve, (u) => {
    const k = 1 - 0.12 * u * u;
    return [[0.25, 0], [0.27, 0.12 * k], [0.23, 0.25 * k], [0.13, 0.31 * k], [-0.08, 0.31 * k], [-0.17, 0.22 * k], [-0.2, 0.08 * k], [-0.17, 0]];
  }), gum));
  // seven teeth per side, by distance from the midline
  const set = [
    ['front', 0.25, 0.27, 0.15], ['front', 0.2, 0.24, 0.14], ['front', 0.22, 0.27, 0.19],
    ['back', 0.2, 0.2, 0.25], ['back', 0.2, 0.19, 0.26], ['back', 0.29, 0.18, 0.3], ['back', 0.27, 0.17, 0.29],
  ];
  const total = set.reduce((s, t) => s + t[1], 0);
  const fit = (curve.half * 0.97) / total;
  for (const side of [-1, 1]) {
    let s = 0;
    for (const [kind, w, h, d] of set) {
      const centre = side * (s + w / 2) * fit; s += w;
      const u = curve.uAtLength(centre), { p, t, n } = curve.at(u);
      const m = new THREE.Mesh(tooth(w * fit * 0.97, h, d, kind), enamel);
      const k = 1 - 0.12 * u * u;
      m.position.set(p.x + n.x * 0.03, 0.26 * k + h / 2, p.z + n.z * 0.03);
      m.matrixAutoUpdate = false;
      const basis = new THREE.Matrix4().makeBasis(t, new THREE.Vector3(0, 1, 0), n);
      // front teeth lean a little towards the lip
      const lean = new THREE.Matrix4().makeRotationX(kind === 'front' ? -0.16 : 0);
      m.matrix.copy(basis.multiply(lean)).setPosition(m.position);
      scene.add(m);
    }
  }
  return { scene, cam: camera([2.5, 2.7, 4.7], [0.0, 0.16, 0.42], 24) };
}

function mouthguard() {
  const scene = new THREE.Scene(); studio(scene);
  const curve = arch(0.9, 1.12, 98);
  const eva = new THREE.MeshPhysicalMaterial({ color: '#4f9fd6', roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25, sheen: 0.4, sheenColor: '#cfe8f8' });
  // a U-shaped tray, open upwards; the lip-side wall is taller at the front
  scene.add(new THREE.Mesh(sweep(curve, (u) => {
    const s = Math.abs(u);
    const front = 1 - 0.3 * s * s;                       // lower towards the molars
    const bumps = 1 + 0.05 * Math.cos(u * 7 * Math.PI) * (1 - 0.4 * s); // a hint of the teeth
    const ho = 0.4 * front * bumps, hi = 0.27 * (1 - 0.15 * s * s);
    const wide = 0.02 + 0.05 * s * s;                    // wider over the molars
    const out = 0.2 + wide, inn = -(0.17 + wide);
    return [
      [out - 0.02, 0], [out, 0.06], [out, ho - 0.03], [out - 0.03, ho], [out - 0.06, ho - 0.03],
      [out - 0.075, 0.13], [0, 0.085], [inn + 0.075, 0.13],
      [inn + 0.06, hi - 0.03], [inn + 0.03, hi], [inn, hi - 0.03], [inn, 0.06], [inn + 0.02, 0],
    ];
  }, 260, 96), eva));
  return { scene, cam: camera([2.5, 2.7, 4.7], [0.0, 0.12, 0.44], 24) };
}

window.renderCard = (name) => {
  const { scene, cam } = name === 'denture' ? denture() : mouthguard();
  renderer.render(scene, cam);
  return renderer.domElement.toDataURL('image/png');
};
window.ready = true;
</script></body></html>`;

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--force-color-profile=srgb'],
});
const page = await browser.newPage({ viewport: { width: W, height: H } });
page.on('console', (m) => console.log('[page]', m.text()));
page.on('pageerror', (e) => console.log('[page error]', e.message));
await page.route(`${ORIGIN}/**`, async (route) => {
  const url = new URL(route.request().url());
  if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: PAGE });
  const file = path.join(ROOT, 'node_modules', url.pathname);
  return route.fulfill({ contentType: 'text/javascript', body: await readFile(file) });
});
await page.goto(`${ORIGIN}/`);
await page.waitForFunction('window.ready === true');
await mkdir(OUT, { recursive: true });
for (const name of ['denture', 'mouthguard']) {
  const url = await page.evaluate((n) => window.renderCard(n), name);
  const png = Buffer.from(url.split(',')[1], 'base64');
  const small = await sharp(png).resize(W, H, { kernel: 'lanczos3' }).png().toBuffer();
  const trimmed = await sharp(small).trim().webp({ quality: 88, alphaQuality: 90 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(name, trimmed.width, trimmed.height, trimmed.size);
}
await browser.close();
