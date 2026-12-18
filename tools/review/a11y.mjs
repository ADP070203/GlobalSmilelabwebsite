import { chromium } from "playwright";
const BASE = "http://localhost:3300";
const OUT = "shots/review";
const browser = await chromium.launch();
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(3000);
  console.log("TAB ORDER 1440");
  const seen = [];
  for (let i = 0; i < 70; i++) {
    await page.keyboard.press("Tab"); await page.waitForTimeout(450);
    const r = await page.evaluate(() => {
      const a = document.activeElement; if (!a || a === document.body) return { tag: "BODY" };
      const s = getComputedStyle(a); const b = a.getBoundingClientRect();
      const hb = document.querySelector("header").getBoundingClientRect().bottom;
      const inHeader = !!a.closest("header");
      const cx = b.left + b.width / 2, cy = b.top + Math.min(b.height / 2, 20);
      const hit = document.elementFromPoint(cx, cy);
      let op = 1; for (let n = a; n && n.nodeType === 1; n = n.parentElement) op *= +getComputedStyle(n).opacity;
      return { tag: a.tagName, role: a.getAttribute("role") || "", text: (a.getAttribute("aria-label") || a.textContent).trim().replace(/\s+/g, " ").slice(0, 34), outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor} off${s.outlineOffset}`, shadow: s.boxShadow === "none" ? "" : "shadow", top: Math.round(b.top), bottom: Math.round(b.bottom), inView: b.bottom > 0 && b.top < innerHeight, underHeader: !inHeader && b.top < hb - 2 && b.bottom > 0, hitOK: !!hit && (hit === a || a.contains(hit) || hit.contains(a)), op: +op.toFixed(2), y: Math.round(scrollY), fv: a.matches(":focus-visible") };
    });
    console.log(" ", i + 1, JSON.stringify(r));
    const key = r.tag + r.text + r.top + r.y;
    if (i < 3 || [12, 13, 14].includes(i)) await page.screenshot({ path: `${OUT}/tab-1440-${String(i + 1).padStart(2, "0")}.png` });
    if (r.role === "slider") await page.screenshot({ path: `${OUT}/tab-1440-slider.png` });
    if (r.text.startsWith("Privacy")) { await page.screenshot({ path: `${OUT}/tab-1440-last.png` }); break; }
  }
  // slider keyboard
  const slider = page.locator('[role="slider"]').first();
  console.log("SLIDER count", await page.locator('[role="slider"]').count(), "input range", await page.locator('input[type=range]').count());
  const sl = (await page.locator('[role="slider"]').count()) ? slider : page.locator('input[type=range]').first();
  await sl.focus(); await page.waitForTimeout(600);
  const sv = () => sl.evaluate(e => ({ now: e.getAttribute("aria-valuenow") ?? e.value, text: e.getAttribute("aria-valuetext"), label: e.getAttribute("aria-label") || e.getAttribute("aria-labelledby"), min: e.getAttribute("aria-valuemin") ?? e.min, max: e.getAttribute("aria-valuemax") ?? e.max, tag: e.tagName, w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height) }));
  console.log(" start", JSON.stringify(await sv()));
  for (const k of ["ArrowRight", "ArrowRight", "ArrowLeft", "Home", "End", "PageDown", "ArrowUp"]) { await page.keyboard.press(k); await page.waitForTimeout(150); console.log(" ", k, JSON.stringify(await sv())); }
  await page.screenshot({ path: `${OUT}/slider-keyboard-1440.png` });
  // mouse drag
  const box = await page.locator('[data-placeholder], .compare, [role="slider"]').first().boundingBox();
  await page.keyboard.press("Home"); 
  // structure
  for (const path of ["/", "/en"]) {
    await page.goto(BASE + path, { waitUntil: "networkidle" }); await page.waitForTimeout(1500);
    const st = await page.evaluate(() => ({
      lang: document.documentElement.lang, title: document.title,
      headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(h => h.tagName + (h.classList.contains("sr-only") ? "(sr)" : "") + (h.closest("[hidden]") || getComputedStyle(h).display === "none" ? "(hidden)" : "") + ": " + h.textContent.trim().slice(0, 45)),
      landmarks: [...document.querySelectorAll("header,nav,main,footer,section,aside,[role]")].map(e => e.tagName.toLowerCase() + (e.getAttribute("role") ? "[role=" + e.getAttribute("role") + "]" : "") + (e.getAttribute("aria-label") ? '"' + e.getAttribute("aria-label") + '"' : "") + (e.getAttribute("aria-labelledby") ? "<-" + e.getAttribute("aria-labelledby") : "") + (e.hidden ? "(hidden)" : "")),
      imgs: [...document.querySelectorAll("img, svg, picture source")].map(i => i.tagName + " alt=" + JSON.stringify(i.getAttribute("alt")) + " aria-hidden=" + i.getAttribute("aria-hidden") + " role=" + i.getAttribute("role") + " " + (i.getAttribute("src") || i.getAttribute("srcset") || "").slice(0, 50) + " parentHidden=" + !!i.closest("[aria-hidden=true]")),
      langs: [...document.querySelectorAll("[lang]")].map(e => e.tagName + ":" + e.lang + ":" + e.textContent.trim().slice(0, 25)),
      placeholders: [...document.querySelectorAll("[data-placeholder]")].map(e => e.textContent.trim().replace(/\s+/g, " ").slice(0, 80)),
      ids: (() => { const m = {}; document.querySelectorAll("[id]").forEach(e => m[e.id] = (m[e.id] || 0) + 1); return Object.entries(m).filter(([, v]) => v > 1); })(),
    }));
    console.log("STRUCTURE", path, JSON.stringify(st, null, 1));
  }
  // contrast
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(2000);
  for (const y of [0, 1100, 1800, 4700, 5600, 6300, 7300, 8500, 9700, 10309]) {
    await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(900);
    const res = await page.evaluate(() => {
      const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[, /]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
      const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const out = {};
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode; if (!n.textContent.trim()) continue;
        const e = n.parentElement; const b = e.getBoundingClientRect();
        if (b.width === 0 || b.bottom < 0 || b.top > innerHeight) continue;
        const s = getComputedStyle(e); if (s.visibility === "hidden") continue;
        let op = 1, bg = null, img = false;
        for (let p = e; p && p.nodeType === 1; p = p.parentElement) { const ps = getComputedStyle(p); op *= +ps.opacity; if (!bg) { const c = parse(ps.backgroundColor); if (c && c.a > 0.9) bg = c; else if (ps.backgroundImage !== "none") { img = true; } } }
        if (op < 0.9 || e.closest(".sr-only") || e.closest("[data-sizer]")) continue;
        const fg = parse(s.color); if (!fg || !bg) continue;
        const f = { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a) };
        const L1 = lum(f), L2 = lum(bg); const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const key = n.textContent.trim().slice(0, 28) + "|" + s.fontSize + "|" + s.color + "|" + `rgb(${bg.r},${bg.g},${bg.b})` + (img ? "|overimg" : "");
        out[key] = +cr.toFixed(2);
      }
      return out;
    });
    const low = Object.entries(res).filter(([, v]) => v < 4.6);
    console.log("CONTRAST y=" + y, JSON.stringify(low));
    const small = Object.keys(res).filter(k => parseFloat(k.split("|")[1]) < 15).map(k => k.split("|").slice(0, 2).join("|"));
    console.log("  small text(<15px)", JSON.stringify(small));
  }
  await ctx.close();
}
// mobile menu keyboard (390, no touch)
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(2500);
  const act = () => page.evaluate(() => { const a = document.activeElement; const s = getComputedStyle(a); return (a.getAttribute("aria-label") || a.textContent).trim().slice(0, 30) + " [" + s.outlineStyle + " " + s.outlineWidth + "]" + (a.getAttribute("aria-expanded") ? " exp=" + a.getAttribute("aria-expanded") : ""); });
  const seq = [];
  for (let i = 0; i < 5; i++) { await page.keyboard.press("Tab"); await page.waitForTimeout(150); seq.push(await act()); }
  console.log("MENU KB: tab", JSON.stringify(seq));
  await page.locator(".menu-button").focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(500);
  console.log(" after Enter:", await act(), "panel hidden:", await page.evaluate(() => document.getElementById("menu-panel").hidden), "main inert:", await page.evaluate(() => document.querySelector("main").inert), "footer inert:", await page.evaluate(() => document.querySelector("footer").inert));
  const cyc = [];
  for (let i = 0; i < 13; i++) { await page.keyboard.press("Tab"); await page.waitForTimeout(120); cyc.push(await act()); }
  console.log(" cycle:", JSON.stringify(cyc));
  await page.screenshot({ path: `${OUT}/menu-keyboard-390.png` });
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  console.log(" after Esc:", await act(), "hidden:", await page.evaluate(() => document.getElementById("menu-panel").hidden), "scroll-locked:", await page.evaluate(() => document.documentElement.className));
  // open, pick link by keyboard
  await page.keyboard.press("Enter"); await page.waitForTimeout(400);
  await page.locator('#menu-panel a[href="#contact"]').focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(2500);
  console.log(" kb nav to contact:", await page.evaluate(() => ({ y: Math.round(scrollY), hash: location.hash, active: document.activeElement.id || document.activeElement.tagName, hidden: document.getElementById("menu-panel").hidden })));
  await ctx.close();
}
await browser.close();
