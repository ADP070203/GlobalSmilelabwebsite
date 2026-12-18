import { chromium } from "playwright";
const out = process.argv[2];
const b = await chromium.launch();
for (const [w, h, n] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto("http://localhost:3300/en", { waitUntil: "networkidle" });
  const s = p.locator('[data-section="noninvasive"]');
  await s.scrollIntoViewIfNeeded();
  await p.waitForTimeout(800);
  await s.screenshot({ path: `${out}/ba-${n}.png` });
  if (n === "d") { await p.evaluate(() => scrollBy(0, -200)); await p.locator('input[value="smile"]').check({ force: true }); await p.waitForTimeout(500); await s.screenshot({ path: `${out}/ba-d2.png` }); }
  console.log(n, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), "errors", errs.length);
}
await b.close();
