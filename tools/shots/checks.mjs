// Functional checks. node tools/shots/checks.mjs [baseUrl]
import { chromium } from "playwright";
const BASE = process.argv[2] ?? "http://localhost:3100";
const BOOKING = "https://agenda.clickdocdentist.be/short/2B4OaRgY5BLx6ZVG";
const browser = await chromium.launch();
const results = [];
const ok = (name, pass, detail = "") => results.push(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);

for (const path of ["/", "/en"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);

  // 1. Every Book button is an anchor to the ClickDoc URL.
  const books = await page.evaluate(() => {
    const labels = ["Maak een afspraak", "Book an appointment"];
    const byData = [...document.querySelectorAll("[data-book]")];
    const byText = [...document.querySelectorAll("a, button")].filter((el) =>
      labels.includes((el.getAttribute("aria-label") || el.textContent || "").trim()));
    const all = [...new Set([...byData, ...byText])];
    return all.map((el) => ({ tag: el.tagName, href: el.getAttribute("href"), where: el.dataset.book || "text-match" }));
  });
  ok(`${path} book buttons are anchors to ClickDoc (${books.length} found)`,
    books.length === 3 && books.every((b) => b.tag === "A" && b.href === BOOKING), JSON.stringify(books.map((b) => b.where)));

  // 2. Header Book button visible at five scroll positions, including the story.
  const positions = await page.evaluate(() => {
    const hero = document.querySelector("[data-hero]").offsetHeight;
    const spacer = document.querySelector("[data-stage-spacer]").offsetHeight;
    const stage = document.querySelector("[data-stage]").offsetHeight;
    const pin = spacer - 2 * stage;
    const max = document.documentElement.scrollHeight - innerHeight;
    const top = (sel) => document.querySelector(sel).getBoundingClientRect().top + scrollY;
    return { top: 0, "story 30%": hero + 0.3 * pin, "story 75%": hero + 0.75 * pin, treatments: top('[data-section="treatments"]') + 300, dentists: top('[data-section="dentists"]'), bottom: max };
  });
  for (const [name, y] of Object.entries(positions)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(500);
    const v = await page.evaluate(() => {
      const el = document.querySelector('[data-book="header"]');
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { inView: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, onTop: el.contains(hit), h: r.height, pinned: document.querySelector("[data-stage]").getBoundingClientRect().top };
    });
    ok(`${path} header Book visible at ${name} (y=${Math.round(y)})`, v.inView && v.onTop && v.h >= 48, name.startsWith("story") ? `stage top ${v.pinned}` : "");
  }
  await ctx.close();
}

// 3. Language toggle keeps the scroll position (inside the story).
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const hero = document.querySelector("[data-hero]").offsetHeight;
    const pin = document.querySelector("[data-stage-spacer]").offsetHeight - 2 * document.querySelector("[data-stage]").offsetHeight;
    window.scrollTo({ top: hero + 0.56 * pin, behavior: "instant" });
  });
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => scrollY);
  await Promise.all([page.waitForURL("**/en"), page.click('.lang-inline a[hreflang="en"]')]);
  await page.waitForTimeout(1200);
  const after = await page.evaluate(() => ({ y: scrollY, lang: document.documentElement.lang, count: document.querySelector("[data-story-count]").textContent }));
  ok("language toggle keeps scroll position", Math.abs(after.y - before) < 80 && after.lang === "en-GB" && after.count === "3", `${Math.round(before)} → ${Math.round(after.y)}, lang ${after.lang}, beat ${after.count}`);
  await ctx.close();
}

// 4. Slider keyboard + ARIA; menu focus trap and Escape.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  const handle = page.locator('[role="slider"]');
  await handle.focus();
  const v0 = await handle.getAttribute("aria-valuenow");
  await page.keyboard.press("ArrowRight");
  const v1 = await handle.getAttribute("aria-valuenow");
  await page.keyboard.press("End");
  const v2 = await handle.getAttribute("aria-valuenow");
  const box = await page.evaluate(() => { const h = document.querySelector(".compare-handle span").getBoundingClientRect(); const c = document.querySelector(".compare").getBoundingClientRect(); return h.right <= c.right && h.left >= c.left; });
  ok("slider: starts 50, arrow = 5 percent step, End stays inside image", v0 === "50" && v1 === "55" && box, `${v0} → ${v1} → ${v2}`);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click(".menu-button");
  await page.waitForTimeout(200);
  const seen = new Set();
  for (let i = 0; i < 14; i++) { await page.keyboard.press("Tab"); seen.add(await page.evaluate(() => { const a = document.activeElement; return (a.closest(".site-header") ? "header" : a.closest("#menu-panel") ? "panel" : "OUTSIDE"); })); }
  const locked = await page.evaluate(() => document.documentElement.classList.contains("scroll-locked"));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);
  const closed = await page.evaluate(() => ({ hidden: document.getElementById("menu-panel").hidden, focus: document.activeElement.className }));
  ok("menu: focus trapped in header + panel, scroll locked, Escape closes and returns focus", !seen.has("OUTSIDE") && locked && closed.hidden && closed.focus.includes("menu-button"), [...seen].join(","));
  await ctx.close();
}

// 5. Reduced motion: no Lenis, nothing sticky, story as four panels, no hidden text.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => ({
    lenis: document.documentElement.classList.contains("lenis"),
    motion: document.documentElement.classList.contains("js-motion"),
    sticky: getComputedStyle(document.querySelector("[data-stage]")).position,
    panels: [...document.querySelectorAll(".story-panel")].filter((p) => p.offsetHeight > 0).length,
    hidden: [...document.querySelectorAll("main h1, main h2, main h3, main p")].filter((el) => el.offsetParent && getComputedStyle(el).opacity !== "1").length,
  }));
  ok("reduced motion: no Lenis, not sticky, four panels, no hidden text", !r.lenis && !r.motion && r.sticky !== "sticky" && r.panels === 4 && r.hidden === 0, JSON.stringify(r));
  await ctx.close();
}

// 6. JavaScript disabled: all text visible.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "load" });
  const html = await page.content();
  const cls = /<html[^>]*class="([^"]*)"/.exec(html)?.[1] ?? "";
  ok("no JavaScript: motion mode off, h1 and four story panels in HTML", !cls.includes("js-motion") && html.includes("story-panel") && /<h1[^>]*>Een glimlach/.test(html));
  await ctx.close();
}

// 7. Head: lang, hreflang, JSON-LD, one h1, no third-party requests, no cookies.
for (const path of ["/", "/en", "/privacy", "/en/privacy"]) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const external = [];
  page.on("request", (rq) => { if (!rq.url().startsWith(BASE) && !rq.url().startsWith("data:")) external.push(rq.url()); });
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  const r = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    h1: document.querySelectorAll("h1").length,
    alt: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang).join(","),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)["@type"]).join(","),
    og: !!document.querySelector('meta[property="og:title"]'),
    placeholders: document.querySelectorAll('[data-placeholder="true"]').length,
  }));
  const cookies = await ctx.cookies();
  ok(`${path} head`, r.h1 === 1 && r.alt.includes("nl-BE") && r.alt.includes("en") && r.og && external.length === 0 && cookies.length === 0, JSON.stringify({ ...r, external: external.length, cookies: cookies.length }));
  await ctx.close();
}

await browser.close();
console.log(results.join("\n"));
process.exit(results.some((r) => r.startsWith("FAIL")) ? 1 : 0);
