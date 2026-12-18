// Captures every section of the lab site for visual review.
//   node tools/shots/shoot.mjs [baseUrl]
// Output: shots/engineer-lab/*.png   (run against a production build)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:3100";
const OUT = "shots/engineer-lab";
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = {
  m: { width: 390, height: 844 },
  d: { width: 1440, height: 900 },
};
const SECTIONS = [
  ["08-lab", "lab"],
  ["09-noninvasive", "noninvasive"],
  ["10-products", "products"],
  ["11-bluem", "bluem"],
  ["12-reviews", "reviews"],
  ["13-jobs", "jobs"],
  ["14-contact", "contact"],
];

const browser = await chromium.launch();
const overflow = [];

async function open(viewport, path = "/", options = {}) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: viewport.width < 800 ? 2 : 1,
    hasTouch: viewport.width < 800,
    ...options,
  });
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  if (options.javaScriptEnabled !== false) await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1600); // hero entrance
  return { context, page };
}

// Jump (no smooth scroll) and let ScrollTrigger, reveals and lazy images settle.
async function jump(page, y) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(900);
}

async function checkOverflow(page, name) {
  const r = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  if (r.sw > r.cw) overflow.push(`${name}: scrollWidth ${r.sw} > ${r.cw}`);
}

// Scroll position for story progress p (0..1). Mirrors Motion.tsx: the story
// starts LEAD of a viewport before the hero has fully left.
async function storyY(page, p) {
  return page.evaluate((progress) => {
    const LEAD = 0.55;
    const hero = document.querySelector("[data-hero]").offsetHeight;
    const spacer = document.querySelector("[data-stage-spacer]").offsetHeight;
    const stage = document.querySelector("[data-stage]").offsetHeight;
    const lead = stage * LEAD;
    return hero - lead + progress * (spacer - 2 * stage + lead);
  }, p);
}

async function sectionY(page, name, offset = 0) {
  return page.evaluate(
    ([n, off]) => {
      const el = document.querySelector(`[data-section="${n}"]`);
      const header = document.querySelector(".site-header").offsetHeight;
      return el.getBoundingClientRect().top + window.scrollY - header + off;
    },
    [name, offset],
  );
}

// Walk down the whole page once so every lazy image has loaded.
async function warm(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), y);
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(400);
}

async function shootSection(page, prefix, name, section, viewport) {
  await jump(page, (await sectionY(page, section)) - viewport.height * 0.5);
  await jump(page, await sectionY(page, section));
  await page.screenshot({ path: `${OUT}/${prefix}-${name}.png` });
  await page.locator(`[data-section="${section}"]`).screenshot({ path: `${OUT}/${prefix}-${name}-full.png` });
}

for (const [key, viewport] of Object.entries(VIEWPORTS)) {
  const { context, page } = await open(viewport);
  const shot = (name) => page.screenshot({ path: `${OUT}/${key}-${name}.png` });

  await shot("01-hero");
  await checkOverflow(page, `${key} top`);

  const beats = { "02-story-1": 0.1, "03-story-2": 0.36, "04-story-3": 0.56, "05-story-4": 0.76, "06-story-end": 0.99 };
  for (const [name, p] of Object.entries(beats)) {
    await jump(page, await storyY(page, p));
    await shot(name);
  }
  await jump(page, (await sectionY(page, "lab")) - viewport.height * 0.5);
  await shot("07-handover");

  await warm(page);
  for (const [name, section] of SECTIONS) await shootSection(page, key, name, section, viewport);

  // Second photo pair in the slider.
  await jump(page, await sectionY(page, "noninvasive", 300));
  await page.locator(".pair-option").nth(1).click();
  await page.waitForTimeout(700);
  await page.locator(".compare-wrap").screenshot({ path: `${OUT}/${key}-09-noninvasive-pair2.png` });

  await jump(page, await page.evaluate(() => document.documentElement.scrollHeight));
  await shot("15-footer");
  await checkOverflow(page, `${key} bottom`);
  await context.close();
}

