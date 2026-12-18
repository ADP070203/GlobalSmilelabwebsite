// Lead review screenshots. Usage: node tools/shots/lead.mjs [baseUrl]
// Captures the hero, story beats, handover and each section at 1440x900 and 390x844
// into shots/lead/, and checks the header Book button at every stop.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3300";
const out = "shots/lead";
mkdirSync(out, { recursive: true });

const sizes = [
  { tag: "d", width: 1440, height: 900, scale: 1 },
  { tag: "m", width: 390, height: 844, scale: 2 },
];

const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
const report = [];

for (const s of sizes) {
  const ctx = await browser.newContext({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: s.scale,
    isMobile: s.tag === "m",
    hasTouch: s.tag === "m",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const geo = await page.evaluate(() => {
    const hero = document.querySelector("[data-section='hero'], .hero-box, #top");
    const tr = document.querySelector("[data-section='treatments']");
    return {
      vh: window.innerHeight,
      heroH: hero ? hero.getBoundingClientRect().height : window.innerHeight,
      treatTop: tr.getBoundingClientRect().top + window.scrollY,
      docH: document.documentElement.scrollHeight,
    };
  });
  // Story progress 0 is at scroll = hero height (one viewport); the pin is 320lvh
  // on desktop and 280lvh on mobile, followed by a 100lvh handover.
  const start = geo.vh;
  const pin = geo.vh * (s.width >= 1024 ? 3.2 : 2.8);
  const end = start + pin;
  const stops = [
    ["01-hero", 0],
    ["02-beat1", start + pin * 0.1],
    ["03-beat2", start + pin * 0.32],
    ["04-beat3", start + pin * 0.56],
    ["05-beat4", start + pin * 0.75],
    ["06-end", start + pin * 0.97],
    ["07-handover", end + geo.vh * 0.5],
    ["00-hero-leaving", geo.vh * 0.5],
  ];
  const shoot = async (name, y) => {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `${out}/${s.tag}-${name}.png` });
    const book = await page.evaluate(() => {
      const a = [...document.querySelectorAll("header a")].find((x) =>
        x.href.includes("clickdocdentist"),
      );
      if (!a) return "missing";
      const r = a.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return r.top >= 0 && r.bottom <= innerHeight && a.contains(top) ? "ok" : "hidden";
    });
    report.push(`${s.tag} ${name} y=${Math.round(y)} book=${book}`);
  };
  for (const [name, y] of stops) await shoot(name, y);

  for (const sec of ["treatments", "care", "compare", "dentists", "reviews", "contact"]) {
    const y = await page.evaluate((k) => {
      const el = document.querySelector(`[data-section='${k}']`);
      return el ? el.getBoundingClientRect().top + window.scrollY : -1;
    }, sec);
    if (y < 0) {
      report.push(`${s.tag} section ${sec} NOT FOUND`);
      continue;
    }
    await shoot(`1x-${sec}`, y + (sec === "treatments" ? geo.vh * 0.9 : 0));
  }
  await shoot("20-bottom", geo.docH);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  report.push(`${s.tag} horizontal-overflow=${overflow} errors=${errors.length}`);
  errors.slice(0, 5).forEach((e) => report.push("  " + e.slice(0, 200)));
  await ctx.close();
}
await browser.close();
console.log(report.join("\n"));
