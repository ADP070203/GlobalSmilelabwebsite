// Frames through the end of the story and the handover. Usage: node tools/shots/ending.mjs
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const out = "shots/ending"; mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
for (const r of [{ tag: "d", w: 1440, h: 900, cols: 4, tw: 640 }, { tag: "m", w: 390, h: 844, cols: 8, tw: 300 }]) {
  const ctx = await browser.newContext({ viewport: { width: r.w, height: r.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3300/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  const tTop = await page.evaluate(() => document.querySelector("[data-section='treatments']").getBoundingClientRect().top + scrollY);
  // the sheet's top edge enters the viewport at tTop - vh and reaches the top at tTop
  const from = tTop - r.h * 1.7, to = tTop + r.h * 0.05, n = 8;
  const tiles = [];
  const th = Math.round((r.tw * r.h) / r.w);
  for (let i = 0; i < n; i++) {
    const y = from + ((to - from) * i) / (n - 1);
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(1300);
    const buf = await page.screenshot();
    tiles.push({ input: await sharp(buf).resize(r.tw, th).toBuffer(), left: (i % r.cols) * r.tw, top: Math.floor(i / r.cols) * th });
  }
  const rows = Math.ceil(n / r.cols);
  await sharp({ create: { width: r.cols * r.tw, height: rows * th, channels: 3, background: "#000" } }).composite(tiles).jpeg({ quality: 85 }).toFile(`${out}/ending-${r.tag}.jpg`);
  await ctx.close();
}
await browser.close();
console.log("done");
