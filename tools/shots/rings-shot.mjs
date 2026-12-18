import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300/werkwijze", { waitUntil: "networkidle" });
  const top = await p.evaluate(() => document.querySelector("ol.steps").getBoundingClientRect().top + scrollY);
  // fill of each ring as a share of the circle, from the drawn dash offset
  const read = () => p.evaluate(() => [...document.querySelectorAll(".step")].map((s) => { const c = getComputedStyle(s); const q = c.getPropertyValue("--q") === "" ? 1 : Number(c.getPropertyValue("--q")); return ((Number(c.getPropertyValue("--i")) + q) / Number(c.getPropertyValue("--n"))).toFixed(2); }).join(" "));
  let k = 0;
  for (const f of [1.0, 0.8, 0.72, 0.66, 0.6, 0.45, 0.1, -0.6, -1.6]) {
    await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, top - h * f));
    await p.waitForTimeout(500);
    console.log(n, "steps top at", f, "of screen:", await read());
    if (f === 0.66 || f === 0.1) await p.screenshot({ path: out + `rings-${n}-${k}.png` });
    k++;
  }
  console.log(n, "errors", errors.length, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), "cards", await p.evaluate(() => { const a = [...document.querySelectorAll(".step")].map((s) => Math.round(s.getBoundingClientRect().left)); return [...new Set(a)].length + " columns"; }));
  await p.close();
}
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await r.goto("http://localhost:3300/werkwijze", { waitUntil: "networkidle" });
console.log("reduced motion offsets:", await r.evaluate(() => [...document.querySelectorAll(".step-ring-arc")].map((c) => getComputedStyle(c).strokeDashoffset).join(" ")));
await b.close();
