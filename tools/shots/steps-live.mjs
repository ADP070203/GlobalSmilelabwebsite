import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  for (const [name, path] of [["werk", "/werkwijze"], ["home", "/"], ["guards", "/mondbeschermers-en-splints"]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errors = []; p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
    const top = await p.evaluate(() => document.querySelector("ol.steps").getBoundingClientRect().top + scrollY);
    const read = () => p.evaluate(() => [...document.querySelectorAll(".step")].map((s) => (s.style.getPropertyValue("--q") || "-") + (s.hasAttribute("data-row-start") ? "*" : "")).join(" "));
    for (const [k, f] of [[0, 0.72], [1, 0.25]]) {
      await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, top - h * f)); await p.waitForTimeout(700);
      console.log(n, name, f, await read());
      if (name !== "guards" || k === 1) await p.screenshot({ path: out + `live-${n}-${name}-${k}.png` });
    }
    console.log(n, name, "errors", errors.length, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
    await p.close();
  }
}
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await r.goto("http://localhost:3300/werkwijze", { waitUntil: "networkidle" });
await r.locator("ol.steps").scrollIntoViewIfNeeded(); await r.waitForTimeout(400);
await r.locator("ol.steps").screenshot({ path: out + "live-reduced.png" });
console.log("reduced opacity", await r.evaluate(() => [...document.querySelectorAll(".step")].map((s) => getComputedStyle(s).opacity).join(" ")));
await b.close();
