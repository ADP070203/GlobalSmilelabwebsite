// Measures the backdrop line (wall/floor edge) in each studio photo and writes a grid sheet.
import sharp from "sharp";
import { readdirSync } from "node:fs";
const src = process.argv[2];
const tiles = [];
for (const f of readdirSync(src).sort()) {
  const img = sharp(`${src}/${f}`).flatten({ background: "#fff" });
  const m = await img.metadata();
  const { data, info } = await img.clone().greyscale().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, band = Math.round(W * 0.06);
  const row = (y) => { let s = 0; for (let x = 4; x < 4 + band; x++) s += data[y * W + x] + data[y * W + (W - 1 - x)]; return s / (2 * band); };
  let best = 0, by = 0; const k = Math.round(H * 0.01);
  for (let y = Math.round(H * 0.2); y < Math.round(H * 0.8); y++) { const d = row(Math.min(H - 1, y + k)) - row(Math.max(0, y - k)); if (d > best) { best = d; by = y; } }
  console.log(f, W, H, "horizon", (by / H).toFixed(3), "jump", best.toFixed(1), "wall", row(Math.round(H * 0.1)).toFixed(0), "floor", row(Math.round(H * 0.9)).toFixed(0));
  const tw = 300, th = Math.round((300 * H) / W);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${th}">`;
  for (let i = 1; i < 10; i++) svg += `<line x1="0" x2="${tw}" y1="${(th * i) / 10}" y2="${(th * i) / 10}" stroke="red" stroke-width="0.6"/><text x="2" y="${(th * i) / 10 - 2}" font-size="9" fill="red">${i}</text><line y1="0" y2="${th}" x1="${(tw * i) / 10}" x2="${(tw * i) / 10}" stroke="blue" stroke-width="0.4"/>`;
  svg += "</svg>";
  const marked = await sharp(await img.clone().resize(tw, th, { fit: "fill" }).toBuffer()).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
  tiles.push(await sharp(marked).resize(300, 400, { fit: "contain", background: "#444" }).png().toBuffer());
}
await sharp({ create: { width: 300 * 5, height: 400 * Math.ceil(tiles.length / 5), channels: 3, background: "#444" } })
  .composite(tiles.map((t, i) => ({ input: t, left: (i % 5) * 300, top: Math.floor(i / 5) * 400 }))).jpeg({ quality: 80 }).toFile(`${src}/../grid.jpg`);
