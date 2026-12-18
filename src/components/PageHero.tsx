import { getDictionary } from "@/content";
import type { PageHeroCopy } from "@/content/types";
import { pagePath, type Locale, type PageKey } from "@/lib/site";

/**
 * Top of every inner page: breadcrumb, the page's single h1 and its lead, on
 * the light blue band under the white header.
 */
export function PageHero({
  locale,
  page,
  copy,
  note,
  compact = false,
}: {
  locale: Locale;
  page: PageKey;
  copy: PageHeroCopy;
  /** A small line under the lead, for example "last updated". */
  note?: string;
  /** A low hero, for pages whose content must show without scrolling. */
  compact?: boolean;
}) {
  const t = getDictionary(locale);
  return (
    <header
      className={`page-hero on-light${compact ? " page-hero-compact" : ""}`}
      data-section="page-hero"
    >
      <div className="wrap">
        <nav className="breadcrumb t-small" aria-label={t.a11y.breadcrumb}>
          <ol>
            <li>
              <a href={pagePath("home", locale)}>{t.nav.home}</a>
            </li>
            <li aria-current="page">{t.pages[page].nav}</li>
          </ol>
        </nav>
        <h1 className={compact ? "t-h2" : "t-h1"}>{copy.title}</h1>
        <p className={`${compact ? "t-body" : "t-lead"} c-slate`}>{copy.lead}</p>
        {note && <p className="page-hero-note t-small c-slate">{note}</p>}
      </div>
    </header>
  );
}
