import { chromium } from "playwright";
import sharp from "sharp";
const BASE = "http://localhost:3300";
const OUT = "shots/review";
const BOOK = "https://agenda.clickdocdentist.be/short/2B4OaRgY5BLx6ZVG";
async function run(name, launchArgs, ctxOpts, W, H) {
  const browser = await chromium.launch({ args: launchArgs });
  const mobile = W < 800;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: mobile, isMobile: mobile, ...ctxOpts });
  const page = await ctx.newPage();
  const logs = [];
  page.on("console", m => { if (["error","warning"].includes(m.type())) logs.push(m.type()+": "+m.text().slice(0,200)); });
  page.on("pageerror", e => logs.push("pageerror: "+e.message));
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(ctxOpts.javaScriptEnabled === false ? 800 : 5000);
  const tag = `${name}-${W}`;
  await page.screenshot({ path: `${OUT}/fb-${tag}-top.png` });
  // full page via scrolling screenshots stitched as a strip of thumbnails
  const info = await page.evaluate(`(() => {
    const vis = (e) => { const s = getComputedStyle(e); if (s.visibility === "hidden" || s.display === "none") return false; let o = 1; for (let n = e; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o > 0.5 && e.getBoundingClientRect().width > 0; };
    const texts = [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main dt, main dd, main li, footer a, footer p, [data-beat]")];
    const hiddenTexts = texts.filter(e => e.textContent.trim() && !vis(e) && !e.closest(".sr-only") && !e.classList.contains("sr-only")).map(e => e.tagName + ":" + e.textContent.trim().slice(0, 50));
    const books = [...document.querySelectorAll('a[href="${BOOK}"]')].map(a => { const b = a.getBoundingClientRect(); return { t: a.textContent.trim().slice(0, 20), vis: vis(a), top: Math.round(b.top + scrollY), h: Math.round(b.height) }; });
    const hdr = document.querySelector("header"); 
    return { cls: document.documentElement.className, docH: document.documentElement.scrollHeight, hiddenTexts, books: books.slice(0, 3), headerPos: getComputedStyle(hdr).position,
      beats: [...document.querySelectorAll("[data-beat]")].map(e => { const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.height), getComputedStyle(e).opacity]; }),
      canvases: [...document.querySelectorAll("canvas")].map(c => [c.width, c.height, c.style.visibility]), frameImg: (() => { const i = document.querySelector("[data-stage-frame]"); return i ? [i.complete, i.naturalWidth, i.style.visibility, i.currentSrc] : null; })(),
      storyPanels: document.querySelectorAll("[data-story-panel], .story-panel").length, webgl: (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return "err"; } })() };
  })()`);
  console.log("==", tag, JSON.stringify(info, null, 0));
  const shots = [];
  const n = Math.min(14, Math.ceil(info.docH / H));
  for (let i = 0; i < n; i++) {
    await page.evaluate(`window.scrollTo(0, ${Math.round(i * (info.docH - H) / Math.max(1, n - 1))})`); await page.waitForTimeout(500);
    const f = `${OUT}/fb-${tag}-${String(i).padStart(2, "0")}.png`; await page.screenshot({ path: f }); shots.push(f);
    if (i === 3) { const hb = await page.evaluate(`(() => { const a = document.querySelector('header a[href="${BOOK}"]'); const b = a.getBoundingClientRect(); const h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { top: Math.round(b.top), hit: !!h && (h === a || a.contains(h)), y: scrollY }; })()`); console.log("  header book mid-page", JSON.stringify(hb)); }
  }
  const sc = mobile ? 0.5 : 0.3, tw = Math.round(W * sc), th = Math.round(H * sc), cols = 7;
  const comps = await Promise.all(shots.map(async (f, j) => ({ input: await sharp(f).resize(tw, th).toBuffer(), left: (j % cols) * (tw + 6), top: Math.floor(j / cols) * (th + 6) })));
  await sharp({ create: { width: cols * (tw + 6), height: Math.ceil(shots.length / cols) * (th + 6), channels: 3, background: "#ff00ff" } }).composite(comps).png().toFile(`${OUT}/fb-${tag}-grid.png`);
  console.log("  logs", JSON.stringify([...new Set(logs)]));
  await browser.close();
}
for (const [W, H] of [[390, 844], [1440, 900]]) {
  await run("reduced", [], { reducedMotion: "reduce" }, W, H);
  await run("nojs", [], { javaScriptEnabled: false }, W, H);
  await run("nowebgl", ["--disable-gpu", "--disable-3d-apis", "--disable-webgl", "--disable-webgl2"], {}, W, H);
}
