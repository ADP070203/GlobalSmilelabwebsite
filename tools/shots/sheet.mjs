import sharp from "sharp";
import { readdirSync } from "node:fs";
const dir = process.argv[2];
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f) && !/apple-icon|favicon/.test(f)).sort();
const tw = 400, th = 300, cols = 6;
const tiles = [];
let i = 0;
for (const f of files) {
  try {
    const m = await sharp(`${dir}/${f}`).metadata();
    const label = Buffer.from(`<svg width="${tw}" height="26"><rect width="100%" height="100%" fill="#000"/><text x="6" y="18" font-size="14" fill="#fff" font-family="Arial">${i} ${f} ${m.width}x${m.height}</text></svg>`);
    const img = await sharp(`${dir}/${f}`).rotate().resize(tw, th, { fit: "contain", background: "#444" }).composite([{ input: label, top: 0, left: 0 }]).toBuffer();
    tiles.push({ input: img, left: (i % cols) * tw, top: Math.floor(i / cols) * th });
    i++;
  } catch (e) { console.log("skip", f, String(e).slice(0, 60)); }
}
await sharp({ create: { width: cols * tw, height: Math.ceil(i / cols) * th, channels: 3, background: "#222" } }).composite(tiles).jpeg({ quality: 80 }).toFile(`${dir}/_sheet.jpg`);
console.log(i, "images");
