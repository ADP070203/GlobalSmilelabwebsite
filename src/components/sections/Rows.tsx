import type { ReactNode } from "react";
import { CheckIcon } from "@/components/ui/Icons";
import { Rich } from "@/components/ui/Rich";
import type { Row } from "@/content/types";
import { ROW_IMAGES } from "@/lib/rowImages";
import type { Locale } from "@/lib/site";

/**
 * Body text of an inner page: each row is an h2 with its paragraphs, lists
 * and steps. One calm band. A row takes one of three layouts, chosen from
 * what it holds and where it stands:
 *
 * - `row-feature`: the row has a picture in ROW_IMAGES. Picture large on one
 *   side, heading and text on the other; the side alternates.
 * - `row-lead`: the first row of the band, when it has no picture. Heading on
 *   top, text under it in one measure.
 * - `row-split`: every other row. Heading left, text right, a hairline above.
 */
export function Rows({
  locale,
  rows,
  name,
  tone = "enamel",
  children,
}: {
  locale: Locale;
  rows: Row[];
  /** `data-section` value; must be the same in both languages. */
  name: string;
  tone?: "enamel" | "mist";
  /** Extra content under the rows, inside the same band. */
  children?: ReactNode;
}) {
  if (rows.length === 0 && !children) return null;
  const images = ROW_IMAGES[name] ?? {};
  /** How many rows above this one have a picture. */
  const picturesBefore = (index: number) =>
    rows.filter((_, i) => i < index && images[i]).length;
  return (
    <section
      className={`section rows-section bg-${tone} on-light`}
      data-section={name}
    >
      <div className="wrap rows">
        {rows.map((row, index) => {
          const image = images[index];
          let layout = index === 0 ? "row-lead" : "row-split";
          if (image) {
            const side =
              image.side ?? (picturesBefore(index) % 2 === 0 ? "end" : "start");
            layout = `row-with-image row-feature row-feature-${side}`;
          }
          return (
            <div key={row.title} className={`row ${layout}`}>
              <div className="row-head">
                <h2 className="t-h2">{row.title}</h2>
              </div>
              {image && (
                <figure className="row-figure">
                  <div className="photo-frame">
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={image.alt[locale]}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  {(image.caption || image.credit) && (
                    <figcaption className="t-small c-slate">
                      {/* Same words as the alt text, so read out only once. */}
                      {image.caption && (
                        <span aria-hidden="true">{image.alt[locale]}</span>
                      )}
                      {image.credit && (
                        <a href={image.credit.href}>{image.credit.text}</a>
                      )}
                    </figcaption>
                  )}
                </figure>
              )}
              <div className="row-body">
                {row.text?.map((p) => (
                  <p key={p} className="t-body">
                    <Rich text={p} locale={locale} />
                  </p>
                ))}
                {row.list && (
                  <ul className="check-list t-body">
                    {row.list.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>
                          <Rich text={item} locale={locale} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {row.steps && (
                  <ol className="order-ways">
                    {row.steps.map((step) => (
                      <li key={step.title}>
                        <strong className="t-body">{step.title}</strong>
                        <span className="t-body c-slate">
                          <Rich text={step.text} locale={locale} />
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
                {row.after?.map((p) => (
                  <p key={p} className="t-body c-slate">
                    <Rich text={p} locale={locale} />
                  </p>
                ))}
              </div>
            </div>
          );
        })}
        {children}
      </div>
    </section>
  );
}
