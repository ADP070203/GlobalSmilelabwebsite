// Converts the lab's own photos (downloaded from globalsmile.be) to WebP in public/images/lab.
// Usage: node tools/shots/lab-assets.mjs <folder with the downloaded originals>
import sharp from "sharp";
const src = process.argv[2], out = "public/images/lab";
const jobs = [
  ["Labo.jpg", "lab-interior", 1600, null],
  ["gs2.jpg", "facings", 1280, null],
  ["gs3.jpg", "ba-facings-before", 1500, [1500, 1000]],
  ["gs4.jpg", "ba-facings-after", 1500, [1500, 1000]],
  ["Micholt-voor.jpg", "ba-smile-before", 1200, [1200, 800]],
  ["Micholt-na.jpg", "ba-smile-after", 1200, [1200, 800]],
  ["1000038549.jpg", "product-putty", 1000, null],
  ["1000038545.jpg", "product-light-body", 800, null],
  ["Teeth-and-bone-formula.png", "product-teeth-bone", 458, null],
  ["gs01195a.png", "cad-bridge", 1066, null],
];
for (const [f, name, w, cover] of jobs) {
  let p = sharp(`${src}/${f}`).rotate();
  p = cover ? p.resize(cover[0], cover[1], { fit: "cover" }) : p.resize({ width: w, withoutEnlargement: true });
  const info = await p.webp({ quality: 80 }).toFile(`${out}/${name}.webp`);
  console.log(name, info.width + "x" + info.height, info.size);
}
const { data } = await sharp(`${src}/Global-smile-labo.png`).resize(50, 50).raw().toBuffer({ resolveWithObject: true });
// sample a ring pixel (top centre)
const i = (3 * 50 + 25) * 4;
console.log("logo blue rgb", data[i], data[i + 1], data[i + 2], "alpha", data[i + 3]);
