// Integration screenshots of the stage (hero, scroll story, fallbacks) from a
// production build served on port 3200.
//
//   npm run build && npx next start -p 3200
//   node tools/shots/integration.mjs [baseUrl]
//
// Output: shots/integration/*.png and a state line per shot on stdout.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:3200";
const OUT = "shots/integration";
mkdirSync(OUT, { recursive: true });

const SIZES = {
  d: { width: 1440, height: 900 },
  m: { width: 390, height: 844 },
  ms: { width: 390, height: 664 },
  t: { width: 768, height: 1024 },
};

// GPU-backed so the live WebGL hero can start; a second browser has WebGL off.
const gpu = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const noGl = await chromium.launch({ args: ["--disable-3d-apis"] });

async function open(browser, size, options = {}) {
  const narrow = size.width < 800;
  const context = await browser.newContext({
    viewport: size,
    deviceScaleFactor: narrow ? 2 : 1,
    hasTouch: narrow,
    isMobile: narrow,
    ...options,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2600); // hero entrance, idle load of frames and live scene
  return { context, page, errors };
}

/** Scroll position for a story progress value (0 to 1), or an offset in px from story 0. */
async function storyY(page, story, extraPx = 0) {
  return page.evaluate(
    ([s, extra]) => {
      const spacer = document.querySelector("[data-stage-spacer]");
      const stage = document.querySelector("[data-stage]");
      const top = spacer.getBoundingClientRect().top + window.scrollY;
      const pin = spacer.offsetHeight - 2 * stage.offsetHeight;
      return Math.round(top + s * pin + extra);
    },
    [story, extraPx],
  );
}

async function jump(page, y) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(1100);
}

async function state(page) {
  return page.evaluate(() => {
    const stage = document.querySelector("[data-stage]");
    const layers = document.querySelector("[data-stage-layers]");
    const slot = document.querySelector("[data-stage-canvas]").getBoundingClientRect();
    return {
      ex: stage.style.getPropertyValue("--ex") || "0",
      focus: stage.dataset.focus,
      sequence: layers.dataset.sequence ?? "off",
      live: layers.dataset.live ?? "off",
      slot: [slot.left, slot.top, slot.width, slot.height].map(Math.round).join(","),
      frames: performance.getEntriesByType("resource").filter((r) => r.name.includes("/sequence/")).length,
      sets: [...new Set(performance.getEntriesByType("resource").filter((r) => r.name.includes("/sequence/")).map((r) => r.name.split("/sequence/")[1].split("/")[0]))].join("+"),
    };
  });
}

async function shot(page, name, clip) {
  await page.screenshot({ path: `${OUT}/${name}.png`, ...(clip ? { clip } : {}) });
  console.log(name, JSON.stringify(await state(page)));
}

const STORY_SHOTS = [
  ["beat1-whole", 0.1],
  ["beat2-screw", 0.325],
  ["beat3-abutment", 0.565],
  ["beat4-crown", 0.75],
  ["beat4-closing", 0.89],
  ["exploded", 0.4],
  ["end-reassembled", 0.985],
];

for (const key of ["d", "m"]) {
  const { context, page, errors } = await open(gpu, SIZES[key]);
  await shot(page, `${key}-hero`);
  for (const [name, s] of STORY_SHOTS) {
    await jump(page, await storyY(page, s));
    await shot(page, `${key}-${name}`);
  }
  await jump(page, (await storyY(page, 1)) + Math.round(SIZES[key].height * 0.5));
  await shot(page, `${key}-handover-sheet`);

  // Hero to story handover: two frames either side of story 0.
  for (const [name, px] of [["a-minus200", -200], ["b-minus20", -20], ["c-plus20", 20], ["d-plus200", 200]]) {
    await jump(page, await storyY(page, 0, px));
    await shot(page, `${key}-handover-${name}`);
  }
  // The live scene fading out: partway through the hero scroll.
  await jump(page, Math.round((await storyY(page, 0)) * 0.45));
  await shot(page, `${key}-hero-leaving`);

  // Treatments section with the implants card.
  const card = page.locator('[data-treatment="implants"]');
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  const box = await card.boundingBox();
  await jump(page, (await page.evaluate(() => window.scrollY)) + box.y - 200);
  await shot(page, `${key}-treatments-card`);
  if (errors.length) console.log(`${key} errors:`, errors);
  await context.close();
}

{
  const { context, page } = await open(gpu, SIZES.ms);
  await shot(page, "ms-hero");
  await jump(page, await storyY(page, 0.4));
  await shot(page, "ms-exploded");
  await context.close();
}
{
  const { context, page } = await open(gpu, SIZES.t);
  await shot(page, "t-hero");
  await jump(page, await storyY(page, 0.565));
  await shot(page, "t-beat3-abutment");
  // Rotate: the canvas must refit, not stretch.
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.waitForTimeout(1200);
  await shot(page, "t-rotated-1024x768");
  await context.close();
}

// Reduced motion: static hero and four stacked panels.
for (const key of ["d", "m"]) {
  const { context, page } = await open(gpu, SIZES[key], { reducedMotion: "reduce" });
  await shot(page, `${key}-reduced-hero`);
  const top = await page.evaluate(() => document.querySelector(".story-static").getBoundingClientRect().top + scrollY);
  const h = await page.evaluate(() => document.querySelector(".story-static").offsetHeight);
  await page.screenshot({ path: `${OUT}/${key}-reduced-story.png`, fullPage: true, clip: { x: 0, y: top, width: SIZES[key].width, height: Math.min(h, 4200) } });
  await context.close();
}

// WebGL disabled: frame 0, then the sequence, no live scene.
{
  const { context, page, errors } = await open(noGl, SIZES.d);
  await shot(page, "d-nowebgl-hero");
  await jump(page, await storyY(page, 0.4));
  await shot(page, "d-nowebgl-exploded");
  if (errors.length) console.log("nowebgl errors:", errors);
  await context.close();
}
// JavaScript disabled.
{
  const context = await gpu.newContext({ viewport: SIZES.d, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.screenshot({ path: `${OUT}/d-nojs-hero.png` });
  await context.close();
}

await gpu.close();
await noGl.close();