// Hero in English, both sizes.
for (const [key, viewport] of Object.entries(VIEWPORTS)) {
  const { context, page } = await open(viewport, "/en");
  await page.screenshot({ path: `${OUT}/${key}-01-hero-en.png` });
  await checkOverflow(page, `${key} en`);
  if (key === "m") {
    await warm(page);
    for (const [name, section] of [["11-bluem-en", "bluem"], ["13-jobs-en", "jobs"]]) {
      await jump(page, await sectionY(page, section));
      await page.locator(`[data-section="${section}"]`).screenshot({ path: `${OUT}/m-${name}-full.png` });
    }
    await checkOverflow(page, "m en bottom");
  }
  await context.close();
}

// Mobile menu open.
{
  const { context, page } = await open(VIEWPORTS.m);
  await page.click(".menu-button");
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/m-16-menu-open.png` });
  await context.close();
}

// Short phone (390 x 664) and smallest phone (320 x 568): hero and header.
for (const [key, viewport] of [["short", { width: 390, height: 664 }], ["xs", { width: 320, height: 568 }]]) {
  for (const [suffix, path] of [["", "/"], ["-en", "/en"]]) {
    const { context, page } = await open(viewport, path);
    await page.screenshot({ path: `${OUT}/${key}-01-hero${suffix}.png` });
    await checkOverflow(page, `${key}${suffix} top`);
    if (!suffix) {
      await jump(page, await storyY(page, 0.56));
      await page.screenshot({ path: `${OUT}/${key}-04-story-3.png` });
    }
    if (key === "xs") {
      await warm(page);
      for (const s of ["lab", "products", "bluem", "jobs", "contact"]) {
        await jump(page, await sectionY(page, s));
        if (!suffix) await page.locator(`[data-section="${s}"]`).screenshot({ path: `${OUT}/xs-${s}-full.png` });
        await checkOverflow(page, `320${suffix} ${s}`);
      }
    }
    await context.close();
  }
}

// Tablet 768 x 1024: hero, Labo, Producten, Contact.
{
  const viewport = { width: 768, height: 1024 };
  const { context, page } = await open(viewport);
  await page.screenshot({ path: `${OUT}/t-01-hero.png` });
  await checkOverflow(page, "768 top");
  await warm(page);
  for (const [name, section] of [["08-lab", "lab"], ["10-products", "products"], ["11-bluem", "bluem"], ["14-contact", "contact"]]) {
    await shootSection(page, "t", name, section, viewport);
    await checkOverflow(page, `768 ${section}`);
  }
  await context.close();
}

// Reduced motion: hero and full page, both sizes.
for (const [key, viewport] of Object.entries(VIEWPORTS)) {
  const { context, page } = await open(viewport, "/", { reducedMotion: "reduce" });
  await page.screenshot({ path: `${OUT}/${key}-reduced-01-hero.png` });
  await warm(page);
  await page.screenshot({ path: `${OUT}/${key}-reduced-full.png`, fullPage: true });
  await checkOverflow(page, `${key} reduced`);
  await context.close();
}

// JavaScript disabled: full page at 390.
{
  const { context, page } = await open(VIEWPORTS.m, "/", { javaScriptEnabled: false });
  await page.screenshot({ path: `${OUT}/m-nojs-full.png`, fullPage: true });
  await context.close();
}

// Privacy and 404.
{
  const { context, page } = await open(VIEWPORTS.m, "/privacy");
  await page.screenshot({ path: `${OUT}/m-17-privacy.png` });
  await page.goto(BASE + "/bestaat-niet", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/m-18-not-found.png` });
  await context.close();
}

await browser.close();
console.log(overflow.length ? "HORIZONTAL OVERFLOW:\n" + overflow.join("\n") : "No horizontal overflow at any captured width.");
