import { Rich } from "@/components/ui/Rich";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/site";

/** Frequently asked questions, all visible: no accordion, nothing hidden. */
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
            <li key={item.q} className="panel faq-item">
              <h3 className="t-h3">{item.q}</h3>
              <p className="t-body c-slate">
                <Rich text={item.a} locale={locale} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
