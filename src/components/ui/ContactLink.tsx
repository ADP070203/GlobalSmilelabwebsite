import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";

/**
 * The single apricot call to action, "Contacteer ons" / "Contact us".
 * Apricot on dark only: the header (always visible), the home hero and the
 * closing contact band. There it goes to the contact page; on the contact
 * page itself it is a `mailto:` to the lab.
 * `data-cta` lets the checks find every instance.
 */
export function ContactLink({
  locale,
  href,
  variant = "section",
  className = "",
}: {
  locale: Locale;
  href: string;
  variant?: "section" | "header";
  className?: string;
}) {
  const t = getDictionary(locale);
  // The header button is sized by the wider of the two labels so the header
  // does not shift when the language changes.
  const widest = getDictionary("nl").cta.label;

  if (variant === "header") {
    return (
      <a
        href={href}
        data-cta="header"
        aria-label={t.cta.label}
        className={`btn btn-book btn-header ${className}`}
      >
        {/* Below 360 px the visible label shortens; the name stays complete. */}
        <span className="book-short" aria-hidden="true">
          {t.cta.short}
        </span>
        <span className="book-full btn-sizer" aria-hidden="true">
          <span>{t.cta.label}</span>
          <span data-sizer>{widest}</span>
        </span>
      </a>
    );
  }

  return (
    <a href={href} data-cta="section" className={`btn btn-book ${className}`}>
      {t.cta.label}
    </a>
  );
}
