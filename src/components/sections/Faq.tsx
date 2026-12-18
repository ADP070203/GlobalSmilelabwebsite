import { ChevronIcon } from "@/components/ui/Icons";
import { Rich } from "@/components/ui/Rich";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";

/**
 * Frequently asked questions as dropdowns: each question is a native
 * <details>, so it opens with a click, Enter or Space, needs no script, and
 * the answers stay in the page for search engines and "find in page".
 */
export function Faq({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section
      className="section bg-mist on-light"
      data-section="faq"
      aria-labelledby="faq-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="faq-title" className="t-h1" data-reveal-title>
            {t.process.faq.title}
          </h2>
        </div>
        <ul className="faq section-body">
          {t.process.faq.items.map((item) => (
            <li key={item.q} className="faq-item">
              <details>
                <summary>
                  <h3 className="t-h3">{item.q}</h3>
                  <ChevronIcon />
                </summary>
                <p className="t-body c-slate">
                  <Rich text={item.a} locale={locale} />
                </p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
