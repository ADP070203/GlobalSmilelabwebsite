// Builds the shop photos (public/images/bluem/*.webp, 720x960) so that every
// product stands upright in the centre, on the same floor line, in front of
// the same backdrop with the wall/floor edge at the same height.
//
// Sources: design/product-photo-sources/ (studio photos from the product
// pages on bluemcare.com, all shot in one set-up) and the lab's own cut-out
// shots in public/images/lab/. Usage: node tools/shots/bluem-assets.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "design/product-photo-sources", OUT = "public/images/bluem";
const W = 720, H = 960;
const EDGE = 0.551; // wall/floor edge, as a fraction of the height
const FLOOR = 0.87; // where the products stand
mkdirSync(OUT, { recursive: true });

const save = (buf, name) => sharp(buf).webp({ quality: 84 }).toFile(`${OUT}/${name}.webp`);
const done = [];

// 1. Studio photos already framed this way: only resized.
for (const name of ["gel", "gum", "mouthwash", "sonic", "spray", "toothbrush", "toothpicks"]) {
  const buf = await sharp(`${SRC}/${name}.jpg`).resize(W, H, { fit: "fill" }).png().toBuffer();
  await save(buf, name); done.push(buf);
}

// 2. Toothpaste: same set-up, but with an award badge over the wall and the
//    corner of the cap. Each row of the badge area is filled with the wall
//    colour found just right of it, then the cap corner is restored from the
//    mirrored left corner (the tube is symmetric).
{
  const file = `${SRC}/toothpaste.png`;
  const { data, info } = await sharp(file).flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, at = (x, y) => (y * w + x) * 3;
  const badge = { x0: 400, x1: 562, y0: 140, y1: 358 };
  for (let y = badge.y0; y < badge.y1; y++) {
    const mean = [0, 0, 0];
    for (let x = 566; x < 590; x++) for (let c = 0; c < 3; c++) mean[c] += data[at(x, y) + c] / 24;
    for (let x = badge.x0; x < badge.x1; x++) for (let c = 0; c < 3; c++) data[at(x, y) + c] = mean[c];
  }
  const axis = 701; // left edge + right edge of the cap
  for (let y = 308; y < 358; y++) for (let x = 400; x < 452; x++) for (let c = 0; c < 3; c++) data[at(x, y) + c] = data[at(axis - x, y) + c];
  const buf = await sharp(data, { raw: info }).resize(W, H, { fit: "fill" }).png().toBuffer();
  await save(buf, "toothpaste"); done.push(buf);
}

// 4. The empty backdrop: the product-free left edge of a studio photo, stretched.
const strip = await sharp(`${SRC}/gel.jpg`).extract({ left: 0, top: 0, width: 150, height: 1872 }).resize(W, H, { fit: "fill" }).blur(6).png().toBuffer();

// 5. Cut-out shots on white: stood on the same floor line of that backdrop.
//    `h` is the product's height as a fraction of the frame.
for (const [name, file, h] of [
  ["putty", "public/images/lab/product-putty.webp", 0.26],
  ["lightbody", "public/images/lab/product-light-body.webp", 0.5],
  ["formula", "public/images/lab/product-teeth-bone.webp", 0.34],
]) {
  const cut = await sharp(file).flatten({ background: "#fff" }).trim({ background: "#fff", threshold: 12 }).resize({ height: Math.round(H * h) }).png().toBuffer({ resolveWithObject: true });
  const left = Math.round((W - cut.info.width) / 2), top = Math.round(H * FLOOR) - cut.info.height;
  const buf = await sharp(strip).composite([{ input: cut.data, left, top, blend: "multiply" }]).png().toBuffer();
  await save(buf, name); done.push(buf);
}

// 6. Floss: photographed in another set-up (darker wall, other framing), so
//    it is lifted out with a soft oval and stood on the shared backdrop.
{
  const box = { left: 250, top: 500, width: 430, height: 450 }; // around the container in the 928x1152 photo
  const baseY = 922 - box.top; // where it stands, inside the box
  const scale = 0.62;
  const w = Math.round(box.width * scale), h = Math.round(box.height * scale);
  const mask = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><ellipse cx="${w / 2}" cy="${h * 0.5}" rx="${w * 0.41}" ry="${h * 0.45}" fill="#fff"/></svg>`)).blur(6).extractChannel(0).raw().toBuffer();
  const rgb = await sharp(`${SRC}/floss.png`).flatten({ background: "#fff" }).removeAlpha().extract(box).resize(w, h).linear(1.05, 0).raw().toBuffer();
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { rgba[i * 4] = rgb[i * 3]; rgba[i * 4 + 1] = rgb[i * 3 + 1]; rgba[i * 4 + 2] = rgb[i * 3 + 2]; rgba[i * 4 + 3] = mask[i]; }
  const cut = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  const buf = await sharp(strip).composite([{ input: cut, left: Math.round((W - w) / 2), top: Math.round(H * FLOOR - baseY * scale) }]).png().toBuffer();
  await save(buf, "floss"); done.push(buf);
}

// Contact sheet with the two reference lines, for checking.
const line = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${180 * done.length}" height="240"><line x1="0" x2="100%" y1="${240 * EDGE}" y2="${240 * EDGE}" stroke="red" stroke-width="0.5"/><line x1="0" x2="100%" y1="${240 * FLOOR}" y2="${240 * FLOOR}" stroke="blue" stroke-width="0.5"/></svg>`);
const tiles = await Promise.all(done.map((b) => sharp(b).resize(180, 240).png().toBuffer()));
const sheet = (withLines) => sharp({ create: { width: 180 * done.length, height: 240, channels: 3, background: "#888" } })
  .composite([...tiles.map((t, i) => ({ input: t, left: i * 180, top: 0 })), ...(withLines ? [{ input: line }] : [])]).jpeg({ quality: 82 });
if (process.argv[2]) { await sheet(true).toFile(`${process.argv[2]}/sheet-lines.jpg`); await sheet(false).toFile(`${process.argv[2]}/sheet.jpg`); }
