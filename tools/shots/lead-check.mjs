// Lead spot checks after the review fixes. Usage: node tools/shots/lead-check.mjs
import { chromium } from "playwright";
const base = "http://localhost:3300";
const out = "shots/lead";
const browser = await chromium.launch();
const shot = async (tag, w, h, url, fn) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1 });
  const page = await ctx.newPage();
  await page.goto(base + url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  if (fn) await fn(page);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/fix-${tag}.png` });
  await ctx.close();
};
const toSection = (k, dy = 0) => async (page) => {
  await page.evaluate(([k, dy]) => {
    const el = document.querySelector(k);
    window.scrollTo(0, el.getBoundingClientRect().top + scrollY + dy);
  }, [k, dy]);
};
for (const w of [768, 1024, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  const r = await page.evaluate(() => {
    const n = document.querySelector("[data-treatment='implants'] .card-name");
    const cs = getComputedStyle(n);
    return { w: n.getBoundingClientRect().width, max: cs.maxWidth, lines: Math.round(n.getBoundingClientRect().height / parseFloat(cs.lineHeight)), fs: cs.fontSize, sw: n.scrollWidth };
  });
  console.log(w, JSON.stringify(r));
  await ctx.close();
}
await shot("card-1440", 1440, 900, "/", toSection("[data-treatment='implants']", -200));
await shot("card-1024", 1024, 768, "/", toSection("[data-treatment='implants']", -200));
await shot("care-1440", 1440, 900, "/", toSection("[data-section='care']"));
await shot("care-390", 390, 844, "/", toSection("[data-section='care']"));
await shot("compare-1440", 1440, 900, "/", toSection("[data-section='compare']"));
await shot("contact-768", 768, 1024, "/", toSection("[data-section='contact']"));
await shot("hero-768", 768, 1024, "/");
await shot("hero-leaving-390", 390, 844, "/", async (p) => p.evaluate(() => scrollTo(0, 300)));
await shot("footer-390", 390, 844, "/", async (p) => p.evaluate(() => scrollTo(0, 99999)));
await shot("404-390", 390, 844, "/does-not-exist");
await browser.close();
