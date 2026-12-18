// Prints console errors and warnings for a page. node tools/shots/console.mjs [url]
import { chromium } from "playwright";
const url = process.argv[2] ?? "http://localhost:3100/";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on("console", (m) => { if (["error", "warning"].includes(m.type())) console.log(`[${m.type()}]`, m.text().slice(0, 6000)); });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
await page.evaluate(() => window.scrollTo(0, 3000));
await page.waitForTimeout(1000);
await browser.close();
