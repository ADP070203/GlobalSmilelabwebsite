import type { Metadata } from "next";
import { RootDocument } from "@/components/RootDocument";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactLink } from "@/components/ui/ContactLink";
import { getDictionary } from "@/content";
import { pagePath } from "@/lib/site";
import "./globals.css";

const nl = getDictionary("nl");
const en = getDictionary("en");

export const metadata: Metadata = {
  title: nl.meta.notFoundTitle,
  robots: { index: false, follow: true },
};

/**
 * 404 for any unmatched URL. The language of a wrong URL is unknown, so the
 * page is Dutch first with the English line beside it, and it keeps the header
 * so the contact button is still one tap away.
 */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="nl">
      <SiteHeader locale="nl" page={null} />
      <main id="main" className="page-plain not-found bg-deep on-dark" data-page-content>
        <div className="wrap">
          <h1 className="t-h1">{nl.notFound.title}</h1>
          <p className="t-lead c-haze" lang="en-GB">
            {en.notFound.title}
          </p>
          <div className="not-found-actions">
            <ContactLink locale="nl" href={pagePath("contact", "nl")} />
            <a href={pagePath("home", "nl")} className="btn btn-quiet">
              {nl.notFound.home}
            </a>
            <a href={pagePath("home", "en")} className="btn btn-quiet" lang="en-GB" hrefLang="en">
              {en.notFound.home}
            </a>
          </div>
        </div>
      </main>
    </RootDocument>
  );
}
