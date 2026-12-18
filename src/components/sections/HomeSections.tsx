import { PageCards } from "@/components/sections/PageCards";
import { Rich } from "@/components/ui/Rich";
import { getDictionary } from "@/content";
import { ASSETS } from "@/lib/assets";
import { SERVICE_KEYS, pagePath, type Locale } from "@/lib/site";

/**
 * Home, first light section: what the lab makes, as four cards that link to
 * the service pages. This is the light sheet that rises over the stage, so it
 * keeps the `sheet` class and is the target of the story's "skip" link.
 */
export function HomeServices({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section
      id={t.ids.services}
      className="section sheet bg-enamel on-light"
      data-section="services"
      aria-labelledby="services-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="services-title" className="t-h1" data-reveal-title>
            {t.home.services.title}
          </h2>
          <p className="t-lead c-slate" data-reveal-follow>
            <Rich text={t.home.services.lead} locale={locale} />
          </p>
        </div>
        <PageCards
          locale={locale}
          keys={SERVICE_KEYS}
          darkFacings
          className="cards-4 section-body"
        />
        {/* Required credit for the denture photograph (CC BY-SA 4.0). */}
        <p className="cards-credit t-small c-slate">
          {locale === "nl" ? "Foto prothese" : "Denture photo"}:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:%EC%9D%98%EC%B9%98.jpg">
            DTJeon, Wikimedia Commons
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/** Home: the lab in short. A split with no card around it: the text sits in
 *  the page column and the photograph of the lab runs off the right edge of
 *  the screen (on phones it runs edge to edge above the text). */
export function HomeAbout({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const photo = ASSETS.labInterior;
  return (
    <section
      className="section bg-enamel on-light home-about"
      data-section="about"
      aria-labelledby="about-title"
    >
      <div className="home-about-grid">
        <div className="section-head home-about-text">
          <h2 id="about-title" className="t-h2">
            {t.home.about.title}
          </h2>
          {t.home.about.text.map((p) => (
            <p key={p} className="t-body c-slate">
              <Rich text={p} locale={locale} />
            </p>
          ))}
          <p>
            <a href={pagePath("lab", locale)} className="text-link">
              {t.home.about.link}
            </a>
          </p>
        </div>
        {photo.ready && (
          <figure className="photo-frame home-about-photo">
            <img
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={t.lab.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        )}
      </div>
    </section>
  );
}

/** Home: the way of working as one large statement, one sentence and a link
 *  to the page with the steps. The scroll story above already shows how a
 *  crown is made, so nothing is listed here again. */
export function HomeProcess({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.home.process;
  return (
    <section
      id={t.ids.process}
      className="section bg-mist on-light home-statement"
      data-section="process"
      aria-labelledby="process-title"
    >
      <div className="wrap" data-reveal>
        <h2
          id="process-title"
          className="t-h1 home-statement-title"
          data-reveal-title
        >
          {p.title}
        </h2>
        <div className="home-statement-foot">
          <p className="t-lead c-slate" data-reveal-follow>
            <Rich text={p.lead} locale={locale} />
          </p>
          <a href={pagePath("process", locale)} className="btn btn-dark btn-block">
            {p.link}
          </a>
        </div>
      </div>
    </section>
  );
}
