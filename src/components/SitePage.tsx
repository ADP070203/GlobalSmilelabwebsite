import type { ReactNode } from "react";
import { HomePage } from "@/components/HomePage";
import { Motion } from "@/components/motion/Motion";
import { PageHero } from "@/components/PageHero";
import { Bluem } from "@/components/sections/Bluem";
import { Contact } from "@/components/sections/Contact";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { Faq } from "@/components/sections/Faq";
import { Jobs } from "@/components/sections/Jobs";
import { Lab } from "@/components/sections/Lab";
import { NonInvasive } from "@/components/sections/NonInvasive";
import { Related, type CardKey } from "@/components/sections/PageCards";
import { Rows } from "@/components/sections/Rows";
import { StepsBand } from "@/components/sections/StepsBand";
import { ShopSection } from "@/components/shop/ShopSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDictionary } from "@/content";
import type { PageHeroCopy } from "@/content/types";
import { ASSETS } from "@/lib/assets";
import { pageJsonLd } from "@/lib/jsonld";
import { SITE, plain, type Locale, type PageKey } from "@/lib/site";

/**
 * The one template for every inner page: header, the dark page hero with the
 * h1, the page's own sections, the closing contact band, footer, motion and
 * structured data. Each page below only says which sections it has.
 */
function InnerPage({
  locale,
  page,
  hero,
  heroNote,
  heroCompact,
  strip = true,
  children,
}: {
  locale: Locale;
  page: PageKey;
  /** Omit when a section of the page carries the h1 itself (contact). */
  hero?: PageHeroCopy;
  heroNote?: string;
  heroCompact?: boolean;
  strip?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader locale={locale} page={page} />
      <main id="main" data-page-content data-page={page}>
        {hero && <PageHero locale={locale} page={page} copy={hero} note={heroNote} compact={heroCompact} />}
        {children}
        {strip && <ContactStrip locale={locale} />}
      </main>
      <SiteFooter locale={locale} page={page} />
      {/* After all content, so it starts once the whole page has hydrated. */}
      <Motion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd(locale, page) }}
      />
    </>
  );
}

/** Pages offered at the foot of each page that has a "related" band. */
const RELATED: Partial<Record<PageKey, readonly CardKey[]>> = {
  lab: ["crowns", "facings", "process"],
  crowns: ["prostheses", "facings", "process"],
  prostheses: ["crowns", "guards", "products"],
  facings: ["crowns", "prostheses", "process"],
  guards: ["prostheses", "products", "process"],
  process: ["crowns", "prostheses", "guards"],
  products: ["crowns", "guards", "process"],
  jobs: ["lab", "process", "contact"],
};

/** Every page of the site, by its key in the registry (src/lib/site.ts). */
export function SitePage({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = getDictionary(locale);
  const related = RELATED[page];
  const relatedBand = (tone: "enamel" | "mist") =>
    related && <Related locale={locale} keys={related} tone={tone} />;

  switch (page) {
    case "home":
      return <HomePage locale={locale} />;

    case "lab":
      return (
        <InnerPage locale={locale} page={page} hero={t.labPage.hero}>
          <Lab locale={locale} />
          <Rows locale={locale} rows={t.labPage.rows} name="lab-text" tone="mist" />
          {relatedBand("enamel")}
        </InnerPage>
      );

    case "crowns": {
      const image = ASSETS.cadBridge;
      return (
        <InnerPage locale={locale} page={page} hero={t.crowns.hero}>
          <Rows locale={locale} rows={t.crowns.rows} name="crowns-intro" />
          {t.crowns.steps && (
            <StepsBand
              locale={locale}
              copy={t.crowns.steps}
              name="crowns-steps"
              aside={
                <figure className="steps-figure">
                  <div className="photo-frame">
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={t.crowns.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="t-small c-slate">
                    {t.crowns.imageCaption}
                  </figcaption>
                </figure>
              }
            />
          )}
          <Rows locale={locale} rows={t.crowns.more ?? []} name="crowns-text" />
          {relatedBand("mist")}
        </InnerPage>
      );
    }

    case "prostheses":
      return (
        <InnerPage locale={locale} page={page} hero={t.prostheses.hero}>
          <Rows locale={locale} rows={t.prostheses.rows} name="prostheses-text" />
          {relatedBand("mist")}
        </InnerPage>
      );

    case "facings":
      return (
        <InnerPage locale={locale} page={page} hero={t.facings.hero}>
          <NonInvasive locale={locale} />
          <Rows locale={locale} rows={t.facings.rows} name="facings-text" tone="mist" />
          {relatedBand("enamel")}
        </InnerPage>
      );

    case "guards":
      return (
        <InnerPage locale={locale} page={page} hero={t.guards.hero}>
          <Rows locale={locale} rows={t.guards.rows} name="guards-intro" />
          {t.guards.steps && (
            <StepsBand locale={locale} copy={t.guards.steps} name="guards-steps" />
          )}
          <Rows locale={locale} rows={t.guards.more ?? []} name="guards-text" />
          {relatedBand("mist")}
        </InnerPage>
      );

    case "process":
      return (
        <InnerPage locale={locale} page={page} hero={t.process.hero}>
          {t.process.steps && (
            <StepsBand
              locale={locale}
              copy={t.process.steps}
              name="process-steps"
            />
          )}
          <Rows
            locale={locale}
            rows={t.process.more ?? []}
            name="process-text"
            tone="enamel"
          />
          <Faq locale={locale} />
          {relatedBand("enamel")}
        </InnerPage>
      );

    case "products":
      return (
        <InnerPage locale={locale} page={page} hero={t.productsPage.hero} heroCompact>
          <ShopSection locale={locale} />
          <Bluem locale={locale} />
          <Rows
            locale={locale}
            rows={t.productsPage.rows}
            name="products-text"
          />
          {relatedBand("mist")}
        </InnerPage>
      );

    case "jobs":
      return (
        <InnerPage locale={locale} page={page} hero={t.jobsPage.hero}>
          <Jobs locale={locale} />
          <Rows locale={locale} rows={t.jobsPage.rows} name="jobs-text" tone="mist" />
          {relatedBand("enamel")}
        </InnerPage>
      );

    case "contact":
      return (
        <InnerPage locale={locale} page={page} strip={false}>
          <Contact locale={locale} />
          <Rows locale={locale} rows={t.contactPage.rows} name="contact-text" />
        </InnerPage>
      );

    case "privacy":
      return (
        <InnerPage
          locale={locale}
          page={page}
          hero={t.privacy.hero}
          heroNote={t.privacy.updated}
        >
          <Rows locale={locale} rows={t.privacy.rows} name="privacy-text">
            {/* Company details as listed on the lab's current privacy page. */}
            <div className="row">
              <h2 className="t-h2">{t.privacy.companyTitle}</h2>
              <address className="row-body t-body company-details">
                <span>{SITE.name}</span>
                <span>{t.privacy.companyContact}</span>
                <span>{SITE.street}</span>
                <span>
                  {SITE.postalCode} {SITE.city}
                </span>
                <span>{SITE.vat}</span>
                <a
                  href={SITE.phoneHref}
                  className="inline-link"
                  aria-label={`${t.a11y.call} ${plain(SITE.phoneDisplay)}`}
                >
                  {SITE.phoneDisplay}
                </a>
                <a href={`mailto:${SITE.email}`} className="inline-link">
                  {SITE.email}
                </a>
              </address>
            </div>
          </Rows>
        </InnerPage>
      );
  }
}
