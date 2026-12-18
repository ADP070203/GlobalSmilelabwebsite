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
      </div>
    </section>
  );
}

/** Home: the lab in two paragraphs beside its photograph. */
export function HomeAbout({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const photo = ASSETS.labInterior;
  return (
    <section
      className="section bg-enamel on-light home-about"
      data-section="about"
      aria-labelledby="about-title"
    >
      <div className="wrap lab-head">
        <div className="section-head">
          <h2 id="about-title" className="t-h2">
            {t.home.about.title}
          </h2>
          {t.home.about.text.map((p) => (
            <p key={p} className="t-body c-slate">
              <Rich text={p} locale={locale} />
            </p>
          ))}
          <p>
            <a href={pagePath("lab", locale)} className="btn btn-dark btn-block">
              {t.home.about.link}
            </a>
          </p>
        </div>
        {photo.ready && (
          <figure className="photo-frame lab-photo">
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

/** Home: how a case runs, in three short steps, with a link to the page. */
export function HomeProcess({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.home.process;
  return (
    <section
      id={t.ids.process}
      className="section bg-mist on-light"
      data-section="process"
      aria-labelledby="process-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="process-title" className="t-h1" data-reveal-title>
            {p.title}
          </h2>
          <p className="t-lead c-slate" data-reveal-follow>
            <Rich text={p.lead} locale={locale} />
          </p>
        </div>
        <ol className="steps section-body">
          {p.steps.map((step) => (
            <li key={step.title} className="panel step">
              <h3 className="t-h3">{step.title}</h3>
              <p className="t-body c-slate">
                <Rich text={step.text} locale={locale} />
              </p>
            </li>
          ))}
        </ol>
        <p className="steps-after">
          <a href={pagePath("process", locale)} className="btn btn-dark btn-block">
            {p.link}
          </a>
        </p>
      </div>
    </section>
  );
}
