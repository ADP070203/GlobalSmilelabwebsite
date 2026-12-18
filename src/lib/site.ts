/**
 * Facts about the lab (source: design/lab-source-copy.md). These are the only
 * facts the site may state. Change a value only when the lab supplies it.
 */

export type Locale = "nl" | "en";

export const LOCALES: Locale[] = ["nl", "en"];

/** `lang` attribute on <html> (typography spec, section 3). */
export const HTML_LANG: Record<Locale, string> = { nl: "nl", en: "en-GB" };

/** Values for `hreflang` and Open Graph locale. */
export const HREFLANG: Record<Locale, string> = { nl: "nl-BE", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { nl: "nl_BE", en: "en_GB" };

/**
 * Public origin of the site. The lab's current site lives at globalsmile.be.
 * Set NEXT_PUBLIC_SITE_URL at build time to override.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://globalsmile.be"
).replace(/\/$/, "");

export const NBSP = "\u00A0";
export const SHY = "\u00AD";

export const SITE = {
  name: "Global Smile",
  street: `Mosten${NBSP}13c`,
  streetPlain: "Mosten 13c",
  postalCode: "9160",
  city: "Lokeren",
  country: "BE",
  /** Displayed grouped 3 · 2 · 2 · 2 · 2 with non-breaking spaces. */
  phoneDisplay: `+32${NBSP}52${NBSP}55${NBSP}03${NBSP}02`,
  phoneHref: "tel:+3252550302",
  phoneE164: "+3252550302",
  email: "info@globalsmile.be",
  /** Company number as shown on the lab's current privacy page. */
  vat: `BE${NBSP}0880.908.468`,
  facebookUrl: "https://www.facebook.com/globalsmile.be",
  /** A link that opens the address in the visitor's maps app. No embedded map. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Global+Smile%2C+Mosten+13c%2C+9160+Lokeren",
  /** By appointment only. ISO weekday numbers (1 = Monday), Europe/Brussels. */
  hours: [{ days: [1, 2, 3, 4, 5], opens: "09:00", closes: "18:00" }],
} as const;

/** `mailto:` link to the lab, optionally with a prefilled subject. */
export function mailto(subject?: string): string {
  return subject
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${SITE.email}`;
}

/* --------------------------------------------------------------------------
 * Page registry. One entry per page: its path in each language. The header,
 * footer, language toggle, sitemap, metadata and structured data all read
 * from this table, so a path is written down exactly once.
 * ------------------------------------------------------------------------ */
export const PAGES = {
  home: { nl: "/", en: "/en" },
  lab: { nl: "/labo", en: "/en/lab" },
  crowns: { nl: "/kronen-en-bruggen", en: "/en/crowns-and-bridges" },
  prostheses: { nl: "/uitneembare-protheses", en: "/en/removable-dentures" },
  facings: { nl: "/facings", en: "/en/veneers" },
  guards: {
    nl: "/mondbeschermers-en-splints",
    en: "/en/mouthguards-and-splints",
  },
  process: { nl: "/werkwijze", en: "/en/how-we-work" },
  products: { nl: "/producten", en: "/en/products" },
  jobs: { nl: "/vacatures", en: "/en/vacancies" },
  contact: { nl: "/contact", en: "/en/contact" },
  privacy: { nl: "/privacy", en: "/en/privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PAGES;

export const PAGE_KEYS = Object.keys(PAGES) as PageKey[];

/** The four service pages, in menu order. */
export const SERVICE_KEYS = ["crowns", "prostheses", "facings", "guards"] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

/** Pages kept out of search results and out of the sitemap. */
export const NOINDEX_PAGES: readonly PageKey[] = ["privacy"];

export function pagePath(key: PageKey, locale: Locale): string {
  return PAGES[key][locale];
}

export function isPageKey(value: string): value is PageKey {
  return value in PAGES;
}

/**
 * Old WordPress addresses of globalsmile.be and the page that replaces each.
 * Used by next.config.ts for permanent redirects. `/contact` keeps its path.
 */
export const LEGACY_REDIRECTS: { from: string; to: PageKey }[] = [
  { from: "/global-smile-labo", to: "lab" },
  { from: "/tandprothese-laten-maken", to: "prostheses" },
  { from: "/home/our-own-products", to: "products" },
  { from: "/we-care-by-global-smile", to: "products" },
  { from: "/global-smile-care", to: "products" },
  { from: "/opleidingen", to: "jobs" },
  { from: "/privacy-policy", to: "privacy" },
];

/** Removes soft hyphens and turns non-breaking spaces into plain spaces.
 *  Required for aria-label, <title>, metadata and structured data. */
export function plain(text: string): string {
  return text.replace(/\u00AD/g, "").replace(/\u00A0/g, " ");
}
