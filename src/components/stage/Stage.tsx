import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";
import { StageCanvas } from "./canvas/StageCanvas";

/**
 * The dark stage shared by the hero and the scroll story "how a crown is
 * made" (DESIGN.md, "Stage structure"). In motion mode it is
 * `position: sticky` and 100lvh tall; the hero content scrolls over it, the
 * spacer gives the pin length, and the next section's sheet rises over it at
 * the end.
 *
 * Back to front: backdrop, grain, canvas slot, text beat (step name and
 * line), indicator row (count, five-step rail, skip link), handover dim.
 *
 * THE CANVAS SLOT: the element with `data-stage-canvas` is the object region R
 * at every breakpoint: from the header's bottom edge to 58svh (below 1024 px)
 * or to the stage bottom (from 1024 px), centred horizontally on 50 percent
 * (below 1024 px) or on 62 percent of the 1440 px stage box (from 1024 px).
 * The frame is scaled to the slot's height and centred on it; only its centre
 * strip holds the object (FRAME_SETS in canvas/frames.ts), so it never
 * reaches the text column. The slot ignores pointer events and fades in over
 * 900 ms on load.
 */
export function Stage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const steps = t.story.steps;

  return (
    <div className="stage on-dark" data-stage>
      <div className="stage-backdrop studio" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="stage-box">
        <div data-stage-canvas aria-hidden="true">
          <StageCanvas />
        </div>

        {/* Story layer: only shown in motion mode. All text is real HTML. */}
        <section className="story-overlay" aria-labelledby="story-heading">
          <h2 id="story-heading" className="sr-only">
            {t.story.heading}
          </h2>

          <ol className="story-beats">
            {t.story.beats.map((beat, i) => (
              <li key={i} className="story-beat">
                <div data-beat={i}>
                  <p className="story-step t-label">
                    <span className="tnum" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {steps[i]}
                  </p>
                  <p className="t-h2">{beat}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="story-indicator" data-story-indicator>
            <span className="story-progress" aria-hidden="true">
              <span className="t-label tnum">
                <span data-story-count>1</span> / {steps.length}
              </span>
              <span className="story-rail">
                {steps.map((_, i) => (
                  <i key={i} />
                ))}
              </span>
            </span>
            <a href={`#${t.ids.lab}`} className="story-skip t-label">
              {t.story.skip}
            </a>
          </div>
        </section>
      </div>

      <div className="stage-dim" aria-hidden="true" />
    </div>
  );
}
