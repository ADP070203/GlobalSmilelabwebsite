import { CheckIcon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import { mailto, type Locale } from "@/lib/site";

/**
 * blue®m oral care: what the products are for and how to order. The products
 * themselves are in the shop grid above (src/lib/catalog.ts).
 */
export function Bluem({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.bluem;

  return (
    <section
      id={t.ids.bluem}
      className="section bg-mist on-light"
      data-section="bluem"
      aria-labelledby="bluem-title"
    >
      <div className="wrap">
        <div className="bluem-top">
          <div>
            <div className="section-head" data-reveal>
              <h2 id="bluem-title" className="t-h1" data-reveal-title>
                {b.title}
              </h2>
              <p className="t-lead c-slate" data-reveal-follow>
                {b.intro}
              </p>
            </div>
            <ul className="check-list check-list-2 t-body">
              {b.problems.map((p) => (
                <li key={p}>
                  <CheckIcon />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel bluem-order">
            <h3 className="t-h3">{b.orderTitle}</h3>
            <p className="t-body c-slate">{b.orderIntro}</p>
            <ol className="order-ways">
              {b.orderWays.map((way) => (
                <li key={way.title}>
                  <strong className="t-body">{way.title}</strong>
                  <span className="t-body c-slate">{way.text}</span>
                </li>
              ))}
            </ol>
            <p className="t-body c-slate">{b.orderClosing}</p>
            <a href={mailto(b.orderSubject)} className="btn btn-dark btn-block" data-order="bluem">
              {b.orderCta}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
