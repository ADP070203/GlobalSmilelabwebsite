import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  for (const [name, path] of [["labo", "/labo"], ["kronen", "/kronen-en-bruggen"], ["prothese", "/uitneembare-protheses"], ["guards", "/mondbeschermers-en-splints"], ["werk", "/werkwijze"], ["home", "/"], ["en", "/en/removable-dentures"]]) {
    await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
    const figs = p.locator(".row-figure img");
    const count = await figs.count();
    const loaded = await p.evaluate(async () => { const a = [...document.querySelectorAll(".row-figure img, .cards-4 .card-image")]; a.forEach((i) => (i.loading = "eager")); await Promise.all(a.map((i) => i.decode().catch(() => {}))); return a.filter((i) => i.naturalWidth > 0).length + "/" + a.length; });
    console.log(n, name, "row pictures", count, "loaded", loaded, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
    if (count) { await figs.first().scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({ path: out + `rows-${n}-${name}.png` }); }
  }
  console.log(n, "errors", errors.length);
  await p.close();
}
await b.close();
