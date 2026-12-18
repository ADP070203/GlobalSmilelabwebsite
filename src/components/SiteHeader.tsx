import { getDictionary } from "@/content";
import { SERVICE_KEYS, pagePath, type Locale, type PageKey } from "@/lib/site";
import { Header, type NavEntry } from "./Header";
import { ContactLink } from "./ui/ContactLink";

/** Server wrapper: builds the menu from the page registry and hands it to
 *  the client header. `page` is the current page, or null on the 404 page. */
export function SiteHeader({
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
  const link = (key: PageKey) => ({
    href: pagePath(key, locale),
    label: t.pages[key].nav,
    current: key === page,
  });
  const nav: NavEntry[] = [
    { kind: "link", ...link("lab") },
    { kind: "group", label: t.nav.services, items: SERVICE_KEYS.map(link) },
    { kind: "link", ...link("process") },
    { kind: "link", ...link("products") },
    { kind: "link", ...link("jobs") },
    { kind: "link", ...link("contact") },
  ];
  const langPaths = langOverride ?? {
    nl: pagePath(page ?? "home", "nl"),
    en: pagePath(page ?? "home", "en"),
  };
  return (
    <>
      <a href="#main" className="skip-link btn btn-dark btn-header">
        {t.a11y.skipToContent}
      </a>
      <Header
        locale={locale}
        labels={t.a11y}
        nav={nav}
        homeHref={pagePath("home", locale)}
        langPaths={langPaths}
        book={
          <ContactLink
            locale={locale}
            variant="header"
            href={pagePath("contact", locale)}
          />
        }
      />
    </>
  );
}
