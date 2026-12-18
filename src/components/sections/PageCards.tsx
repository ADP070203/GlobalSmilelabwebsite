import { ArrowIcon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import type { Dictionary } from "@/content/types";
import { ASSETS } from "@/lib/assets";
import { pagePath, type Locale } from "@/lib/site";

export type CardKey = keyof Dictionary["teasers"];

/**
 * Cards that link to other pages: the page's menu name, one sentence and an
 * arrow. The facings card can be the single dark card with the photograph of
 * two facings.
 */
export function PageCards({
  locale,
  keys,
  darkFacings = false,
  className = "",
}: {
  locale: Locale;
  keys: readonly CardKey[];
  darkFacings?: boolean;
  className?: string;
}) {
  const t = getDictionary(locale);
  const photo = ASSETS.facings;
  return (
    <ul className={`cards ${className}`}>
      {keys.map((key) => {
        const dark = darkFacings && key === "facings";
        return (
          <li key={key}>
            <a
              href={pagePath(key, locale)}
              className={dark ? "card card-dark" : "card"}
              data-card={key}
            >
              {dark && photo.ready && (
                <img
                  className="card-image card-image-facings"
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3 className="card-name t-h3">{t.pages[key].nav}</h3>
              <p className="card-text t-body">{t.teasers[key]}</p>
              <ArrowIcon className="card-arrow" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** "Also in our lab": three related pages at the foot of an inner page. */
export function Related({
  locale,
  keys,
  tone = "mist",
}: {
  locale: Locale;
  keys: readonly CardKey[];
  tone?: "enamel" | "mist";
}) {
  const t = getDictionary(locale);
  return (
    <section
      className={`section bg-${tone} on-light`}
      data-section="related"
      aria-labelledby="related-title"
    >
      <div className="wrap">
        <h2 id="related-title" className="t-h2">
          {t.related.title}
        </h2>
        <PageCards locale={locale} keys={keys} className="cards-3 section-body" />
      </div>
    </section>
  );
}
