import type { CSSProperties, ReactNode } from "react";
import { StepsScroller } from "@/components/sections/StepsScroller";
import { Rich } from "@/components/ui/Rich";
import type { Step, StepsBand as StepsBandCopy } from "@/content/types";
import type { Locale } from "@/lib/site";

/** A numbered sequence as its own band: heading, then one panel per step. */
export function StepsBand({
  locale,
  copy,
  name,
  tone = "mist",
  aside,
}: {
  locale: Locale;
  copy: StepsBandCopy;
  name: string;
  tone?: "enamel" | "mist";
  /** A picture shown beside the heading from 1024 px. */
  aside?: ReactNode;
}) {
  const id = `${name}-title`;
  return (
    <section
      className={`section bg-${tone} on-light`}
      data-section={name}
      aria-labelledby={id}
    >
      <div className="wrap">
        <div
          className={
            aside ? "steps-head steps-head-aside" : "steps-head"
          }
        >
          <div className="section-head" data-reveal>
            <h2 id={id} className="t-h1" data-reveal-title>
              {copy.title}
            </h2>
            {copy.lead && (
              <p className="t-lead c-slate" data-reveal-follow>
                <Rich text={copy.lead} locale={locale} />
              </p>
            )}
          </div>
          {aside}
        </div>
        <StepList locale={locale} items={copy.items} />
        {copy.after && (
          <p className="steps-after t-body c-slate">
            <Rich text={copy.after} locale={locale} />
          </p>
        )}
      </div>
    </section>
  );
}

/**
 * The steps themselves: a grid of white cards, each with its number in a
 * ring. The ring fills while the page scrolls (StepsScroller); without
 * motion it is shown at its final fill.
 */
export function StepList({
  locale,
  items,
}: {
  locale: Locale;
  items: Step[];
}) {
  return (
    <StepsScroller>
      <ol className={`steps steps-n${items.length}`}>
        {items.map((step, index) => (
          <li
            key={step.title}
            className="panel step"
            style={{ "--i": index, "--n": items.length } as CSSProperties}
          >
            <span className="step-ring" aria-hidden="true">
              <svg viewBox="0 0 48 48" focusable="false">
                <circle className="step-ring-track" cx="24" cy="24" r="21" />
                <circle
                  className="step-ring-arc"
                  cx="24"
                  cy="24"
                  r="21"
                  pathLength={1}
                />
              </svg>
              <span>{index + 1}</span>
            </span>
            <h3 className="t-h3">{step.title}</h3>
            <p className="t-body c-slate">
              <Rich text={step.text} locale={locale} />
            </p>
          </li>
        ))}
      </ol>
    </StepsScroller>
  );
}
