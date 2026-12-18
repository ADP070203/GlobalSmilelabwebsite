// Testimonials: order, auto-advance every 10 s, stop on click. node tools/shots/reviews-shot.mjs
import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
const shown = (p) => p.evaluate(() => document.querySelector(".quotes-stage .quote[data-active] .quote-name").textContent);
for (const [tag, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300/", { waitUntil: "networkidle" });
  console.log(tag, "tabs", await p.evaluate(() => [...document.querySelectorAll(".quote-tab")].map((t) => t.textContent)), "first", await shown(p));
  await p.waitForTimeout(10500); console.log(tag, "after 10.5s", await shown(p));
  await p.waitForTimeout(10000); console.log(tag, "after 20.5s", await shown(p));
  await p.locator(".quote-tab").nth(0).click(); await p.mouse.move(5, 5);
  await p.waitForTimeout(11000); console.log(tag, "11s after click", await shown(p));
  await p.locator('[data-section="reviews"]').screenshot({ path: `${out}sec-reviews-${tag}.png` });
  console.log(tag, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), "errors", errors.length);
  await p.close();
}
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await r.goto("http://localhost:3300/en", { waitUntil: "networkidle" }); const a = await shown(r); await r.waitForTimeout(10500);
console.log("reduced motion (EN): first", a, "after 10.5s", await shown(r));
await b.close();
