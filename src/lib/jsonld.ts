import { getDictionary } from "@/content";
import { plainRich } from "@/components/ui/Rich";
import { ASSETS } from "./assets";
import {
  SITE,
  SITE_URL,
  pagePath,
  plain,
  type Locale,
  type PageKey,
  type ServiceKey,
} from "./site";

/**
 * Structured data. Only facts the lab has confirmed (src/lib/site.ts and
 * design/lab-source-copy.md): no ratings, prices, areas served or opening
 * details beyond those.
 */

const LAB_ID = `${SITE_URL}/#lab`;
const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
const clean = (text: string) => plain(plainRich(text));

const DAY_NAMES = [
  "",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** The lab as a local business. schema.org has no "dental laboratory" type,
 *  so this is a `LocalBusiness`; the description says what it is. */
function lab(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "LocalBusiness",
    "@id": LAB_ID,
    name: SITE.name,
    description: t.pages.home.description,
    url: abs(pagePath("home", locale)),
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}${ASSETS.labInterior.src}`,
    telephone: SITE.phoneE164,
    email: SITE.email,
    vatID: plain(SITE.vat).replace(/[ .]/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetPlain,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city,
      addressCountry: SITE.country,
    },
    openingHoursSpecification: SITE.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => DAY_NAMES[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [SITE.facebookUrl],
  };
}

function breadcrumb(locale: Locale, page: PageKey) {
  const t = getDictionary(locale);
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.pages.home.nav,
        item: abs(pagePath("home", locale)),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.pages[page].nav,
        item: abs(pagePath(page, locale)),
      },
    ],
  };
}

function service(locale: Locale, page: ServiceKey) {
  const t = getDictionary(locale);
  return {
    "@type": "Service",
    name: t.pages[page].nav,
    serviceType: t[page].serviceType,
    description: t.pages[page].description,
    url: abs(pagePath(page, locale)),
    provider: { "@id": LAB_ID },
  };
}

function faq(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "FAQPage",
    mainEntity: t.process.faq.items.map((item) => ({
      "@type": "Question",
      name: clean(item.q),
      acceptedAnswer: { "@type": "Answer", text: clean(item.a) },
    })),
  };
}

/**
 * The two vacancies. Only what the lab's own page states: title, text, the
 * region and the date that page was last published (20 November 2024). No
 * salary, hours or contract type: the lab has not given them.
 */
function jobPostings(locale: Locale) {
  const t = getDictionary(locale);
  return t.jobs.items.map((job) => ({
    "@type": "JobPosting",
    title: clean(job.title),
    description: clean(
      [job.intro, ...job.benefits, ...job.closing, ...t.jobs.shared].join(" "),
    ),
    datePosted: "2024-11-20",
    hiringOrganization: {
      "@type": "Organization",
      name: SITE.name,
      sameAs: SITE_URL,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Oost-Vlaanderen",
        addressCountry: SITE.country,
      },
    },
    url: abs(pagePath("jobs", locale)),
  }));
}

const SERVICE_PAGES: readonly PageKey[] = ["crowns", "prostheses", "facings", "guards"];

/** All structured data for one page, as one `@graph`. */
export function pageJsonLd(locale: Locale, page: PageKey): string {
  const graph: object[] = [];
  if (page === "home" || page === "contact") graph.push(lab(locale));
  if (page !== "home") graph.push(breadcrumb(locale, page));
  if (SERVICE_PAGES.includes(page)) {
    graph.push(lab(locale), service(locale, page as ServiceKey));
  }
  if (page === "process") graph.push(faq(locale));
  if (page === "jobs") graph.push(...jobPostings(locale));
  const data = { "@context": "https://schema.org", "@graph": graph };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
