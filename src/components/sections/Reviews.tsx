import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";

/** Four testimonials exactly as the lab published them on its own site, with
 *  the first name only and the source named. No stars, no ratings. */
export function Reviews({
  locale,
  tone = "mist",
}: {
  locale: Locale;
  tone?: "enamel" | "mist";
}) {
  const t = getDictionary(locale);
  return (
    <section
      id={t.ids.reviews}
      className={`section bg-${tone} on-light`}
      data-section="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="reviews-title" className="t-h1" data-reveal-title>
            {t.reviews.title}
          </h2>
        </div>
        <ul className="quotes section-body">
          {t.reviews.items.map((item) => (
            <li key={item.name}>
              <figure className="quote">
                <blockquote className="t-body">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="t-body">{item.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="quotes-source t-small c-slate">{t.reviews.source}</p>
      </div>
    </section>
  );
}
