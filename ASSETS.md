# Assets

Every image of the crown story on this site comes from one procedural Three.js scene in `src/three/crown/`. The same module builds the scene for the offline renderer and for the real-time hero, so the hero, the frame sequence and the stills cannot drift apart in style.

**Licence.** All geometry is original and procedural, written for this project: implicit surfaces for the crown, the prepared tooth, the two neighbours and the model base, meshed at load time; boxes and cylinders for the ceramic block, its holder and the bur. There is no downloaded model, no texture file and no HDRI, so there is no third-party licence to record. No `.glb` file exists. No frame contains a person, a hand, a logo, a brand name or text.

## Regenerating

One command renders everything below (a few minutes on the Apple GPU):

```
node tools/render/render.mjs all
```

Parts of it:

| Command | Output |
|---|---|
| `node tools/render/render.mjs frames` | Both frame sequences and the contact sheets |
| `node tools/render/render.mjs stills` | `public/images/crown-*.webp` and `public/og-image.jpg` |
| `node tools/render/render.mjs stills --only=crown-fit` | One still |
| `node tools/render/render.mjs encode` | Re-encode the sequences from the cached PNGs in `shots/3d/.cache/` without rendering |
| `node tools/render/render.mjs contact` | `shots/3d/contact-desktop.png` and `contact-mobile.png` (every 6th frame, labelled with frame number and progress) |
| `node tools/render/render.mjs contact --step=1` | `shots/3d/contact-desktop-all.png` and `contact-mobile-all.png` (all 96 frames) |
| `node tools/render/render.mjs shots` | Review renders in `shots/3d/` with brightest-pixel readings (not shipped) |

Flags: `--software` forces software WebGL if the GPU path fails (the script also falls back on its own), `--realtime` renders with the lighter meshes the live hero uses, `--only=<name>` limits `stills` or `shots` to one image, `--step=<n>` sets the frame step of the contact sheets.

How it is produced: headless Chromium (Playwright, ANGLE on Metal) loads `tools/render/stage.ts`, which builds the scene from `src/three/crown`. Each image is rendered at 2x (desktop, stills) or 3x (mobile) its final size with MSAA on a transparent canvas, downsampled with a Lanczos filter in sharp, and encoded. No dev server or network port is used.

## The story

The pose is a pure function of story progress (`getCrownPose` in `src/three/crown/pose.ts`, timings in `TIMELINE` in `constants.ts`). Frame `i` is progress `i / 95`. Five beats of equal length:

| Beat | Frames | What happens |
|---|---|---|
| 1 Scan | 0 to 19 | Finished crown holds (0 to 1) and fades (1 to 7); the prepared tooth and its neighbours appear as lab-blue scan points (3 to 14) that knit into a triangle mesh (6 to 18) while the camera pulls back |
| 2 Design | 19 to 38 | A blue wireframe crown is drawn over the stump (20 to 28) and fills from the margin upward into a smooth blue digital surface (28 to 35) |
| 3 Milling | 38 to 57 | The scan fades (37 to 40), a block outline closes round the crown (40 to 43) and becomes a matte ceramic block on a metal holder (42 to 46); the block is cut back from one side by a bur (47 to 56), leaving the chalky crown with mill lines on a sprue |
| 4 Finishing | 57 to 76 | The rest of the block and the sprue slide away (57 to 60); shade rises from the margin (64 to 70), then the glaze comes on (69 to 75) |
| 5 Fit | 76 to 95 | The crown lifts (75 to 80), the solid model with the stump and neighbours fades in below (77 to 82), the crown lowers and seats (83 to 91); the wider pose holds (91 to 95) |

The camera keeps one bearing throughout (20 degrees round, 15 degrees above, 16 degree vertical field of view) and only changes distance and aim; the object turns 20 degrees over the story.

## Frame sequences

96 frames, transparent background, WebP with alpha. Frame 0 is the hero pose; both come from `applyCrownPose(rig, camera, 0)`.

| Sequence | Files | Pixel size | WebP quality | Total | Frame 0 | Largest frame |
|---|---|---|---|---|---|---|
| Desktop and tablet | `public/sequence/desktop/frame-000.webp` to `frame-095.webp` | 1600 x 900 | 50 to 95 per frame | 3,147,324 bytes | 20,242 bytes | 55,238 bytes |
| Mobile | `public/sequence/mobile/frame-000.webp` to `frame-095.webp` | 540 x 720 | 50 to 90 per frame | 1,620,678 bytes | 9,196 bytes | 46,640 bytes |

Regenerate: `node tools/render/render.mjs frames`

