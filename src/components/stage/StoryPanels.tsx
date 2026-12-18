import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";
import { STORY_STILLS } from "./stills";

/**
 * The story as five ordinary stacked panels. This is what a visitor gets with
 * reduced motion or without JavaScript: nothing pinned, nothing scrubbed,
 * every step and its line visible beside its image.
 */
export function StoryPanels({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section className="story-static on-dark" aria-labelledby="story-heading-static">
      <h2 id="story-heading-static" className="sr-only">
        {t.story.heading}
      </h2>
      <ol className="story-panels">
        {t.story.beats.map((beat, i) => {
          const image = STORY_STILLS[i];
          return (
            <li key={i} className="story-panel">
              <div className="wrap story-panel-inner">
                <div className="story-figure studio">
                  <img
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={t.story.imageAlt[i]}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="story-panel-text">
                  <p className="story-step t-label">
                    <span className="tnum" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t.story.steps[i]}
                  </p>
                  <p className="t-h2">{beat}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
