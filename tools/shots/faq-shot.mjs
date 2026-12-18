import { chromium } from "playwright";
const out = "/private/tmp/claude-501/s/427690223872/scratchpad/";
const b = await chromium.launch();
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3300/werkwijze", { waitUntil: "networkidle" });
  const sec = p.locator('[data-section="faq"]');
  await sec.scrollIntoViewIfNeeded();
  const count = await sec.locator("details").count();
  const openBefore = await sec.locator("details[open]").count();
  await sec.locator("summary").nth(1).click(); await p.waitForTimeout(600);
  const afterClick = await sec.locator("details[open]").count();
  const answerVisible = await sec.locator("details").nth(1).locator("p").isVisible();
  await sec.locator("summary").nth(0).focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(600);
  const afterKey = await sec.locator("details[open]").count();
  await sec.screenshot({ path: out + `faq-${n}.png` });
  await sec.locator("summary").nth(1).click(); await p.waitForTimeout(600);
  console.log(n, { count, openBefore, afterClick, answerVisible, afterKey, afterClose: await sec.locator("details[open]").count(), errors: errors.length, overflow: await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), jsonld: await p.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].some((s) => s.textContent.includes("FAQPage"))) });
  await p.close();
}
await b.close();
