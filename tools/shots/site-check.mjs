// Multi-page checks. node tools/shots/site-check.mjs [baseUrl] [--shots]
// Every page in both languages: status, one h1, unique title + description,
// canonical, hreflang partner, no sideways scroll at 390 and 1440, header
// contact button visible at 390, internal links, old-URL redirects, word
// counts, banned words, structured data, sitemap.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = (process.argv[2] ?? "http://localhost:3311").replace(/\/$/, "");
const SHOTS = process.argv.includes("--shots");
const OUT = "shots/engineer-multipage";

const PAGES = {
  home: ["/", "/en"],
  lab: ["/labo", "/en/lab"],
  crowns: ["/kronen-en-bruggen", "/en/crowns-and-bridges"],
  prostheses: ["/uitneembare-protheses", "/en/removable-dentures"],
  facings: ["/facings", "/en/veneers"],
  guards: ["/mondbeschermers-en-splints", "/en/mouthguards-and-splints"],
  process: ["/werkwijze", "/en/how-we-work"],
  products: ["/producten", "/en/products"],
  jobs: ["/vacatures", "/en/vacancies"],
  contact: ["/contact", "/en/contact"],
  privacy: ["/privacy", "/en/privacy"],
};
const REDIRECTS = {
  "/global-smile-labo": "/labo",
  "/global-smile-labo/": "/labo",
  "/tandprothese-laten-maken": "/uitneembare-protheses",
  "/tandprothese-laten-maken/": "/uitneembare-protheses",
  "/home/our-own-products": "/producten",
  "/home/our-own-products/": "/producten",
  "/we-care-by-global-smile": "/producten",
  "/global-smile-care": "/producten",
  "/opleidingen": "/vacatures",
  "/opleidingen/": "/vacatures",
  "/privacy-policy": "/privacy",
};
const BANNED = ["pijnloos", "pijnloze", "painless", "pain-free", "spectacul", "antwerpen-zuid", "clickdoc", "\u2014", "gegarandeerd", "guarantee"];

const fails = [];
const lines = [];
const check = (name, pass, detail = "") => {
  if (!pass) fails.push(`${name}${detail ? "  :: " + detail : ""}`);
};
const words = (text) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const browser = await chromium.launch();
const titles = new Map();
const descriptions = new Map();
const internal = new Set();
const counts = { nl: {}, en: {} };
if (SHOTS) fs.mkdirSync(OUT, { recursive: true });

