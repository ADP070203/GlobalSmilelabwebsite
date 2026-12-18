// Scroll-through recording. Usage: node tools/shots/record.mjs
// Scrolls the page with real wheel events (so Lenis and ScrollTrigger run as in a
// browser), records a video per viewport and saves a frame every STEP px into
// shots/record/, then tiles the frames into contact sheets.
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync, rmSync, readdirSync, renameSync } from "node:fs";

const base = "http://localhost:3300";
const out = "shots/record";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const runs = [
  { tag: "desktop", width: 1440, height: 900, step: 180, until: 5600, mobile: false },
  { tag: "mobile", width: 390, height: 844, step: 170, until: 4700, mobile: true },
];
const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });

for (const r of runs) {
  const ctx = await browser.newContext({
    viewport: { width: r.width, height: r.height },
    deviceScaleFactor: 1,
    recordVideo: { dir: `${out}/video-${r.tag}`, size: { width: r.width, height: r.height } },
  });
  const page = await ctx.newPage();
  const log = [];
  page.on("pageerror", (e) => log.push("PAGEERROR " + e));
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && log.push(m.type() + " " + m.text()));
  page.on("requestfailed", (q) => log.push("FAILED " + q.url()));
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  await page.mouse.move(r.width / 2, r.height / 2);

  const frames = [];
  let n = 0;
  const snap = async () => {
    const y = await page.evaluate(() => Math.round(window.scrollY));
    const f = `${out}/${r.tag}-${String(n++).padStart(2, "0")}-y${y}.png`;
    await page.screenshot({ path: f });
    frames.push({ f, y });
  };
  await snap();
  let target = 0;
  while (target < r.until) {
    // several small wheel ticks, like a real scroll gesture
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, r.step / 6);
      await page.waitForTimeout(40);
    }
    target += r.step;
    await page.waitForTimeout(650); // let smooth scroll settle
    await snap();
  }
  const state = await page.evaluate(() => ({
    y: Math.round(scrollY),
    webgl: !!document.querySelector("[data-stage-canvas] canvas"),
    canvases: [...document.querySelectorAll("[data-stage-canvas] canvas")].map((c) => `${c.width}x${c.height} ${getComputedStyle(c).opacity}`),
  }));
  console.log(r.tag, "frames", frames.length, "final", JSON.stringify(state));
  console.log(r.tag, "scrollY per frame:", frames.map((x) => x.y).join(" "));
  console.log(r.tag, "log:", log.length ? "\n  " + [...new Set(log)].slice(0, 12).join("\n  ") : "clean");

  // scroll back up quickly, one frame mid-way, to check reverse
  for (let i = 0; i < 20; i++) { await page.mouse.wheel(0, -260); await page.waitForTimeout(30); }
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${r.tag}-reverse.png` });
  await ctx.close();
  const vd = `${out}/video-${r.tag}`;
  const v = readdirSync(vd)[0];
  if (v) renameSync(`${vd}/${v}`, `${out}/${r.tag}.webm`);

  // contact sheets
  const cols = r.mobile ? 8 : 4, tw = r.mobile ? 300 : 640;
  const th = Math.round((tw * r.height) / r.width);
  const per = r.mobile ? 16 : 12;
  for (let s = 0; s * per < frames.length; s++) {
    const part = frames.slice(s * per, s * per + per);
    const rows = Math.ceil(part.length / cols);
    const tiles = await Promise.all(part.map(async (x, i) => ({
      input: await sharp(x.f).resize(tw, th).toBuffer(),
      left: (i % cols) * tw, top: Math.floor(i / cols) * th,
    })));
    await sharp({ create: { width: cols * tw, height: rows * th, channels: 3, background: "#000" } })
      .composite(tiles).jpeg({ quality: 82 }).toFile(`${out}/sheet-${r.tag}-${s + 1}.jpg`);
  }
}
await browser.close();
