/**
 * Shared scroll state for the dark stage (hero + scroll story).
 *
 * CONTRACT between the page and the canvas:
 *   - Motion.tsx WRITES this object on every scroll update.
 *   - The canvas (StagePlayer.tsx) READS it on every frame.
 *   - It is one plain mutable object. Do not copy it, do not put it in React
 *     state, do not replace it; import it and read the fields.
 *
 * With `prefers-reduced-motion: reduce`, with JavaScript disabled, or on a page
 * without the stage, nothing writes to it and every field keeps its initial
 * value (the finished crown, at rest).
 */

export interface StageProgress {
  /**
   * 0 to 1 while the hero content scrolls up and away over the pinned stage.
   * 0 = page at the very top. 1 = the hero content has fully left the screen.
   * Stays at 1 for the rest of the page. The crown does not move with this
   * value; it only fades the live hero scene out and stops its light drift.
   */
  hero: number;

  /**
   * 0 to 1 across the pin (280lvh below 1024 px, 320lvh from 1024 px), linear
   * against scroll. The pre-rendered sequence shows frame `round(story * 95)`.
   * Five beats of equal length ("how a crown is made"):
   *   0.00–0.20 scan · 0.20–0.40 design · 0.40–0.60 milling
   *   0.60–0.80 finishing · 0.80–1.00 fit
   */
  story: number;
}

export const stageProgress: StageProgress = {
  hero: 0,
  story: 0,
};

/** Beat boundaries, shared with the renderer's timeline (src/three/crown/constants.ts, BEAT_STARTS). */
export const STORY = {
  beatStarts: [0, 0.2, 0.4, 0.6, 0.8] as const,
} as const;

export const BEAT_COUNT = STORY.beatStarts.length;

/** Zero-based beat index (0 to 4) as a function of `story`. */
export function beatAt(story: number): number {
  const s = STORY.beatStarts;
  for (let i = s.length - 1; i > 0; i--) if (story >= s[i]) return i;
  return 0;
}
