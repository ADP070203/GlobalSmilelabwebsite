import { getDictionary } from "@/content";
import type { PageHeroCopy } from "@/content/types";
import { pagePath, type Locale, type PageKey } from "@/lib/site";

/**
 * Top of every inner page: breadcrumb, the page's single h1 and its lead.
 * No tinted band: the title stands on the page colour, the lead beside it on
 * wide screens, and a hairline closes the block (`.page-head` in pages.css).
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
      className={`page-hero page-head on-light${compact ? " page-hero-compact" : ""}`}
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
        <div className="page-head-main">
          <h1 className={compact ? "t-h2" : "t-h1"}>{copy.title}</h1>
          <div className="page-head-aside">
            <p className={`${compact ? "t-body" : "t-lead"} c-slate`}>{copy.lead}</p>
            {note && <p className="page-hero-note t-small c-slate">{note}</p>}
          </div>
        </div>
      </div>
    </header>
  );
}
