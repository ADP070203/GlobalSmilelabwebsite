import { chromium } from "playwright";
import sharp from "sharp";
const BASE = "http://localhost:3300";
const OUT = "shots/review";
const browser = await chromium.launch();
// ---- network at 390
for (const path of ["/", "/en"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page); await cdp.send("Network.enable");
  const reqs = new Map(); let total = 0; const failed = []; const logs = [];
  cdp.on("Network.responseReceived", e => reqs.set(e.requestId, { url: e.response.url, status: e.response.status, type: e.type }));
  cdp.on("Network.loadingFinished", e => { const r = reqs.get(e.requestId); if (r) { r.bytes = e.encodedDataLength; total += e.encodedDataLength; } });
  cdp.on("Network.loadingFailed", e => failed.push(e.errorText + " " + (reqs.get(e.requestId)?.url || e.requestId)));
  page.on("console", m => logs.push(m.type() + ": " + m.text().slice(0, 200)));
  page.on("pageerror", e => logs.push("pageerror: " + e.message));
  page.on("requestfailed", r => failed.push("requestfailed " + r.url()));
  await page.goto(BASE + path, { waitUntil: "load" });
  const atLoad = total, nAtLoad = reqs.size;
  await page.waitForTimeout(8000);
  const all = [...reqs.values()];
  const third = all.filter(r => !r.url.startsWith(BASE) && !r.url.startsWith("data:") && !r.url.startsWith("blob:"));
  const bad = all.filter(r => r.status >= 400);
  const byType = {}; for (const r of all) { const k = r.url.includes("/sequence/") ? "sequence" : r.type; byType[k] = byType[k] || [0, 0]; byType[k][0]++; byType[k][1] += r.bytes || 0; }
  console.log("NET", path, "at load:", nAtLoad, "req", Math.round(atLoad / 1024), "KB | after 8s idle:", all.length, "req", Math.round(total / 1024), "KB");
  console.log("  byType", JSON.stringify(Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, v[0] + " / " + Math.round(v[1] / 1024) + "KB"]))));
  console.log("  biggest", JSON.stringify(all.sort((a, b) => (b.bytes || 0) - (a.bytes || 0)).slice(0, 6).map(r => [r.url.replace(BASE, "").slice(0, 60), Math.round((r.bytes || 0) / 1024) + "KB"])));
  console.log("  third-party", JSON.stringify(third.map(r => r.url)), "status>=400", JSON.stringify(bad.map(r => r.status + " " + r.url)), "failed", JSON.stringify(failed));
  console.log("  console", JSON.stringify(logs));
  // scroll all the way to trigger everything
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } });
  await page.waitForTimeout(1500);
  console.log("  after full scroll:", reqs.size, "req", Math.round(total / 1024), "KB; console", JSON.stringify(logs), "failed", JSON.stringify(failed));
  await ctx.close();
}
// ---- overflow + specifics at several widths
for (const [W, H] of [[320, 568], [360, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(1800);
  const r = await page.evaluate(() => {
    const de = document.documentElement;
    const over = [...document.querySelectorAll("main *, footer *, header *")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 1 || b.left < -1) && !e.closest("[data-stage-canvas]") && !e.closest(".sr-only") && getComputedStyle(e).position !== "fixed" && !e.closest("[aria-hidden=true]"); }).slice(0, 5).map(e => e.tagName + "." + String(e.className).slice(0, 30));
    const left = s => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().left) : null; };
    const hrs = [...document.querySelectorAll("#contact dl > div, #contact .hours-row, #contact li")].slice(0, 2).map(row => { const k = row.children; if (k.length < 2) return null; const a = k[0].getBoundingClientRect(), b = k[k.length - 1].getBoundingClientRect(); return Math.round(b.left - a.right); });
    const clipped = [...document.querySelectorAll("main h1, main h2, main h3, main p, main a.btn, header a")].filter(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== "inline" && !e.closest(".sr-only")).slice(0, 6).map(e => e.tagName + ":" + e.textContent.trim().slice(0, 25) + ` ${e.scrollWidth}>${e.clientWidth}`);
    const card = document.querySelector(".card-dark h3"); const cr = card?.getBoundingClientRect();
    return { scrollW: de.scrollWidth, innerW: innerWidth, over, gutters: { logo: left("header .logo"), h1: left("main h1"), treatH2: left("#behandelingen h2"), beat: left("[data-beat]"), contactH2: left("#contact h2") }, hoursGap: hrs, clipped, implantH3: cr ? [Math.round(cr.width), Math.round(cr.height), getComputedStyle(card).fontSize, getComputedStyle(card).hyphens] : null, navInline: getComputedStyle(document.querySelector(".nav-inline")).display, h1size: getComputedStyle(document.querySelector("h1")).fontSize, bodySize: getComputedStyle(document.querySelector("#behandelingen p")).fontSize };
  });
  console.log("LAYOUT", W, JSON.stringify(r));
  if (W === 1024 || W === 1280 || W === 1920 || W === 360) { await page.screenshot({ path: `${OUT}/hero-${W}x${H}.png` }); }
  // implant card crop
  const card = page.locator(".card-dark").first(); await card.scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
  await card.screenshot({ path: `${OUT}/card-implant-${W}.png` });
  if (W === 768) { const h = page.locator("#contact"); await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(900); await page.screenshot({ path: `${OUT}/contact-768.png` }); }
  if (W === 1024 || W === 1280) { await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForTimeout(900); await page.screenshot({ path: `${OUT}/story-${W}x${H}.png` }); }
  await ctx.close();
}
// ---- skip link in story, pixel contrast on dark, care image, privacy, 404
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForTimeout(900);
  const sk = await page.evaluate(() => { const a = document.querySelector(".story-skip"); const s = getComputedStyle(a); let n = a, chain = []; while (n && n.nodeType === 1) { const cs = getComputedStyle(n); if (cs.visibility !== "visible" || cs.display === "none" || n.inert || n.getAttribute("aria-hidden")) chain.push(n.tagName + "." + String(n.className).slice(0, 20) + ":" + cs.visibility + "/" + cs.display + "/inert=" + n.inert + "/ah=" + n.getAttribute("aria-hidden")); n = n.parentElement; } return { tabIndex: a.tabIndex, vis: s.visibility, chain, fontSize: s.fontSize, color: s.color }; });
  console.log("SKIP LINK at y=2000", JSON.stringify(sk));
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(900);
  console.log("SKIP LINK at y=0", JSON.stringify(await page.evaluate(() => { const a = document.querySelector(".story-skip"); const ov = a.closest(".story-overlay"); return { vis: getComputedStyle(a).visibility, ovVis: getComputedStyle(ov).visibility, ovOp: getComputedStyle(ov).opacity, ovDisp: getComputedStyle(ov).display }; })));
  // tab from hero phone button into story?
  await page.locator('main a[href^="tel:"]').first().focus(); await page.keyboard.press("Tab"); await page.waitForTimeout(1200);
  console.log("tab after hero phone ->", await page.evaluate(() => [document.activeElement.textContent.trim().slice(0, 30), Math.round(scrollY)]));
  await page.keyboard.press("Shift+Tab"); await page.waitForTimeout(1200);
  console.log("shift-tab back ->", await page.evaluate(() => [document.activeElement.textContent.trim().slice(0, 30), Math.round(scrollY), Math.round(document.activeElement.getBoundingClientRect().top)]));
  await page.screenshot({ path: `${OUT}/tab-back-into-hero-1440.png` });
  // colours of faint text on dark
  const cols = await page.evaluate(() => { const q = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).color + " " + getComputedStyle(e).fontSize + " op=" + getComputedStyle(e).opacity : null; }; return { support: q(".hero p, main h1 + p"), scroll: q(".hero-scroll, [data-hero-scroll]"), langInactive: q('header a[hreflang="en"]'), count: q(".story-indicator span"), partLabel: q(".part-label"), footerAddr: q("footer p, footer address, footer span:not(.wordmark)"), contactSupport: q("#contact h2 + p") }; });
  console.log("DARK TEXT COLOURS", JSON.stringify(cols));
  const care = page.locator("#woonzorgcentra"); await care.scrollIntoViewIfNeeded(); await page.waitForTimeout(1000);
  await care.screenshot({ path: `${OUT}/care-1440.png` });
  console.log("CARE media", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("#woonzorgcentra *")].filter(e => getComputedStyle(e).backgroundImage !== "none" || e.tagName === "IMG").map(e => e.tagName + "." + e.className + " bg=" + getComputedStyle(e).backgroundImage.slice(0, 120) + " ph=" + e.dataset.placeholder + " ah=" + e.getAttribute("aria-hidden")))));
  const ft = page.locator("footer"); 
  for (const p of ["/privacy", "/en/privacy", "/does-not-exist"]) {
    const resp = await page.goto(BASE + p, { waitUntil: "networkidle" }); await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/page-${p.replace(/\//g, "_")}-1440.png` });
    console.log("PAGE", p, resp.status(), JSON.stringify(await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, h1: document.querySelector("h1")?.textContent, text: document.querySelector("main")?.innerText.slice(0, 300), ph: document.querySelectorAll("[data-placeholder]").length, robots: document.querySelector('meta[name=robots]')?.content, book: !!document.querySelector('a[href*="clickdocdentist"]') }))));
  }
  await ctx.close();
}
// footer at 390 crop + text zoom
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(2000);
  await page.locator("footer").scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  await page.locator("footer").screenshot({ path: `${OUT}/footer-390.png` });
  console.log("FOOTER hours html", await page.evaluate(() => [...document.querySelectorAll("footer *")].find(e => /donderdag/.test(e.textContent) && e.children.length <= 6 && e.tagName !== "DIV")?.outerHTML.slice(0, 700)));
  await page.locator("#woonzorgcentra").scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  await page.evaluate(() => { const e = document.querySelector("#woonzorgcentra"); window.scrollTo(0, e.getBoundingClientRect().top + scrollY + 300); }); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/care-390.png` });
  await ctx.close();
}
await browser.close();
