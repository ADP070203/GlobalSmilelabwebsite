import { ArrowIcon, IconTile, type IconName } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import type { Dictionary } from "@/content/types";
import { ASSETS, type Asset } from "@/lib/assets";
import { pagePath, type Locale } from "@/lib/site";

export type CardKey = keyof Dictionary["teasers"];

/**
 * Cards that link to other pages: the page's menu name, one sentence and an
 * arrow. With `darkFacings` every card that has a picture becomes a dark card
 * with that picture on the right: the lab's photograph of two facings, and
 * cut-out renders for the other services.
 */
const CARD_ICONS: Partial<Record<CardKey, IconName>> = {
  lab: "lab",
  crowns: "tooth",
  prostheses: "denture",
  facings: "sparkle",
  guards: "shield",
  process: "route",
  products: "box",
  contact: "chat",
};

const CARD_IMAGES: Partial<Record<CardKey, { asset: Asset; kind: string }>> = {
  crowns: { asset: ASSETS.cardCrown, kind: "object" },
  prostheses: { asset: ASSETS.cardDenturePhoto, kind: "facings" },
  facings: { asset: ASSETS.facings, kind: "facings" },
  guards: { asset: ASSETS.cardSplintPhoto, kind: "facings" },
};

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
  return (
    <ul className={`cards ${className}`}>
      {keys.map((key) => {
        const image = darkFacings ? CARD_IMAGES[key] : undefined;
        const photo = image?.asset;
        const dark = Boolean(photo?.ready);
        return (
          <li key={key}>
            <a
              href={pagePath(key, locale)}
              className={dark ? "card card-dark" : "card"}
              data-card={key}
            >
              {image && photo?.ready && (
                <img
                  className={`card-image card-image-${image.kind}`}
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              )}
              {!dark && <IconTile name={CARD_ICONS[key] ?? "tooth"} />}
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