- **Framing.** The object stays inside a centred strip: 560 px of the 1600 px desktop frame (`cropWidth` in `src/components/stage/canvas/frames.ts`), the whole 540 px mobile frame. The camera distance is derived from that strip's aspect, so both sets show the same content at the same height. The encoder fails the run if any frame touches the strip edge. The mobile frame is 3:4 (it was 3:5, 480 x 800, for the implant story); `frames.ts` carries the new size.
- **Quality.** Budgets are 3.15 MB (desktop) and 1.65 MB (mobile, frame 0 under 40 KB). The encoder picks, per frame, the highest quality from 95 down to 50 whose file fits under one common size cap, and the cap is the largest that keeps the total inside the budget. Solid frames therefore stay at 85 to 95; the busy scan and wireframe frames, which are fine blue lines, drop to 50. Alpha is encoded at quality 60. The choice per frame is in `shots/3d/sequence-report.json`.
- **Alpha.** Frames carry partial transparency only on anti-aliased edges and during the fades. The scan body is opaque; scan lines and points are painted onto what is already there and add no coverage of their own, which keeps the alpha plane smooth and the files small.
- **Mobile detail.** The mobile set uses a coarser scan mesh and wireframe (`detail: 0.6`), so the lines stay readable at 540 px.

## Stills

Transparent WebP, 960 x 1200 (4:5), one per beat, for the reduced-motion and no-JavaScript panels (`src/components/stage/StoryPanels.tsx`, paths and sizes in `src/components/stage/stills.ts`). The panel supplies the backdrop.

| File | Bytes | Progress | What it shows |
|---|---|---|---|
| `public/images/crown-scan.webp` | 83,952 | 0.19 | Scan mesh of the prepared tooth and neighbours |
| `public/images/crown-design.webp` | 87,002 | 0.335 | Crown wireframe half filled over the scanned stump |
| `public/images/crown-milling.webp` | 18,640 | 0.565 | Chalky crown emerging from the block, holder and bur |
| `public/images/crown-finishing.webp` | 22,592 | 0.79 | Glazed, shaded crown on its own |
| `public/images/crown-fit.webp` | 27,154 | 1 | Crown seated on the model between its neighbours |

Each is encoded at the highest quality that stays under 90 KB. Regenerate: `node tools/render/render.mjs stills`

| File | Bytes | What it is |
|---|---|---|
| `public/og-image.jpg` | 32,137 | Social share image, 1200 x 630: the finished crown (progress 0) over the studio backdrop gradient from `tools/render/backdrop.mjs` with fine grain, JPEG quality 88. Same command as the stills |

## How the page uses them

- `src/components/stage/canvas/StageCanvas.tsx` renders frame 0 as a plain `<picture>` (desktop set from 768 px, mobile set below), then `StagePlayer.tsx` draws the sequence to a 2D canvas for `stageProgress.story` and, on desktop-class devices with WebGL, runs the live scene (`heroScene.ts`, loaded with a dynamic import) for the hero's idle light drift.
- `src/components/motion/Motion.tsx` scrubs `stageProgress.story` with the scroll and writes it to the `--story` custom property on the stage, which fills the five-segment step rail. Beat boundaries are `STORY.beatStarts` in `src/lib/stageProgress.ts` and equal `BEAT_STARTS` in `src/three/crown/constants.ts`.
- Live hero against frame 0: `node tools/render/render.mjs shots --only=hero-frame` with and without `--realtime` gives the two images to compare (last measured: mean channel difference 0.018, differences only on silhouette and fissure edges).

## The lab's photographs

`public/images/lab/*.webp` (ten files: lab interior, facings, two before/after pairs, three product shots, a CAD bridge screenshot) are the lab's own pictures from globalsmile.be, converted with `node tools/shots/lab-assets.mjs <folder with the originals>`. They are listed with their sizes in `src/lib/assets.ts`, which also records the consent check that is due before launch. They are not produced by the renderer.

## Removed with the implant story

`src/three/implant/`, `public/images/implant-assembled.webp`, `implant-exploded.webp`, `implant-screw.webp`, `implant-abutment.webp`, `implant-crown.webp` and `bg-03-titanium.webp`, their entries in `src/lib/assets.ts`, and the old review renders in `shots/3d/`. Nothing references them.

## Review material (not shipped)

- `shots/3d/contact-desktop.png`, `contact-mobile.png`: every 6th encoded frame over the backdrop, labelled.
- `shots/3d/contact-desktop-all.png`, `contact-mobile-all.png`: all 96 frames.
- `shots/3d/crown-hero.png`, `crown-high.png`: the finished crown at the hero angle and from 38 degrees above.
- `shots/3d/hero-frame.png`: frame 0 at full desktop size, for the hero handover comparison.
- `shots/3d/beat-*.png`: twelve key moments (scan-points, scan, design-wire, design, block, milling, milled, chalk, shade, glaze, lift, fit).
- `shots/3d/sequence-report.json`: sizes and per-frame quality from the last encode.
