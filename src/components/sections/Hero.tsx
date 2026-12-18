import { ContactLink } from "@/components/ui/ContactLink";
import { getDictionary } from "@/content";
import { SITE, pagePath, plain, type Locale } from "@/lib/site";

/** Hero content. It scrolls up and away over the stage; the implant stays. */
export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [line, place] = t.hero.support;
  return (
    <section className="hero on-dark" data-hero aria-labelledby="hero-title">
      <div className="hero-box">
        <div className="hero-text">
          <h1 id="hero-title" className="t-display" data-hero-reveal="title">
            {t.hero.title}
          </h1>
          <p className="t-lead" data-hero-reveal="support">
            {line}{" "}
            <span className="hero-place">
              <span lang="en" translate="no">
                {SITE.name}
              </span>
              {place.replace(SITE.name, "")}
            </span>
          </p>
          {/* Never part of any hidden state: contact and phone are always there. */}
          <div className="hero-actions">
            <ContactLink locale={locale} href={pagePath("contact", locale)} />
            <a
              href={SITE.phoneHref}
              className="btn btn-quiet"
              aria-label={`${t.a11y.call} ${plain(SITE.phoneDisplay)}`}
            >
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
        <p className="hero-scroll t-label" aria-hidden="true">
          {t.hero.scroll}
        </p>
      </div>
    </section>
  );
}
