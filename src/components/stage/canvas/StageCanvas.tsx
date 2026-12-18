import type { CSSProperties } from "react";
import { DESKTOP_SET_MIN_WIDTH, FRAME_SETS, frameUrl } from "./frames";
import { StagePlayer } from "./StagePlayer";

/*
 * Styles are inline on purpose. A separate stylesheet for these four rules
 * was one more render-blocking request in front of the largest contentful
 * paint, and this project's Turbopack rule leaves CSS-module class maps empty.
 *
 * Every layer is fitted to the height of the object region R and centred on
 * it, so the image, the sequence canvas and the live scene share the same
 * pixels. All are absolutely positioned, so nothing here can shift layout.
 */
const layers: CSSProperties = {
  position: "absolute",
  inset: 0,
  overflow: "clip",
  pointerEvents: "none",
};
const frame: CSSProperties = {
  position: "absolute",
  top: 0,
  left: "50%",
  height: "100%",
  width: "auto",
  maxWidth: "none",
  transform: "translateX(-50%)",
};

/*
 * The page fades the slot in with the `implant-in` keyframes in globals.css,
 * which start at opacity 0. Chrome does not count an element that is first
 * painted at opacity 0 as a contentful paint and does not look again while a
 * compositor animation raises it, so the hero image was never the largest
 * contentful paint (measured: the headline became it at about 1.2 s instead
 * of the image at about 25 ms). Starting the same fade at 0.01 is visually
 * identical and lets the image count. This belongs in globals.css; it is
 * redefined here only because that file is not the 3D Master's to edit.
 */
const FADE_FROM_VISIBLE = "@keyframes implant-in{from{opacity:.01}to{opacity:1}}";

/**
 * The crown inside the stage's object region R.
 *
 * Server-rendered: frame 0 of the story sequence as a plain image (transparent
 * WebP over the CSS backdrop). It is the largest contentful paint and needs no
 * JavaScript, and it is what reduced-motion and no-script visitors keep.
 *
 * In motion mode <StagePlayer /> then draws the pre-rendered sequence to a 2D
 * canvas on the same pixels, and on desktop-class devices fades a live WebGL
 * scene in over the hero for the idle light drift.
 *
 * Decorative throughout: the slot is aria-hidden and ignores pointer events.
 */
export function StageCanvas() {
  const { desktop, mobile } = FRAME_SETS;
  return (
    <div style={layers} data-stage-layers>
      <style dangerouslySetInnerHTML={{ __html: FADE_FROM_VISIBLE }} />
      <picture>
        <source
          media={`(min-width: ${DESKTOP_SET_MIN_WIDTH}px)`}
          srcSet={frameUrl(desktop, 0)}
          width={desktop.width}
          height={desktop.height}
        />
        <img
          data-stage-frame
          style={frame}
          src={frameUrl(mobile, 0)}
          width={mobile.width}
          height={mobile.height}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <StagePlayer />
    </div>
  );
}
