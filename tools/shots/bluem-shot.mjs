import { chromium } from "playwright";
const o = "/private/tmp/claude-501/s/427690223872/scratchpad";
const b = await chromium.launch();
for (const [w, h, n] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errs = []; p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.goto("http://localhost:3300/producten", { waitUntil: "networkidle" });
  const l = p.locator(".price-list");
  await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
  await p.evaluate(async () => { for (const i of document.querySelectorAll(".price-photo")) { i.loading = "eager"; if (!i.complete) await new Promise(r => { i.onload = i.onerror = r; }); } });
  await l.screenshot({ path: `${o}/bluem-${n}.jpg`, type: "jpeg", quality: 72 });
  const bad = await p.evaluate(() => [...document.querySelectorAll(".price-photo")].filter(i => !i.naturalWidth).length);
  console.log(n, "photos", await p.locator(".price-photo").count(), "broken", bad, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), "errors", errs.length);
}
await b.close();
