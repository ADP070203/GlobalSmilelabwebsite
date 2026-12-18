/**
 * The five stills of the story, one per beat, for visitors with reduced
 * motion or without JavaScript. Rendered from the same scene as the frame
 * sequence (see ASSETS.md): `node tools/render/render.mjs stills`.
 * Transparent WebP, 4:5; the page puts them on the CSS studio backdrop.
 */
export interface StoryStill {
  src: string;
  width: number;
  height: number;
}

const still = (name: string): StoryStill => ({ src: `/images/${name}.webp`, width: 960, height: 1200 });

export const STORY_STILLS: readonly StoryStill[] = [
  still("crown-scan"),
  still("crown-design"),
  still("crown-milling"),
  still("crown-finishing"),
  still("crown-fit"),
];
