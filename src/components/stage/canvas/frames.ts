/** The pre-rendered story sequence (see ASSETS.md). Frame i is story progress i / 95. */
export const FRAME_COUNT = 96;

export interface FrameSet {
  name: "desktop" | "mobile";
  width: number;
  height: number;
  /** Only this centred strip of each frame holds the object; the rest is transparent. */
  cropWidth: number;
}

export const FRAME_SETS = {
  desktop: { name: "desktop", width: 1600, height: 900, cropWidth: 560 },
  mobile: { name: "mobile", width: 540, height: 720, cropWidth: 540 },
} as const satisfies Record<string, FrameSet>;

/** Viewports at least this wide use the desktop set. Must match the <picture> media query. */
export const DESKTOP_SET_MIN_WIDTH = 768;

export function frameUrl(set: FrameSet, index: number): string {
  return `/sequence/${set.name}/frame-${String(index).padStart(3, "0")}.webp`;
}
