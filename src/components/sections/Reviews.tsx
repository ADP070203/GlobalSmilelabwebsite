import { QuoteSwitcher } from "@/components/sections/QuoteSwitcher";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";

/** Without JavaScript the tabs cannot work, so all four quotes are listed. */
const NO_SCRIPT_CSS =
  ".quotes-stage .quote{display:block;animation:none;margin-bottom:3rem}.quote-name{display:block}.quote-tabs{display:none}";

/** Four testimonials exactly as the lab published them on its own site, with
 *  the first name only and the source named. No stars, no ratings. Shown one
 *  at a time, centred and large; the names underneath switch between them. */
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
      <noscript>
        <style>{NO_SCRIPT_CSS}</style>
      </noscript>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="reviews-title" className="t-h1" data-reveal-title>
            {t.reviews.title}
          </h2>
        </div>
        <QuoteSwitcher items={t.reviews.items} label={t.reviews.title} />
        <p className="quotes-source t-small c-slate">{t.reviews.source}</p>
      </div>
    </section>
  );
}
