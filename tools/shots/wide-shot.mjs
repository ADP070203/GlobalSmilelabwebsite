// Large-monitor check: node tools/shots/wide-shot.mjs
import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [w, h] of [[1280, 720], [1440, 900], [1920, 1080], [2560, 1440], [3840, 2160]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  for (const [name, path] of [["home", "/"], ["labo", "/labo"], ["producten", "/producten"]]) {
    await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
    const info = await p.evaluate(() => {
      const wrap = document.querySelector("main .wrap") ?? document.querySelector(".wrap");
      return { root: getComputedStyle(document.documentElement).fontSize, wrap: Math.round(wrap.getBoundingClientRect().width),
        share: +(wrap.getBoundingClientRect().width / innerWidth).toFixed(2),
        body: getComputedStyle(document.querySelector("main p")).fontSize, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    console.log(w, name, JSON.stringify(info), "errors", errors.length);
    if (name !== "producten") await p.screenshot({ path: out + `wide-${w}-${name}.png` });
  }
  if (w >= 1920) { // the scroll story with motion on
    const m = await b.newPage({ viewport: { width: w, height: h } });
    await m.goto("http://localhost:3300/", { waitUntil: "networkidle" });
    await m.evaluate((y) => window.scrollTo(0, y), h * 1.6); await m.waitForTimeout(1500);
    await m.screenshot({ path: out + `wide-${w}-story.png` }); await m.close();
  }
  await p.close();
}
await b.close();
