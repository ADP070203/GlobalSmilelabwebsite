#!/usr/bin/env node
/**
 * Offline renderer for the Global Smile crown story ("how a crown is made").
 *
 * Regenerate everything (frame sequences, stills, og image, contact sheet):
 *
 *     node tools/render/render.mjs all
 *
 * Or one group at a time:
 *
 *     node tools/render/render.mjs frames     # public/sequence/{desktop,mobile}/frame-000..095.webp
 *     node tools/render/render.mjs stills     # public/images/*.webp and public/og-image.jpg
 *     node tools/render/render.mjs contact    # shots/3d/contact-desktop.png, contact-mobile.png (--step=1: every frame)
 *     node tools/render/render.mjs shots      # review renders in shots/3d/ (not shipped)
 *     node tools/render/render.mjs encode     # re-encode the sequences from cached PNGs, no rendering
 *
 * Options: --software (force software WebGL), --only=<name> (one still or shot),
 * --realtime (use the lighter real-time meshes, to preview the live hero's quality).
 *
 * How it works: headless Chromium (Playwright) loads tools/render/stage.ts,
 * which builds the scene from src/three/crown, the same module the site
 * uses. Each frame is rendered at 2x to 3x the output size with MSAA on a
 * transparent canvas, read back as PNG, downsampled with Lanczos in sharp and
 * encoded. Nothing is served on a network port: source files are handed to
 * the page through request interception, with TypeScript transpiled on the fly.
 * The GPU is tried first (ANGLE on Metal); if that fails the script falls back
 * to software rendering.
 */
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { backdropRaw, addGrain } from './backdrop.mjs';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ORIGIN = 'http://render.local';
const SHOTS = path.join(ROOT, 'shots/3d');
const CACHE = path.join(SHOTS, '.cache');

const FRAME_COUNT = 96;
const SEQUENCES = {
  // 16:9, fitted to the height of the object region on desktop and tablet.
  // `crop` is the centred strip the page draws (FRAME_SETS in src/components/stage/canvas/frames.ts).
  desktop: { width: 1600, height: 900, crop: 560, strip: 560 / 900, ss: 2, budget: 3_150_000 },
  // Covers only the object region on phones (265 to 480 CSS px tall): 3:4, the whole frame is drawn.
  mobile: { width: 540, height: 720, crop: 540, strip: 540 / 720, ss: 3, detail: 0.6, budget: 1_650_000, firstFrameBudget: 40_000 },
};

const args = process.argv.slice(2);
const command = args.find((a) => !a.startsWith('--')) ?? 'all';
const only = args.find((a) => a.startsWith('--only='))?.slice(7);
const forceSoftware = args.includes('--software');
/** `contact --step=1` makes sheets of every frame instead of every sixth. */
const sheetStep = Number(args.find((a) => a.startsWith('--step='))?.slice(7) ?? 6);

// ---------------------------------------------------------------------------
// Browser

const MIME = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.ts': 'text/javascript', '.html': 'text/html' };

async function resolveSource(urlPath) {
  const base = path.join(ROOT, urlPath);
  for (const candidate of [base, `${base}.ts`, `${base}.js`, path.join(base, 'index.ts')]) {
    if (existsSync(candidate) && (await stat(candidate)).isFile()) return candidate;
  }
  return null;
}

async function launch(software) {
  const gpuArgs = software
    ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    : ['--use-gl=angle', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'];
  const browser = await chromium.launch({
    headless: true,
    args: [...gpuArgs, '--force-color-profile=srgb', '--disable-background-timer-throttling'],
  });
  const page = await browser.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 });
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') console.log(`  [page ${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => console.log(`  [page error] ${e.message}`));

  await page.route(`${ORIGIN}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/') {
      return route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html><head><meta charset="utf-8">
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
</head><body style="margin:0;background:transparent"><script type="module" src="/tools/render/stage.ts"></script></body></html>`,
      });
    }
    const file = await resolveSource(decodeURIComponent(url.pathname));
    if (!file) {
      console.log(`  [404] ${url.pathname}`);
      return route.fulfill({ status: 404, body: `not found: ${url.pathname}` });
    }
    let body = await readFile(file, 'utf8');
    if (file.endsWith('.ts')) {
      body = ts.transpileModule(body, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, verbatimModuleSyntax: false },
        fileName: file,
      }).outputText;
      // Give every relative import its real file name, so directory imports
      // (./crown -> ./crown/index.ts) resolve their own imports correctly.
      const dir = path.dirname(file);
      body = body.replace(/(from\s+['"])(\.{1,2}\/[^'"]+)(['"])/g, (all, pre, spec, post) => {
        const target = path.resolve(dir, spec);
        for (const candidate of [target, `${target}.ts`, `${target}.js`, path.join(target, 'index.ts')]) {
          if (existsSync(candidate) && statSync(candidate).isFile()) {
            return `${pre}/${path.relative(ROOT, candidate).split(path.sep).join('/')}${post}`;
          }
        }
        return all;
      });
    }
    return route.fulfill({ contentType: MIME[path.extname(file)] ?? 'application/octet-stream', body });
  });

  await page.goto(`${ORIGIN}/${args.includes('--realtime') ? '?quality=realtime' : ''}`);
  await page.waitForFunction(() => 'stage' in window, null, { timeout: 45_000 });
  const info = await page.evaluate(() => window.stage.info());
  return { browser, page, info };
}

