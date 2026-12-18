import { ArrowIcon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import { ASSETS } from "@/lib/assets";
import { pagePath, type Locale, type PageKey } from "@/lib/site";

/**
 * The lab, on its own page: intro beside the real photo of the lab, then
 * three cards. Non-invasief is the single dark card and links to the facings
 * page; RegularLine links to crown and bridge work, CustomFitLine to the page
 * on how the lab works.
 */
const CARD_TARGET: Record<"regular" | "customfit" | "noninvasive", PageKey> = {
  regular: "crowns",
  customfit: "process",
  noninvasive: "facings",
};

export function Lab({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const photo = ASSETS.labInterior;
  const facings = ASSETS.facings;

  return (
    <section
      className="section bg-enamel on-light"
      data-section="lab"
      aria-labelledby="lab-title"
    >
      <div className="wrap">
        <div className="lab-head">
          <div className="section-head" data-reveal>
            <h2 id="lab-title" className="t-h1" data-reveal-title>
              {t.lab.title}
            </h2>
            <p className="t-lead c-slate" data-reveal-follow>
              {t.lab.intro}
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

        <ul className="cards cards-3 section-body">
          {t.lab.cards.map((card) => {
            const dark = card.key === "noninvasive";
            return (
              <li key={card.key}>
                <a
                  href={pagePath(CARD_TARGET[card.key], locale)}
                  className={dark ? "card card-dark" : "card"}
                  data-card={card.key}
                >
                  {dark && facings.ready && (
                    <img
                      className="card-image card-image-facings"
                      src={facings.src}
                      width={facings.width}
                      height={facings.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <h3 className="card-name t-h3" lang={dark ? undefined : "en"}>
                    {card.name}
                  </h3>
                  <p className="card-text t-body">{card.text}</p>
                  <ArrowIcon className="card-arrow" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
