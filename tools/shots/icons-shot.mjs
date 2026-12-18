import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
const shots = [
  ["home-process", "/", '[data-section="process"]'], ["home-about", "/", '[data-section="about"]'],
  ["related", "/facings", '[data-section="related"]'], ["contact", "/contact", '[data-section="contact"]'],
  ["strip", "/labo", '[data-section="contact-strip"]'], ["footer", "/labo", "footer"], ["list", "/kronen-en-bruggen", ".check-list"],
];
for (const [vn, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  for (const [name, path, sel] of shots) {
    await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
    const el = p.locator(sel).first();
    if (!(await el.count())) { console.log(vn, name, "MISSING"); continue; }
    await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
    await el.screenshot({ path: out + `icons-${vn}-${name}.png` });
    console.log(vn, name, "icons:", await el.locator("svg").count(), "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  }
  console.log(vn, "errors", errors.length);
  await p.close();
}
await b.close();
