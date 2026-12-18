import { chromium } from "playwright";
const o = "/private/tmp/claude-501/s/427690223872/scratchpad";
const base = "http://localhost:3300";
const b = await chromium.launch();
for (const [w, h, n] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errs = []; p.on("console", m => m.type() === "error" && errs.push(m.text())); p.on("pageerror", e => errs.push(String(e)));
  await p.goto(base + "/producten", { waitUntil: "networkidle" });
  const sec = p.locator('[data-section="shop"]');
  await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  await p.evaluate(async () => { for (const i of document.querySelectorAll(".shop-photo img")) { i.loading = "eager"; if (!i.complete) await new Promise(r => { i.onload = i.onerror = r; }); } });
  await sec.screenshot({ path: `${o}/shop-${n}.jpg`, type: "jpeg", quality: 70 });
  const all = await p.locator(".shop-card").count();
  await p.fill("#shop-q", "mond"); const q = await p.locator(".shop-card").count();
  await p.fill("#shop-q", ""); await p.getByRole("button", { name: "Tandenborstels" }).click(); const c = await p.locator(".shop-card").count();
  await p.fill("#shop-q", "zzz"); const none = await p.locator(".shop-empty").count();
  await p.getByRole("button", { name: /Wis/ }).click(); const back = await p.locator(".shop-card").count();
  console.log(n, { all, searchMond: q, brushes: c, emptyState: none, afterReset: back, overflow: await p.evaluate(() => document.documentElement.scrollWidth > innerWidth) });
  await p.locator('[data-product="gel"]').click(); await p.waitForLoadState("networkidle");
  console.log(n, "opened", new URL(p.url()).pathname, "| h1:", await p.locator("h1").innerText(), "| h1 count", await p.locator("h1").count(), "| title:", await p.title());
  await p.screenshot({ path: `${o}/product-${n}.jpg`, type: "jpeg", quality: 70, fullPage: n === "m" });
  const en = await p.locator('.lang-toggle a[hreflang="en"]').first().getAttribute("href");
  console.log(n, "EN link", en, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), "errors", errs.length, errs.slice(0, 2));
  await p.close();
}
// every product page in both languages
const p = await b.newPage();
let bad = 0, n = 0;
for (const list of ["/producten", "/en/products"]) {
  await p.goto(base + list, { waitUntil: "networkidle" });
  const hrefs = await p.locator(".shop-card").evaluateAll(a => a.map(x => x.getAttribute("href")));
  for (const h of hrefs) { const r = await p.goto(base + h); n++; const ok = r.status() === 200 && (await p.locator("h1").count()) === 1 && await p.locator(".product-detail-photo img").evaluate(i => i.complete && i.naturalWidth > 0); if (!ok) { bad++; console.log("BAD", h); } }
}
const r404 = await p.goto(base + "/producten/bestaat-niet");
console.log("product pages checked", n, "bad", bad, "| unknown product ->", r404.status());
await b.close();
