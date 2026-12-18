import { chromium } from "playwright";
const o = "/private/tmp/claude-501/s/427690223872/scratchpad";
const b = await chromium.launch();
for (const [w, h, n] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto("http://localhost:3300/en/products", { waitUntil: "networkidle" }); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${o}/shoptop-${n}.jpg`, type: "jpeg", quality: 72 });
  const y = await p.locator(".shop-card").first().evaluate(e => Math.round(e.getBoundingClientRect().top));
  console.log(n, "first product top at", y, "of", h, "| h1 count", await p.locator("h1").count());
}
await b.close();