for (const [key, paths] of Object.entries(PAGES)) {
  for (const [li, path] of paths.entries()) {
    const lang = li === 0 ? "nl" : "en";
    const other = paths[1 - li];
    for (const width of [1440, 390]) {
      const ctx = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 900 },
        hasTouch: width === 390,
        reducedMotion: key === "home" ? "reduce" : "no-preference",
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const id = `${path} @${width}`;
      check(`${id} status 200`, res.status() === 200, String(res.status()));
      check(`${id} no page errors`, errors.length === 0, errors.join(" | "));

      const info = await page.evaluate(() => {
        const q = (s) => document.querySelector(s);
        const cta = q('[data-cta="header"]');
        const r = cta?.getBoundingClientRect();
        const hit = r ? document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) : null;
        return {
          h1: document.querySelectorAll("h1").length,
          h1Text: q("h1")?.innerText ?? "",
          title: document.title,
          description: q('meta[name="description"]')?.content ?? "",
          canonical: q('link[rel="canonical"]')?.getAttribute("href") ?? "",
          alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.hreflang, l.getAttribute("href")]),
          robots: q('meta[name="robots"]')?.content ?? "",
          lang: document.documentElement.lang,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          cta: r ? { visible: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && r.width > 0, onTop: !!hit && cta.contains(hit), href: cta.getAttribute("href"), h: r.height } : null,
          links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
          main: q("main")?.innerText ?? "",
          current: [...document.querySelectorAll('header [aria-current="page"], #menu-panel [aria-current="page"]')].length,
          toggle: [...document.querySelectorAll(".lang-toggle a")].map((a) => a.getAttribute("href")),
          jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
          html: document.documentElement.outerHTML.toLowerCase(),
        };
      });

      check(`${id} exactly one h1`, info.h1 === 1, `${info.h1}`);
      check(`${id} no sideways scroll`, info.overflow <= 0, `${info.overflow}px`);
      if (width === 390) {
        check(`${id} header contact button visible`, !!info.cta && info.cta.visible && info.cta.onTop && info.cta.h >= 44, JSON.stringify(info.cta));
        // also at the bottom of the page
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
        await page.waitForTimeout(300);
        const low = await page.evaluate(() => {
          const el = document.querySelector('[data-cta="header"]');
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return r.top >= 0 && r.bottom <= innerHeight && el.contains(hit);
        });
        check(`${id} header contact button visible at page bottom`, low);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }
      if (width === 1440) {
        check(`${path} title unique`, !titles.has(info.title), `same as ${titles.get(info.title)}`);
        titles.set(info.title, path);
        check(`${path} description unique`, info.description && !descriptions.has(info.description), `same as ${descriptions.get(info.description)}`);
        descriptions.set(info.description, path);
        check(`${path} canonical`, new URL(info.canonical, BASE).pathname.replace(/\/$/, "") === path.replace(/\/$/, ""), info.canonical);
        const alt = Object.fromEntries(info.alternates.map(([h, href]) => [h, new URL(href, BASE).pathname.replace(/\/$/, "") || "/"]));
        const want = lang === "nl" ? alt.en : alt["nl-BE"];
        check(`${path} hreflang partner`, want === other && alt[lang === "nl" ? "nl-BE" : "en"] === path, JSON.stringify(alt));
        check(`${path} html lang`, info.lang === (lang === "nl" ? "nl" : "en-GB"), info.lang);
        check(`${path} language toggle goes to the same page`, info.toggle.includes(other) && info.toggle.includes(path), JSON.stringify(info.toggle.slice(0, 2)));
        check(`${path} robots`, key === "privacy" ? info.robots.includes("noindex") : !info.robots.includes("noindex"), info.robots);
        if (key !== "home" && key !== "privacy") check(`${path} current page marked in the menu`, info.current >= 1, `${info.current}`);
        for (const b of BANNED) check(`${path} banned "${b === "\u2014" ? "em dash" : b}"`, !info.html.includes(b));
        for (const raw of info.jsonld) {
          try { JSON.parse(raw); } catch { check(`${path} JSON-LD parses`, false); }
        }
        const types = info.jsonld.flatMap((raw) => (JSON.parse(raw)["@graph"] ?? []).map((n) => n["@type"]));
        const need = { home: ["LocalBusiness"], contact: ["LocalBusiness", "BreadcrumbList"], crowns: ["Service", "BreadcrumbList"], prostheses: ["Service"], facings: ["Service"], guards: ["Service"], process: ["FAQPage", "BreadcrumbList"], jobs: ["JobPosting", "BreadcrumbList"], lab: ["BreadcrumbList"], products: ["BreadcrumbList"], privacy: ["BreadcrumbList"] }[key];
        check(`${path} JSON-LD types`, need.every((n) => types.includes(n)), types.join(","));
        counts[lang][key] = words(info.main);
        lines.push(`${lang}  ${path.padEnd(34)} words ${String(counts[lang][key]).padStart(4)}  h1 "${info.h1Text.replace(/\s+/g, " ")}"  title(${info.title.length}) desc(${info.description.length})`);
        for (const href of info.links) if (href.startsWith("/")) internal.add(href.split("#")[0]);
      }
      if (SHOTS) {
        // Scroll through once so scroll-triggered reveals have played.
        if (key !== "home") {
          const h = await page.evaluate(() => document.documentElement.scrollHeight);
          for (let y = 0; y < h; y += 500) {
            await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
            await page.waitForTimeout(120);
          }
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
          await page.waitForTimeout(700);
        }
        await page.screenshot({ path: `${OUT}/${lang}-${key}-${width}.png`, fullPage: true });
      }
      await ctx.close();
    }
  }
}

