import { chromium } from "playwright";
import sharp from "sharp";
const BASE = "http://localhost:3300/";
const OUT = "shots/review";
const [,, vw, vh, input] = process.argv; // input: wheel|touch
const W = +vw, H = +vh, mobile = input === "touch";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: mobile, isMobile: mobile });
const page = await ctx.newPage();
const logs = [];
page.on("console", m => { if (["error","warning"].includes(m.type())) logs.push(m.text().slice(0,150)); });
page.on("pageerror", e => logs.push("pageerror: "+e.message));
await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
const cdp = await ctx.newCDPSession(page);
const step = async (dy) => {
  if (mobile) await cdp.send("Input.synthesizeScrollGesture", { x: W/2, y: H/2, yDistance: -dy, speed: 1200, gestureSourceType: "touch" });
  else await page.mouse.wheel(0, dy);
};
await page.mouse.move(W/2, H/2);
const state = () => page.evaluate(() => {
  const st = document.querySelector("[data-stage]");
  const slot = document.querySelector("[data-stage-canvas]").getBoundingClientRect();
  const layers = document.querySelector("[data-stage-layers]");
  const beats = [...document.querySelectorAll("[data-beat]")].map(e => +(+getComputedStyle(e).opacity * +getComputedStyle(e.parentElement).opacity).toFixed(2));
  const parts = [...document.querySelectorAll("[data-part]")].map(e => +(+getComputedStyle(e).opacity).toFixed(2));
  return { y: Math.round(scrollY), focus: st.dataset.focus, count: document.querySelector("[data-story-count]").textContent, beats, parts,
    seq: layers.dataset.sequence, live: layers.dataset.live || "", slot: { x: slot.x, y: slot.y, w: slot.width, h: slot.height },
    stTop: Math.round(st.getBoundingClientRect().top) };
});
async function sig() {
  const buf = await page.screenshot({ clip: { x: 0, y: 0, width: W, height: H } });
  const s = await state();
  const cx = Math.max(0, Math.round(s.slot.x + s.slot.w/2 - s.slot.h*0.3)), cw = Math.min(W - cx, Math.round(s.slot.h*0.6));
  const raw = await sharp(buf).extract({ left: cx, top: Math.max(0, Math.round(s.slot.y)), width: cw, height: Math.min(H - Math.max(0,Math.round(s.slot.y)), Math.round(s.slot.h)) }).resize(40, 60, { fit: "fill" }).greyscale().raw().toBuffer();
  let mean = 0; for (const v of raw) mean += v; mean /= raw.length;
  let sd = 0; for (const v of raw) sd += (v-mean)**2; sd = Math.sqrt(sd/raw.length);
  return { s, raw, mean, sd, buf };
}
const diff = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) d += Math.abs(a[i]-b[i]); return d / a.length; };
const info = await page.evaluate(() => { const w = document.querySelector("[data-stage-wrap]"); return { end: w.offsetHeight - innerHeight, doc: document.documentElement.scrollHeight }; });
console.log("info", JSON.stringify(info));
const rows = []; let prev = null; let n = 0; let sent = 0;
const run = async (dir, until, label) => {
  for (let i = 0; i < 400; i++) {
    await step(60 * dir); sent += 60 * dir;
    await page.waitForTimeout(mobile ? 60 : 90);
    const g = await sig();
    const d = prev ? diff(g.raw, prev.raw) : 0;
    rows.push({ label, y: g.s.y, sent, d: +d.toFixed(2), mean: +g.mean.toFixed(1), sd: +g.sd.toFixed(1), focus: g.s.focus, count: g.s.count, beats: g.s.beats.join("/"), parts: g.s.parts.join("/"), live: g.s.live, seq: g.s.seq, stTop: g.s.stTop });
    if (n % 6 === 0) await sharp(g.buf).toFile(`${OUT}/scroll-${input}-${label}-${String(n).padStart(3,"0")}-y${g.s.y}.png`);
    n++; prev = g;
    if (until(g.s.y)) break;
  }
};
await run(1, y => y >= info.end + H * 1.2, "down");
await page.waitForTimeout(800);
console.log("after down: sent", sent, "scrollY", (await state()).y);
await run(-1, y => y <= 0, "up");
await page.waitForTimeout(800);
console.log("after up: sent", sent, "scrollY", (await state()).y);
for (const r of rows) console.log([r.label, r.y, r.sent, "d="+r.d, "sd="+r.sd, "f="+r.focus, r.count, "b="+r.beats, "p="+r.parts, r.live, r.seq, r.stTop].join(" "));
// down vs up consistency: compare states at similar y
// fast scroll
await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
for (let i = 0; i < 8; i++) { await step(1500); await page.waitForTimeout(40); }
await page.waitForTimeout(1500);
let s = await state(); console.log("fast down", JSON.stringify(s));
await page.screenshot({ path: `${OUT}/scroll-${input}-fast-down.png` });
for (let i = 0; i < 4; i++) { await step(-1500); await page.waitForTimeout(40); }
await page.waitForTimeout(1500);
s = await state(); console.log("fast up", JSON.stringify(s));
await page.screenshot({ path: `${OUT}/scroll-${input}-fast-up.png` });
// jump bottom and back
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(1200);
console.log("jump bottom", JSON.stringify(await state()));
await page.screenshot({ path: `${OUT}/scroll-${input}-jump-bottom.png` });
await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(1500);
console.log("jump top", JSON.stringify(await state()));
await page.screenshot({ path: `${OUT}/scroll-${input}-jump-top.png` });
// keyboard End / Home
await page.keyboard.press("End"); await page.waitForTimeout(2500); console.log("End key y", (await state()).y);
await page.keyboard.press("Home"); await page.waitForTimeout(2500); console.log("Home key y", (await state()).y);
// reload mid story
const mid = Math.round(info.end * 0.55);
await page.evaluate(y => window.scrollTo(0, y), mid); await page.waitForTimeout(1500);
const before = await state(); await page.screenshot({ path: `${OUT}/scroll-${input}-reload-before.png` });
await page.reload({ waitUntil: "networkidle" }); await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/scroll-${input}-reload-after-early.png` });
await page.waitForTimeout(3000);
const after = await state(); await page.screenshot({ path: `${OUT}/scroll-${input}-reload-after.png` });
console.log("reload before", JSON.stringify(before)); console.log("reload after", JSON.stringify(after));
console.log("logs", JSON.stringify([...new Set(logs)]));
await browser.close();
