import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h] of [["1440", 1440, 900], ["1100", 1100, 800], ["768", 768, 900], ["390", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300/", { waitUntil: "networkidle" });
  const el = p.locator("ul.cards-4");
  await el.scrollIntoViewIfNeeded();
  await p.waitForTimeout(600);
  const info = await p.evaluate(() => [...document.querySelectorAll(".cards-4 .card")].map((c) => {
    const i = c.querySelector(".card-image"), t = c.querySelector(".card-text").getBoundingClientRect();
    const r = i?.getBoundingClientRect();
    return { k: c.dataset.card, img: i ? [i.naturalWidth, getComputedStyle(i).display] : null, textRight: Math.round(t.right), imgLeft: r ? Math.round(r.left) : null };
  }));
  console.log(n, JSON.stringify(info), "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), errors.length);
  await el.screenshot({ path: out + `cards-${n}.png` });
}
await b.close();
