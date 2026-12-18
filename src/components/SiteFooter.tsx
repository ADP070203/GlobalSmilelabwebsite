import { Icon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import { LOGO } from "@/lib/assets";
import {
  PAGE_KEYS,
  SITE,
  pagePath,
  plain,
  type Locale,
  type PageKey,
} from "@/lib/site";
import { LangToggle } from "./ui/LangToggle";
import { TimeRange } from "./ui/TimeRange";

/** Footer: every page of the site in one row of links, then the lab's
 *  details. `page` is the current page, or null on the 404 page. */
export function SiteFooter({
  locale,
  page,
  langPaths: langOverride,
}: {
  locale: Locale;
  page: PageKey | null;
  /** The same content in each language, when it is not a registry page. */
  langPaths?: Record<Locale, string>;
}) {
  const t = getDictionary(locale);
  const langPaths = langOverride ?? {
    nl: pagePath(page ?? "home", "nl"),
    en: pagePath(page ?? "home", "en"),
  };
  return (
    <footer className="site-footer on-dark" data-section="footer" data-page-content>
      <nav className="wrap footer-nav t-small" aria-label={t.a11y.footerNav}>
        <ul>
          {PAGE_KEYS.map((key) => (
            <li key={key}>
              <a
                href={pagePath(key, locale)}
                aria-current={key === page ? "page" : undefined}
              >
                {t.pages[key].nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap footer-row t-small">
        <div className="footer-brand">
          <img src={LOGO.src} width={40} height={40} alt="" />
        </div>

        <div className="footer-details">
          <span className="nowrap icon-line">
            <Icon name="pin" size={18} />
            {SITE.street}, {SITE.postalCode}&nbsp;{SITE.city}
          </span>
          <a
            href={SITE.phoneHref}
            className="tnum nowrap icon-line"
            aria-label={`${t.a11y.call} ${plain(SITE.phoneDisplay)}`}
          >
            <Icon name="phone" size={18} />
            {SITE.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="nowrap icon-line">
            <Icon name="mail" size={18} />
            {SITE.email}
          </a>
          <span>
            {SITE.hours.map((h, i) => (
              <span key={h.opens + h.closes} className="footer-hours-item">
                {t.footer.hoursLine[i]}{" "}
                <TimeRange
                  opens={h.opens}
                  closes={h.closes}
                  spoken={t.contact.rangeSpoken[i]}
                />
              </span>
            ))}
          </span>
        </div>

        <div className="footer-end">
          <LangToggle locale={locale} paths={langPaths} label={t.a11y.language} />
          <div className="footer-legal">
            <span className="nowrap">{t.footer.rights}</span>
            <span className="nowrap">
              {t.footer.vatLabel} {SITE.vat}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
