// Evaluates an expression in the page. node tools/shots/probe.mjs <width> <height> <path> <js>
import { chromium } from "playwright";
const [w, h, path, js] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.goto("http://localhost:3100" + path, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
console.log(JSON.stringify(await page.evaluate(js), null, 1));
await browser.close();
