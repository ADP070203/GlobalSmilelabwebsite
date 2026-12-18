import { BeforeAfter, type ComparePair } from "@/components/ui/BeforeAfter";
import { getDictionary } from "@/content";
import { ASSETS } from "@/lib/assets";
import type { Locale } from "@/lib/site";

/**
 * Non-invasive facings: what it is, in the lab's own facts, then the
 * before and after photographs from the lab, side by side (two pairs).
 * No pain or result claims: see the note at the top of content/nl/facings.ts.
 */
export function NonInvasive({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const images = {
    facings: { before: ASSETS.baFacingsBefore, after: ASSETS.baFacingsAfter },
    smile: { before: ASSETS.baSmileBefore, after: ASSETS.baSmileAfter },
  };
  const pairs: ComparePair[] = t.noninvasive.pairs.map((p) => ({
    key: p.key,
    label: p.label,
    beforeAlt: p.beforeAlt,
    afterAlt: p.afterAlt,
    ...images[p.key],
  }));

  return (
    <section
      className="section bg-enamel on-light"
      data-section="noninvasive"
      aria-labelledby="noninvasive-title"
    >
      <div className="wrap ba-layout">
        <div className="section-head" data-reveal>
          <h2 id="noninvasive-title" className="t-h1" data-reveal-title>
            {t.noninvasive.title}
          </h2>
          <p className="t-lead" data-reveal-follow>
            {t.noninvasive.text[0]}
          </p>
          {t.noninvasive.text.slice(1).map((p) => (
            <p key={p} className="t-body c-slate">
              {p}
            </p>
          ))}
        </div>
        <div className="ba-side">
          <BeforeAfter
            pairs={pairs}
            legend={t.noninvasive.pairLegend}
            before={t.noninvasive.before}
            after={t.noninvasive.after}
          />
          <p className="ba-source t-small c-slate">{t.noninvasive.source}</p>
        </div>
      </div>
    </section>
  );
}
