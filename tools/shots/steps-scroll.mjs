import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h, path] of [["d", 1440, 900, "/werkwijze"], ["m", 390, 844, "/werkwijze"], ["c", 1440, 900, "/kronen-en-bruggen"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300" + path, { waitUntil: "networkidle" });
  const g = await p.evaluate(() => { const e = document.querySelector(".steps-scroll"), r = e.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height, stage: e.querySelector(".steps-stage").offsetHeight, hdr: parseFloat(getComputedStyle(e.querySelector(".steps-stage")).top) }; });
  const room = g.h - g.stage;
  let k = 0;
  for (const f of [0.02, 0.3, 0.5, 0.7, 0.98]) {
    await p.evaluate((y) => window.scrollTo(0, y), g.top - g.hdr + room * f);
    await p.waitForTimeout(900);
    const s = await p.evaluate(() => { const e = document.querySelector(".steps-scroll"); const a = [...e.querySelectorAll(".step")]; const vis = a.filter((x) => getComputedStyle(x).opacity === "1").map((x) => a.indexOf(x) + 1); const st = e.querySelector(".steps-stage").getBoundingClientRect(); return { p: e.style.getPropertyValue("--p"), visible: vis, dial: e.querySelector(".steps-dial-number").textContent, stageTop: Math.round(st.top) }; });
    console.log(n, f, JSON.stringify(s));
    if (k % 2 === 0 || n !== "c") await p.screenshot({ path: out + `steps-${n}-${k}.png` });
    k++;
  }
  console.log(n, "errors", errors.length, "overflow", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await p.close();
}
// reduced motion: the plain list
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await r.goto("http://localhost:3300/werkwijze", { waitUntil: "networkidle" });
console.log("reduced", await r.evaluate(() => ({ sticky: getComputedStyle(document.querySelector(".steps-stage")).position, dial: getComputedStyle(document.querySelector(".steps-dial")).display, shown: [...document.querySelectorAll(".step")].filter((x) => getComputedStyle(x).opacity === "1").length })));
await b.close();
