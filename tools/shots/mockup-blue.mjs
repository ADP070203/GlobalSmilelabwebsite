// Preview only: recolours the running site in the browser (nothing in src/
// changes) and saves screenshots to shots/mockup/.
import { chromium } from "playwright";
import { createRequire } from "node:module";
const sharp = createRequire(import.meta.url)("sharp");
const CSS = `
:root{
  --color-deep:#102a3b; --color-abyss:#0a1c28; --color-raised:#17384d; --color-glow:#1f4a63;
  --color-line-dark:#2b556e; --color-control-dark:#7098b0;
  --color-enamel:#f4f8fb; --color-porcelain:#ffffff; --color-mist:#e3f0f9;
  --color-line-light:#d3e1ec; --color-control-light:#6c8799; --color-haze:#a9c2d3; --color-slate:#4a5f6d;
  --color-mint:#74b6e2; --color-apricot:#74b6e2; --color-apricot-hover:#8fc5ea; --color-apricot-pressed:#5fa7d6;
}
.site-header{background:#fff !important;color:#17242d !important;border-bottom-color:#d3e1ec !important;-webkit-font-smoothing:auto !important;--small-weight:400}
.site-header a,.site-header button{color:#17242d}
.site-header .lang-toggle a:not([aria-current="true"]),.site-header .lang-sep{color:#5b6e7b !important}
.site-header .btn-book,.site-header .btn-header{background:#74b6e2 !important;color:#0d2231 !important}
.site-header .menu-button span,.site-header .menu-button::before,.site-header .menu-button::after{background:#17242d}
.page-hero{background:var(--color-mist) !important;color:var(--color-deep) !important;-webkit-font-smoothing:auto}
.page-hero .c-haze,.page-hero .breadcrumb{color:var(--color-slate) !important}
.page-hero .breadcrumb a{color:var(--color-deep) !important}
.shop-photo,.product-detail-photo{border-color:#d3e1ec}
`;
const o = "shots/mockup";
const b = await chromium.launch();
const shot = async (url, w, h, name, scrollTo) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: scrollTo === "rm" ? "reduce" : "no-preference" });
  await p.goto("http://localhost:3300" + url, { waitUntil: "networkidle" });
  await p.addStyleTag({ content: CSS });
  if (typeof scrollTo === "string" && scrollTo !== "rm") { await p.locator(scrollTo).scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, 300)); }
  await p.waitForTimeout(1500);
  const buf = await p.screenshot({ type: "png" });
  await sharp(buf).jpeg({ quality: 86 }).toFile(`${o}/${name}.jpg`);
  await p.close();
  return buf;
};
const a = await shot("/producten", 1440, 900, "1-producten");
const c = await shot("/kronen-en-bruggen", 1440, 900, "2-kronen-en-bruggen");
const d = await shot("/", 1440, 900, "3-home");
const e = await shot("/werkwijze", 1440, 900, "4-werkwijze-stappen", "ol.steps");
const m = await shot("/producten", 390, 844, "5-producten-telefoon");
const f = await shot("/contact", 1440, 900, "6-contact");
const t = await Promise.all([a, c, d, f].map((x) => sharp(x).resize(1200, 750).toBuffer()));
await sharp({ create: { width: 2440, height: 1540, channels: 3, background: "#999" } })
  .composite(t.map((x, i) => ({ input: x, left: 20 + (i % 2) * 1210, top: 20 + Math.floor(i / 2) * 760 }))).jpeg({ quality: 84 }).toFile(`${o}/overview.jpg`);
await b.close();
