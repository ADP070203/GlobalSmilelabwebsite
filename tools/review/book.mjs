import { chromium } from "playwright";
const BASE = "http://localhost:3300";
const OUT = "shots/review";
const BOOK = "https://agenda.clickdocdentist.be/short/2B4OaRgY5BLx6ZVG";
const browser = await chromium.launch();
async function mk(W, H, mobile) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: mobile, isMobile: mobile });
  const page = await ctx.newPage();
  return { ctx, page };
}
// ---------- 390 booking
{
  const { ctx, page } = await mk(390, 844, true);
  await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(2500);
  const links = await page.evaluate(() => [...document.querySelectorAll("a")].map(a => ({ href: a.getAttribute("href"), text: (a.getAttribute("aria-label") || a.textContent).trim().replace(/\s+/g," ").slice(0,60), target: a.target, rel: a.rel, cls: a.className.slice(0,40) })));
  console.log("ALL LINKS NL");
  for (const l of links) console.log(" ", JSON.stringify(l));
  const docH = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  console.log("BOOK VISIBILITY 390");
  const check = async (label) => {
    const r = await page.evaluate((BOOK) => {
      const out = [];
      for (const a of document.querySelectorAll(`a[href="${BOOK}"]`)) {
        const b = a.getBoundingClientRect();
        if (b.width === 0 || b.bottom <= 0 || b.top >= innerHeight) continue;
        const cx = b.left + b.width/2, cy = b.top + b.height/2;
        const hit = document.elementFromPoint(cx, cy);
        out.push({ text: a.textContent.trim().slice(0,30), w: Math.round(b.width), h: Math.round(b.height), top: Math.round(b.top), hitOK: !!hit && (hit === a || a.contains(hit)), inHeader: !!a.closest("header"), op: getComputedStyle(a).opacity, vis: getComputedStyle(a).visibility });
      }
      return out;
    }, BOOK);
    console.log(" ", label, JSON.stringify(r));
  };
  for (let i = 0; i < 10; i++) {
    const y = Math.round(docH * i / 9);
    await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(700);
    await check("y=" + y);
  }
  // menu open inside story
  await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForTimeout(700);
  await page.locator(".menu-button").tap(); await page.waitForTimeout(600);
  await check("menu open");
  await page.screenshot({ path: `${OUT}/menu-open-390.png` });
  const menuInfo = await page.evaluate(() => { const p = document.getElementById("menu-panel"); const b = p.getBoundingClientRect(); return { hidden: p.hidden, rect: [b.left,b.top,b.width,b.height], links: [...p.querySelectorAll("a")].map(a => [a.textContent.trim(), a.getAttribute("href"), Math.round(a.getBoundingClientRect().height)]) }; });
  console.log("menu", JSON.stringify(menuInfo));
  // try scrolling page behind menu
  const y0 = await page.evaluate(() => scrollY);
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Input.synthesizeScrollGesture", { x: 195, y: 400, yDistance: -300, gestureSourceType: "touch" });
  await page.waitForTimeout(500);
  console.log("scroll behind menu: before", y0, "after", await page.evaluate(() => scrollY));
  // tap Book in header with menu open -> navigation?
  const [req] = await Promise.all([
    page.waitForRequest(r => r.url().startsWith("https://agenda.clickdocdentist.be"), { timeout: 5000 }).catch(() => null),
    page.locator("header a[href='" + BOOK + "']").first().tap({ timeout: 3000 }).catch(e => console.log("tap fail", e.message.slice(0,100))),
  ]);
  console.log("tap header Book with menu open ->", req ? req.url() : "no request", "pages:", ctx.pages().length, ctx.pages().map(p => p.url()));
  await ctx.close();
}
// ---------- mobile menu nav links landing
for (const [W, H, mobile] of [[390, 844, true], [1440, 900, false]]) {
  for (const path of ["/", "/en"]) {
    const { ctx, page } = await mk(W, H, mobile);
    await page.goto(BASE + path, { waitUntil: "networkidle" }); await page.waitForTimeout(2500);
    const hrefs = await page.evaluate(() => [...document.querySelectorAll(".nav-inline a")].map(a => a.getAttribute("href")));
    for (const href of hrefs) {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(900);
      if (mobile) { await page.locator(".menu-button").tap(); await page.waitForTimeout(400); await page.locator(`#menu-panel a[href="${href}"]`).tap(); }
      else await page.locator(`.nav-inline a[href="${href}"]`).click();
      await page.waitForTimeout(2600);
      const r = await page.evaluate((href) => {
        const t = document.getElementById(decodeURIComponent(href.slice(1)));
        const h = t.querySelector("h1,h2,h3") || t;
        const hb = document.querySelector("header").getBoundingClientRect().bottom;
        const hr = h.getBoundingClientRect();
        return { hash: location.hash, y: Math.round(scrollY), headerBottom: Math.round(hb), headingTop: Math.round(hr.top), headingText: h.textContent.slice(0,30), headingOpacity: getComputedStyle(h).opacity, sectionTop: Math.round(t.getBoundingClientRect().top), focus: document.activeElement?.id || document.activeElement?.tagName, menuHidden: document.getElementById("menu-panel").hidden };
      }, href);
      console.log(`NAV ${W} ${path} ${href}`, JSON.stringify(r));
      await page.screenshot({ path: `${OUT}/nav-${W}-${path === "/" ? "nl" : "en"}-${href.slice(1)}.png` });
    }
    // story skip link
    await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForTimeout(800);
    await page.locator(".story-skip").click({ timeout: 3000 }).catch(e => console.log("skip click fail", e.message.slice(0,120)));
    await page.waitForTimeout(2500);
    console.log(`SKIP ${W} ${path}`, await page.evaluate(() => ({ y: Math.round(scrollY), hash: location.hash })));
    // lang toggle
    await page.evaluate(() => window.scrollTo(0, 7000)); await page.waitForTimeout(900);
    const beforeSec = await page.evaluate(() => { const els = [...document.querySelectorAll("[data-section]")]; let c; for (const e of els) if (e.getBoundingClientRect().top <= 1) c = e; return [c?.dataset.section, Math.round(scrollY)]; });
    const other = path === "/" ? "en" : "nl";
    if (mobile) { await page.locator(".menu-button").tap(); await page.waitForTimeout(400); await page.locator(`#menu-panel a[hreflang="${other}"]`).tap(); }
    else await page.locator(`header a[hreflang="${other}"]`).click();
    await page.waitForLoadState("networkidle"); await page.waitForTimeout(1500);
    const afterSec = await page.evaluate(() => { const els = [...document.querySelectorAll("[data-section]")]; let c; for (const e of els) if (e.getBoundingClientRect().top <= 1) c = e; return [c?.dataset.section, Math.round(scrollY), location.pathname, document.documentElement.lang]; });
    console.log(`LANG ${W} ${path} -> ${other}`, JSON.stringify(beforeSec), JSON.stringify(afterSec));
    await ctx.close();
  }
}
await browser.close();