// Mobile menu and the desktop services group.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE + "/kronen-en-bruggen", { waitUntil: "networkidle" });
  await page.click(".menu-button");
  await page.waitForTimeout(300);
  const n = await page.evaluate(() => [...document.querySelectorAll("#menu-panel nav a")].filter((a) => a.offsetParent).length);
  check("mobile menu lists the nine menu pages", n === 9, `${n}`);
  if (SHOTS) await page.screenshot({ path: `${OUT}/nl-menu-390.png` });
  await ctx.close();
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE + "/kronen-en-bruggen", { waitUntil: "networkidle" });
  const btn = p2.locator(".nav-group-button");
  check("services group closed at load", (await btn.getAttribute("aria-expanded")) === "false");
  await btn.click();
  check("services group opens", (await btn.getAttribute("aria-expanded")) === "true" && (await p2.locator(".nav-sub a").count()) === 4 && (await p2.locator(".nav-sub a").first().isVisible()));
  if (SHOTS) await p2.screenshot({ path: `${OUT}/nl-services-menu-1440.png` });
  await p2.keyboard.press("Escape");
  check("services group closes on Escape", (await btn.getAttribute("aria-expanded")) === "false");
  await ctx2.close();
}
await browser.close();

// Internal links.
let linkFails = 0;
for (const href of internal) {
  const res = await fetch(BASE + href, { redirect: "manual" });
  if (res.status !== 200) { linkFails++; check(`internal link ${href}`, false, String(res.status)); }
}

// Redirects from the old WordPress addresses (following at most two hops).
const hops = [];
for (const [from, to] of Object.entries(REDIRECTS)) {
  let url = BASE + from, n = 0, statuses = [];
  for (;;) {
    const res = await fetch(url, { redirect: "manual" });
    if (res.status < 300 || res.status >= 400) { statuses.push(res.status); break; }
    statuses.push(res.status);
    url = new URL(res.headers.get("location"), url).href;
    if (++n > 3) break;
  }
  const end = new URL(url).pathname;
  check(`redirect ${from} -> ${to}`, end === to && statuses.at(-1) === 200 && statuses.slice(0, -1).every((s) => s === 308 || s === 301), `${statuses.join(",")} -> ${end}`);
  hops.push(`${from} -> ${end} [${statuses.join(",")}]`);
}

// Sitemap and robots.
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check("sitemap has 20 pages and 24 product pages", locs.length === 44, `${locs.length}`);
check("sitemap has no privacy page", !locs.some((l) => l.includes("privacy")));
const nf = await fetch(BASE + "/bestaat-niet");
check("unknown URL is 404", nf.status === 404, String(nf.status));

const sum = (o) => Object.entries(o).filter(([k]) => k !== "privacy").reduce((a, [, v]) => a + v, 0);
console.log(lines.join("\n"));
console.log(`\nWORDS nl total (without privacy) ${sum(counts.nl)}, with privacy ${sum(counts.nl) + counts.nl.privacy}`);
console.log(`WORDS en total (without privacy) ${sum(counts.en)}, with privacy ${sum(counts.en) + counts.en.privacy}`);
console.log(`\ninternal links checked: ${internal.size}, failing: ${linkFails}`);
console.log("redirects:\n  " + hops.join("\n  "));
console.log(`sitemap urls: ${locs.length}`);
console.log(fails.length ? `\nFAILED (${fails.length}):\n  ` + fails.join("\n  ") : "\nALL CHECKS PASSED");
process.exit(fails.length ? 1 : 0);
