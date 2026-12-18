import { chromium } from "playwright";
import sharp from "sharp";
import fs from "fs";
const BASE = "http://localhost:3300";
const OUT = "shots/review";
const [,, vw, vh, path = "/", tag = "nl", mode = "full"] = process.argv;
const W = +vw, H = +vh;
const mobile = W < 800;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
const page = await ctx.newPage();
const logs = [];
page.on("console", m => { if (["error","warning"].includes(m.type())) logs.push(m.type()+": "+m.text()); });
page.on("pageerror", e => logs.push("pageerror: "+e.message));
await page.goto(BASE + path, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const prefix = `${OUT}/${tag}-${W}x${H}`;
const shots = [];
async function snap(name, y) {
  if (y != null) { await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(900); }
  const f = `${prefix}-${name}.png`;
  await page.screenshot({ path: f });
  shots.push(f);
  return f;
}
await snap("00-hero", 0);
const info = await page.evaluate(() => {
  const w = document.querySelector("[data-stage-wrap]").getBoundingClientRect();
  const hero = document.querySelector("[data-stage-wrap] > :first-child").getBoundingClientRect();
  const secs = [...document.querySelectorAll("main > section, main > div, footer")].map(e => ({ id: e.id, ds: e.dataset.section, top: e.getBoundingClientRect().top + scrollY, h: e.offsetHeight }));
  return { wrapTop: w.top + scrollY, wrapH: w.height, heroH: hero.height, docH: document.documentElement.scrollHeight, ih: innerHeight, secs, cls: document.documentElement.className };
});
console.log(JSON.stringify(info));
if (mode === "full") {
  const end = info.wrapTop + info.wrapH - H;
  const N = 12;
  for (let i = 1; i <= N; i++) await snap(`story-${String(i).padStart(2,"0")}`, Math.round(end * i / N));
  await snap("handover-a", Math.round(end + H * 0.3));
  await snap("handover-b", Math.round(end + H * 0.6));
  let y = info.wrapTop + info.wrapH - 70, k = 0;
  while (y < info.docH - H) { await snap(`sec-${String(k++).padStart(2,"0")}`, Math.round(y)); y += H * 0.8; }
  await snap(`sec-${String(k++).padStart(2,"0")}`, info.docH - H);
  // montage
  const per = mobile ? 4 : 2, scale = mobile ? 1 : 0.6;
  const tw = Math.round(W * scale), th = Math.round(H * scale);
  for (let i = 0, s = 0; i < shots.length; i += per, s++) {
    const grp = shots.slice(i, i + per);
    const comps = await Promise.all(grp.map(async (f, j) => ({ input: await sharp(f).resize(tw, th).toBuffer(), left: j * (tw + 8), top: 0 })));
    await sharp({ create: { width: per * (tw + 8), height: th, channels: 3, background: "#ff00ff" } }).composite(comps).png().toFile(`${prefix}-sheet-${String(s).padStart(2,"0")}.png`);
  }
}
console.log("logs", JSON.stringify(logs));
console.log(shots.length, "shots");
await browser.close();
