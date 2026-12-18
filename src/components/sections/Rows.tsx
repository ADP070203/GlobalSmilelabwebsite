import type { ReactNode } from "react";
import { CheckIcon } from "@/components/ui/Icons";
import { Rich } from "@/components/ui/Rich";
import type { Row } from "@/content/types";
import type { Locale } from "@/lib/site";

/**
 * Body text of an inner page: each row is an h2 beside its paragraphs, lists
 * and steps. One calm band; rows are divided by a hairline.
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
  return (
    <section className={`section bg-${tone} on-light`} data-section={name}>
      <div className="wrap rows">
        {rows.map((row) => (
          <div key={row.title} className="row">
            <h2 className="t-h2">{row.title}</h2>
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
        ))}
        {children}
      </div>
    </section>
  );
}
