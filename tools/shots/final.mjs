import { chromium } from "playwright";
import { createRequire } from "node:module";
const sharp = createRequire(import.meta.url)("sharp");
const o = "/private/tmp/claude-501/s/427690223872/scratchpad";
const b = await chromium.launch();
// reduced motion home (story panels), desktop + phone
for (const [w, h, n] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.goto("http://localhost:3300/en", { waitUntil: "networkidle" });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
  await p.waitForTimeout(600);
  const buf = await p.screenshot({ fullPage: true });
  await sharp(buf).resize({ width: n === "d" ? 620 : 300 }).extract({ left: 0, top: 0, width: n === "d" ? 620 : 300, height: n === "d" ? 2400 : 2600 }).jpeg({ quality: 65 }).toFile(`${o}/rm-${n}.jpg`);
  console.log("reduced", n, "errors", errs.length, errs.slice(0, 2));
  await p.close();
}
// motion on inner pages + client navigation between pages, tablet width
const p = await b.newPage({ viewport: { width: 768, height: 1024 } });
const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => m.type() === "error" && errs.push(m.text()));
for (const u of ["/", "/kronen-en-bruggen", "/facings", "/producten", "/contact", "/"]) {
  await p.goto("http://localhost:3300" + u, { waitUntil: "networkidle" });
  await p.mouse.wheel(0, 1500); await p.waitForTimeout(900);
  const y = await p.evaluate(() => scrollY);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  console.log("768", u, "scrolled", Math.round(y), "overflow", ov);
}
await p.goto("http://localhost:3300/", { waitUntil: "networkidle" });
await p.screenshot({ path: `${o}/home-768.jpg`, type: "jpeg", quality: 65 });
console.log("768 errors", errs.length, errs.slice(0, 3));
// no-JS
const c = await b.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
const q = await c.newPage(); await q.goto("http://localhost:3300/");
console.log("no-js h1:", await q.locator("h1").innerText(), "| beats visible:", await q.locator(".story-panel").count());
await b.close();