async function open() {
  if (!forceSoftware) {
    try {
      const session = await launch(false);
      const gpu = String(session.info.gpu);
      if (!/swiftshader|llvmpipe|software/i.test(gpu)) {
        console.log(`renderer: ${gpu} (GPU), three r${session.info.three}, MSAA x${session.info.samples}`);
        console.log(`triangles: offline ${session.info.triangles}, real time ${session.info.realtimeTriangles}`);
        return session;
      }
      console.log(`GPU launch gave "${gpu}", continuing with software rendering`);
      return session;
    } catch (error) {
      console.log(`GPU launch failed (${error.message.split('\n')[0]}), falling back to software rendering`);
    }
  }
  const session = await launch(true);
  console.log(`renderer: ${session.info.gpu} (software), three r${session.info.three}`);
  return session;
}

/** Render one job at `ss` times the output size and return a sharp-ready RGBA PNG buffer at output size. */
async function renderPng(page, job, width, height, ss) {
  const dataUrl = await page.evaluate((j) => window.stage.render(j), { ...job, ss, width: width * ss, height: height * ss });
  const big = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
  if (ss === 1) return big;
  return sharp(big).resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).png({ compressionLevel: 3 }).toBuffer();
}

// ---------------------------------------------------------------------------
// Compositing

/** Put a transparent render over the studio backdrop and add film grain. Returns raw RGB. */
async function overBackdrop(png, width, height, { grain = 1.6, centreX = 0.5, centreY = 0.44 } = {}) {
  const backdrop = backdropRaw(width, height, centreX, centreY);
  const composed = await sharp(backdrop, { raw: { width, height, channels: 3 } })
    .composite(png ? [{ input: png }] : [])
    .removeAlpha()
    .raw()
    .toBuffer();
  if (grain > 0) addGrain(composed, width, height, 3, grain);
  return sharp(composed, { raw: { width, height, channels: 3 } });
}

async function report(file) {
  const { size } = await stat(file);
  console.log(`  ${path.relative(ROOT, file)}  ${(size / 1024).toFixed(1)} KB`);
  return size;
}

// ---------------------------------------------------------------------------
// Jobs

const frameName = (i) => `frame-${String(i).padStart(3, '0')}`;
const progressOf = (i) => i / (FRAME_COUNT - 1);

