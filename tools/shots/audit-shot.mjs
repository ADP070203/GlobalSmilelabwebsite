// Full-page pictures for a design review: node tools/shots/audit-shot.mjs
import { chromium } from "playwright";
import sharp from "sharp";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/audit/";
import { mkdir } from "node:fs/promises"; await mkdir(out, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
for (const [n, path] of [["home", "/"], ["labo", "/labo"], ["kronen", "/kronen-en-bruggen"], ["werkwijze", "/werkwijze"], ["producten", "/producten"], ["contact", "/contact"], ["vacatures", "/vacatures"]]) {
  await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
  const buf = await p.screenshot({ fullPage: true });
  const m = await sharp(buf).metadata();
  const H = 2600; let i = 0;
  for (let y = 0; y < m.height; y += H) {
    await sharp(buf).extract({ left: 0, top: y, width: m.width, height: Math.min(H, m.height - y) }).resize({ width: 900 }).png().toFile(`${out}${n}-${i++}.png`);
  }
  console.log(n, m.height, i);
}
await b.close();
