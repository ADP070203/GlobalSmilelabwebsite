import type { ReactNode } from "react";
import { Rich } from "@/components/ui/Rich";
import type { StepsBand as StepsBandCopy } from "@/content/types";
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
        <div className={aside ? "steps-head steps-head-aside" : "steps-head"}>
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
        <ol className="steps section-body">
          {copy.items.map((step) => (
            <li key={step.title} className="panel step">
              <h3 className="t-h3">{step.title}</h3>
              <p className="t-body c-slate">
                <Rich text={step.text} locale={locale} />
              </p>
            </li>
          ))}
        </ol>
        {copy.after && (
          <p className="steps-after t-body c-slate">
            <Rich text={copy.after} locale={locale} />
          </p>
        )}
      </div>
    </section>
  );
}