async function renderFrames(page) {
  for (const [name, spec] of Object.entries(SEQUENCES)) {
    const dir = path.join(CACHE, name);
    await mkdir(dir, { recursive: true });
    const started = Date.now();
    for (let i = 0; i < FRAME_COUNT; i++) {
      const png = await renderPng(page, { progress: progressOf(i), strip: spec.strip, detail: spec.detail ?? 1 }, spec.width, spec.height, spec.ss);
      await writeFile(path.join(dir, `${frameName(i)}.png`), png);
      if (i % 16 === 15) console.log(`  ${name}: ${i + 1}/${FRAME_COUNT}`);
    }
    console.log(`  ${name}: rendered in ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
}

async function encodeFrames() {
  const summary = {};
  for (const [name, spec] of Object.entries(SEQUENCES)) {
    const src = path.join(CACHE, name);
    const out = path.join(ROOT, 'public/sequence', name);
    await mkdir(out, { recursive: true });
    const pngs = [];
    for (let i = 0; i < FRAME_COUNT; i++) pngs.push(await readFile(path.join(src, `${frameName(i)}.png`)));

    // Check: nothing touches the frame edge, and the background is truly transparent.
    const touching = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const { data, info } = await sharp(pngs[i]).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const { width, height } = info;
      let edge = 0;
      // The page draws only the centred strip, so that is the edge that counts.
      const x0 = Math.round((width - spec.crop) / 2);
      const x1 = x0 + spec.crop - 1;
      for (let x = x0; x <= x1; x++) edge = Math.max(edge, data[x * 4 + 3], data[((height - 1) * width + x) * 4 + 3]);
      for (let y = 0; y < height; y++) {
        edge = Math.max(edge, data[(y * width + x0) * 4 + 3], data[(y * width + x1) * 4 + 3]);
        // Nothing may lie outside the strip either: it would be cut off.
        if (x0 > 0) edge = Math.max(edge, data[(y * width + x0 - 1) * 4 + 3], data[(y * width + x1 + 1) * 4 + 3]);
      }
      if (edge > 0) touching.push(`${i} (alpha ${edge})`);
      if (data[3] !== 0) throw new Error(`${name} ${frameName(i)}: background is not transparent`);
    }
    if (touching.length > 0) throw new Error(`${name}: the object touches the edge of the strip in frames ${touching.join(', ')}`);

    // Quality per frame. Solid frames are cheap and get the top quality; the
    // scan and wireframe frames are several times heavier, so each frame takes
    // the highest quality that keeps it under a common cap, and the cap is the
    // largest one whose total fits the budget.
    const QUALITIES = [95, 90, 85, 80, 75, 70, 65, 60, 55, 50];
    const encoded = await Promise.all(
      pngs.map((png) =>
        Promise.all(
          QUALITIES.map((quality) =>
            sharp(png).webp({ quality, alphaQuality: 60, effort: 6, smartSubsample: true }).toBuffer(),
          ),
        ),
      ),
    );
    const pick = (cap) =>
      encoded.map((versions, i) => {
        const limit = i === 0 && spec.firstFrameBudget ? Math.min(cap, spec.firstFrameBudget) : cap;
        const k = versions.findIndex((b) => b.length <= limit);
        return k < 0 ? versions.length - 1 : k;
      });
    const totalOf = (choice) => choice.reduce((sum, k, i) => sum + encoded[i][k].length, 0);
    let choice = pick(0);
    for (let cap = 4_000; cap <= 400_000; cap += 1_000) {
      const candidate = pick(cap);
      if (totalOf(candidate) > spec.budget) break;
      choice = candidate;
    }
    const buffers = choice.map((k, i) => encoded[i][k]);
    await Promise.all(buffers.map((b, i) => writeFile(path.join(out, `${frameName(i)}.webp`), b)));
    const sizes = buffers.map((b) => b.length);
    const used = choice.map((k) => QUALITIES[k]);
    summary[name] = {
      size: `${spec.width}x${spec.height}`,
      frames: FRAME_COUNT,
      quality: `${Math.min(...used)} to ${Math.max(...used)}`,
      qualityByFrame: used.join(' '),
      totalBytes: totalOf(choice),
      frame0Bytes: sizes[0],
      largestFrameBytes: Math.max(...sizes),
    };
    console.log(`  ${name}:`, JSON.stringify(summary[name]));
  }
  await writeFile(path.join(SHOTS, 'sequence-report.json'), JSON.stringify(summary, null, 2));
  return summary;
}

/**
 * Stills for the reduced-motion and no-JavaScript story: one per beat, 4:5,
 * transparent (the page puts them on the CSS studio backdrop). Each is the
 * story pose at the given progress, framed for a 4:5 picture.
 */
const STILL_STRIP = 0.8 * 0.9;
const STILL_SIZE = [960, 1200];
const STILLS = [
  { name: 'crown-scan', progress: 0.19 },
  { name: 'crown-design', progress: 0.335 },
  { name: 'crown-milling', progress: 0.565 },
  { name: 'crown-finishing', progress: 0.79 },
  { name: 'crown-fit', progress: 1 },
];

async function renderStills(page) {
  const out = path.join(ROOT, 'public/images');
  await mkdir(out, { recursive: true });
  for (const still of STILLS) {
    if (only && still.name !== only) continue;
    const png = await renderPng(page, { progress: still.progress, strip: STILL_STRIP }, STILL_SIZE[0], STILL_SIZE[1], 2);
    const file = path.join(out, `${still.name}.webp`);
    // Highest quality under 90 KB: the scan and the wireframe are far heavier than the solid stills.
    let buffer;
    for (const quality of [90, 84, 78, 72, 66, 60, 54, 48]) {
      buffer = await sharp(png).webp({ quality, alphaQuality: 60, effort: 6, smartSubsample: true }).toBuffer();
      if (buffer.length <= 90_000) break;
    }
    await writeFile(file, buffer);
    await report(file);
  }
  if (!only || only === 'og-image') {
    // Social share image: the finished crown on the studio backdrop, 1200 x 630.
    const w = 1200;
    const h = 630;
    const png = await renderPng(page, { progress: 0, strip: 0.9 }, w, h, 2);
    const og = await overBackdrop(png, w, h);
    const file = path.join(ROOT, 'public/og-image.jpg');
    await og.jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(file);
    await report(file);
  }
}

/** Review renders: large, lossless, over the backdrop, with the brightest pixel (nothing may clip). */
async function renderShots(page) {
  await mkdir(SHOTS, { recursive: true });
  const at = (name, progress) => ({ name, width: 1000, height: 1000, ss: 2, job: { progress, strip: 0.9 } });
  const shots = [
    { name: 'crown-hero', width: 1800, height: 1500, ss: 2, job: { progress: 0, strip: 1.05 } },
    {
      name: 'crown-high',
      width: 1500,
      height: 1500,
      ss: 2,
      job: { progress: 0, camera: { azimuthDeg: 20, elevationDeg: 42, distance: 5.4, target: [0, 0.4, 0] } },
    },
    // Desktop frame 0 as the page shows it. With --realtime this is what the live hero draws.
    { name: 'hero-frame', width: 1600, height: 900, ss: 2, job: { progress: 0, strip: SEQUENCES.desktop.strip } },
    at('beat-scan-points', 0.1),
    at('beat-scan', 0.19),
    at('beat-design-wire', 0.29),
    at('beat-design', 0.38),
    at('beat-block', 0.47),
    at('beat-milling', 0.54),
    at('beat-milled', 0.595),
    at('beat-chalk', 0.66),
    at('beat-shade', 0.72),
    at('beat-glaze', 0.79),
    at('beat-lift', 0.865),
    at('beat-fit', 1),
  ];
  for (const shot of shots) {
    if (only && shot.name !== only) continue;
    const png = await renderPng(page, shot.job, shot.width, shot.height, shot.ss);
    const image = await overBackdrop(png, shot.width, shot.height, { grain: 0 });
    const file = path.join(SHOTS, `${shot.name}.png`);
    await image.png().toFile(file);
    const { data } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let max = [0, 0, 0];
    let best = -1;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 250) continue;
      const l = data[i] + data[i + 1] + data[i + 2];
      if (l > best) {
        best = l;
        max = [data[i], data[i + 1], data[i + 2]];
      }
    }
    console.log(`  ${path.relative(ROOT, file)}  brightest pixel rgb(${max.join(', ')})`);
  }
}

/** Contact sheets: every sixth frame of each sequence over the backdrop, cropped to the strip the page shows. */
async function contactSheet() {
  for (const [name, spec] of Object.entries(SEQUENCES)) {
    const src = path.join(CACHE, name);
    const files = (await readdir(src)).filter((f) => f.endsWith('.png')).sort();
    if (files.length !== FRAME_COUNT) throw new Error('render the frames first: node tools/render/render.mjs frames');
    const picks = [];
    for (let i = 0; i < FRAME_COUNT; i += sheetStep) picks.push(i);
    if (picks[picks.length - 1] !== FRAME_COUNT - 1) picks.push(FRAME_COUNT - 1);
    const cols = sheetStep === 1 ? 12 : 6;
    const rows = Math.ceil(picks.length / cols);
    const cellH = sheetStep === 1 ? 300 : 450;
    const cellW = Math.round((cellH * spec.crop) / spec.height);
    const left = Math.round((spec.width - spec.crop) / 2);
    const tiles = [];
    for (let k = 0; k < picks.length; k++) {
      const png = await sharp(path.join(src, files[picks[k]]))
        .extract({ left, top: 0, width: spec.crop, height: spec.height })
        .resize(cellW, cellH)
        .toBuffer();
      const label = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${cellW}" height="${cellH}"><text x="8" y="20" font-family="Helvetica" font-size="14" fill="#9fb6b8">${picks[k]}</text></svg>`,
      );
      const tile = await (await overBackdrop(png, cellW, cellH, { grain: 0 })).composite([{ input: label }]).png().toBuffer();
      tiles.push({ input: tile, left: (k % cols) * cellW, top: Math.floor(k / cols) * cellH });
    }
    const file = path.join(SHOTS, `contact-${name}${sheetStep === 1 ? '-all' : ''}.png`);
    await sharp({ create: { width: cols * cellW, height: rows * cellH, channels: 3, background: '#071e22' } })
      .composite(tiles)
      .png()
      .toFile(file);
    console.log(`  ${path.relative(ROOT, file)}  frames ${picks.join(', ')}`);
  }
}

// ---------------------------------------------------------------------------

const needsBrowser = ['all', 'frames', 'stills', 'shots'].includes(command);
const session = needsBrowser ? await open() : null;
try {
  if (command === 'shots') await renderShots(session.page);
  if (command === 'frames' || command === 'all') await renderFrames(session.page);
  if (command === 'frames' || command === 'all' || command === 'encode') await encodeFrames();
  if (command === 'stills' || command === 'all') await renderStills(session.page);
  if (command === 'contact' || command === 'all' || command === 'frames') await contactSheet();
} finally {
  await session?.browser.close();
}
