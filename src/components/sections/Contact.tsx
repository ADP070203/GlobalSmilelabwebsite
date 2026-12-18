import { Icon, IconTile } from "@/components/ui/Icons";
import { ContactLink } from "@/components/ui/ContactLink";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { getDictionary } from "@/content";
import { SITE, mailto, plain, type Locale } from "@/lib/site";

/** The contact page: its heading is the page's h1. One apricot button (an
 *  email to the lab) with the phone number beside it as an equal alternative,
 *  then address, links and the by-appointment hours. */
export function Contact({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const rows = SITE.hours.map((h, i) => ({
    label: t.contact.days[i],
    days: h.days,
    opens: h.opens,
    closes: h.closes,
    spoken: t.contact.rangeSpoken[i],
  }));

  return (
    <section
      className="section contact contact-page on-dark"
      data-section="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact-grid">
        <div className="contact-main">
          <div data-reveal>
            <h1 id="contact-title" className="t-h1" data-reveal-title>
              {t.contact.title}
            </h1>
          </div>
          <p className="t-lead">{t.contact.support}</p>
          <div className="contact-actions">
            <ContactLink locale={locale} href={mailto()} className="btn-block" />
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

        <div className="contact-details">
          <div>
            <div className="contact-block">
              <h2 className="t-h3 icon-heading">
                <IconTile name="pin" />
                {t.contact.address}
              </h2>
              <address className="t-body">
                <span className="nowrap">{SITE.street}</span>
                <br />
                <span className="nowrap">
                  {SITE.postalCode}&nbsp;{SITE.city}
                </span>
              </address>
              <a href={SITE.mapsUrl} className="text-link t-body">
                {t.contact.maps}
              </a>
            </div>
            <div className="contact-block contact-links">
              <a href={mailto()} className="text-link t-body icon-line">
                <Icon name="mail" size={20} />
                {SITE.email}
              </a>
              <a href={SITE.facebookUrl} className="text-link t-body" rel="noopener">
                {t.contact.facebook}
                <span className="sr-only"> ({t.a11y.externalSite})</span>
              </a>
            </div>
          </div>
          <div className="contact-hours">
            <h2 className="t-h3 icon-heading">
              <IconTile name="clock" />
              {t.contact.hours}
            </h2>
            <p className="t-body c-haze contact-appointment">{t.contact.appointment}</p>
            <OpeningHours
              rows={rows}
              caption={t.contact.hours}
              todayLabel={t.a11y.today}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
