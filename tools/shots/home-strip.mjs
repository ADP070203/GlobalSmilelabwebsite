import { chromium } from "/Users/jonessparrow/Projects/immersivewebsiteclinic/node_modules/playwright/index.mjs";
import { createRequire } from "node:module"; const sharp = createRequire("/Users/jonessparrow/Projects/immersivewebsiteclinic/")("sharp");
const o = "/private/tmp/claude-501/s/427690223872/scratchpad";
const b = await chromium.launch();
for (const [w, h, n, cols] of [[1440, 900, "d", 4], [390, 844, "m", 6]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = []; p.on("console", m => m.type() === "error" && errs.push(m.text())); p.on("pageerror", e => errs.push(String(e)));
  await p.goto("http://localhost:3300/", { waitUntil: "networkidle" }); await p.waitForTimeout(2500);
  const N = 12, shots = [];
  const total = h * 5.2;
  for (let i = 0; i < N; i++) {
    const y = Math.round((total * i) / (N - 1));
    await p.mouse.wheel(0, i ? total / (N - 1) : 0); await p.waitForTimeout(1300);
    shots.push(await p.screenshot({ type: "jpeg", quality: 70 }));
  }
  const tw = n === "d" ? 480 : 240, th = Math.round(tw * h / w);
  const rows = Math.ceil(N / cols);
  const tiles = await Promise.all(shots.map(s => sharp(s).resize(tw, th).toBuffer()));
  await sharp({ create: { width: tw * cols, height: th * rows, channels: 3, background: "#000" } })
    .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * tw, top: Math.floor(i / cols) * th }))).jpeg({ quality: 72 }).toFile(`${o}/home-${n}.jpg`);
  console.log(n, "errors:", errs.length, errs.slice(0, 3));
}
await b.close();
