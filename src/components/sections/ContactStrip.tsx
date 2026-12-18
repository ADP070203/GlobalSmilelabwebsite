import { Icon } from "@/components/ui/Icons";
import { ContactLink } from "@/components/ui/ContactLink";
import { getDictionary } from "@/content";
import { SITE, pagePath, plain, type Locale } from "@/lib/site";

/** Closing band of every page except the contact page: one sentence, the
 *  apricot button to the contact page and the phone number beside it. */
export function ContactStrip({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section
      className="section contact-strip on-dark"
      data-section="contact-strip"
      aria-labelledby="contact-strip-title"
    >
      <div className="wrap contact-strip-grid">
        <div>
          <h2 id="contact-strip-title" className="t-h1">
            {t.strip.title}
          </h2>
          <p className="t-lead c-haze">{t.strip.text}</p>
        </div>
        <div className="contact-actions">
          <ContactLink
            locale={locale}
            href={pagePath("contact", locale)}
            className="btn-block"
          />
          <a
            href={SITE.phoneHref}
            className="contact-phone"
            aria-label={`${t.a11y.call} ${plain(SITE.phoneDisplay)}`}
          >
            <Icon name="phone" size={22} />
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
