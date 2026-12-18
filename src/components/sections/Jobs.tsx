import { CheckIcon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import { mailto, type Locale } from "@/lib/site";

/** The two open roles. Long text, so each role is one open column that
 *  scans from role to benefits to the reply button, with a hairline between
 *  the two; paragraphs shared by both roles are shown once underneath.
 *  Nothing from the source is cut. */
export function Jobs({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section
      className="section bg-enamel on-light"
      data-section="jobs"
      aria-labelledby="jobs-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="jobs-title" className="t-h1" data-reveal-title>
            {t.jobs.title}
          </h2>
        </div>

        <ul className="jobs section-body">
          {t.jobs.items.map((job) => (
            <li key={job.key} className="job">
              <p className="job-role t-small">{job.role}</p>
              <h3 className="t-h3">{job.title}</h3>
              <p className="t-body">{job.intro}</p>
              <h4 className="list-title t-small">{t.jobs.benefitsTitle}</h4>
              <ul className="check-list t-body">
                {job.benefits.map((b) => (
                  <li key={b}>
                    <CheckIcon />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {job.closing.map((p) => (
                <p key={p} className="t-body c-slate">
                  {p}
                </p>
              ))}
              <a href={mailto(job.subject)} className="btn btn-dark btn-block job-cta" data-job={job.key}>
                {job.cta}
              </a>
            </li>
          ))}
        </ul>

        <div className="jobs-shared">
          {t.jobs.shared.map((p) => (
            <p key={p} className="t-body c-slate">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
