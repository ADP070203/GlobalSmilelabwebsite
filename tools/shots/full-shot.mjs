import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/full/"; await mkdir(out, { recursive: true });
const b = await chromium.launch();
const pages = [["home", "/"], ["labo", "/labo"], ["kronen", "/kronen-en-bruggen"], ["prothese", "/uitneembare-protheses"], ["facings", "/facings"], ["guards", "/mondbeschermers-en-splints"], ["werkwijze", "/werkwijze"], ["producten", "/producten"], ["vacatures", "/vacatures"], ["contact", "/contact"], ["en", "/en"], ["enlab", "/en/lab"]];
for (const [tag, w, h, outw] of [["d", 1440, 900, 900], ["m", 390, 844, 390], ["s", 320, 640, 320], ["t", 768, 1024, 600], ["w", 2560, 1440, 1100]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message)); p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const [n, path] of pages) {
    await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 500) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(40); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200);
    const info = await p.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth, h1: document.querySelectorAll("h1").length, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).length }));
    if (info.overflow || info.h1 !== 1 || info.broken) console.log("PROBLEM", tag, n, JSON.stringify(info));
    if (tag === "d" || tag === "m" || (tag === "w" && (n === "home" || n === "labo"))) {
      const buf = await p.screenshot({ fullPage: true }); const m = await sharp(buf).metadata();
      const step = Math.round(m.width * (tag === "m" ? 5.5 : 2.4)); let i = 0;
      for (let y = 0; y < m.height; y += step) await sharp(buf).extract({ left: 0, top: y, width: m.width, height: Math.min(step, m.height - y) }).resize({ width: outw }).png().toFile(`${out}${tag}-${n}-${i++}.png`);
    }
  }
  console.log(tag, "done, errors", errors.length, errors.slice(0, 3));
  await p.close();
}
// the scroll story with motion on
for (const [tag, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300/", { waitUntil: "networkidle" }); await p.waitForTimeout(1200);
  let i = 0;
  for (const f of [0, 0.9, 1.8, 2.7, 3.6, 4.6]) { await p.evaluate((y) => scrollTo(0, y), h * f); await p.waitForTimeout(1300); await p.screenshot({ path: `${out}story-${tag}-${i++}.png` }); }
  console.log("story", tag, "errors", errors.length);
  await p.close();
}
await b.close();
