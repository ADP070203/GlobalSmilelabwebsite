import type { PageKey, ServiceKey } from "@/lib/site";

/**
 * Text that may hold inline links, written as `[label](target)`. The target
 * is a page key from the registry in src/lib/site.ts (for example `crowns`),
 * or `mail` / `tel` for the lab's email address and phone number.
 * Rendered by components/ui/Rich.tsx; `plainRich` strips the markup.
 */
export type RichText = string;

export interface LabCard {
  key: "regular" | "customfit" | "noninvasive";
  name: string;
  text: string;
}

export interface ProductCopy {
  key: "putty" | "lightbody";
  name: string;
  text: string[];
  applications: string[];
  advantages: string[];
  price: string;
  priceNote: string;
  order: string;
  /** Prefilled mail subject. */
  subject: string;
  imageAlt: string;
}

export interface PriceRow {
  name: string;
  text: string;
  /** The manufacturer's own feature labels, in English as published. */
  features: string[];
  price: string;
}

export interface JobCopy {
  key: "dentist" | "hygienist";
  role: string;
  title: string;
  intro: string;
  benefits: string[];
  /** Closing paragraphs that belong to this role only. */
  closing: string[];
  cta: string;
  subject: string;
}

/** Search title and description of one page, and its short menu name. */
export interface PageSeo {
  title: string;
  description: string;
  /** Short name: menu, footer, breadcrumb. */
  nav: string;
}

/** The top of an inner page: the single h1 and its lead. */
export interface PageHeroCopy {
  title: string;
  lead: string;
}

export interface Step {
  title: string;
  text: RichText;
}

/** One body section of an inner page: an h2 beside its text. */
export interface Row {
  title: string;
  text?: RichText[];
  list?: RichText[];
  steps?: Step[];
  /** Paragraphs after the list or steps, usually a pointer to contact. */
  after?: RichText[];
}

/** A numbered sequence shown as its own band. */
export interface StepsBand {
  title: string;
  lead?: RichText;
  items: Step[];
  after?: RichText;
}

export interface InnerPageCopy {
  hero: PageHeroCopy;
  rows: Row[];
  steps?: StepsBand;
  /** Rows shown after the steps band. */
  more?: Row[];
}

export interface ServicePageCopy extends InnerPageCopy {
  /** `serviceType` in the structured data. */
  serviceType: string;
}

export interface Dictionary {
  meta: { notFoundTitle: string };
  /** Title, description and menu name per page. */
  pages: Record<PageKey, PageSeo>;
  /** One sentence per page, used on cards that link to it. */
  teasers: Record<
    ServiceKey | "lab" | "process" | "products" | "contact",
    string
  >;
  ids: {
    /** The section right after the scroll story on the home page. */
    services: string;
    /** Same value as `services`. Kept because the stage's "skip" link reads
     *  this key. */
    lab: string;
    process: string;
    reviews: string;
    products: string;
    bluem: string;
  };
  a11y: {
    skipToContent: string;
    mainNav: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    home: string;
    call: string;
    mail: string;
    externalSite: string;
    today: string;
    breadcrumb: string;
    footerNav: string;
  };
  nav: {
    /** Name of the group that holds the four service pages. */
    services: string;
    home: string;
  };
  /** The single apricot call to action. */
  cta: { label: string; short: string };
  hero: { title: string; support: [string, string]; scroll: string };
  /** Scroll story on the home page: how a crown is made, in five beats.
   *  The text is owned here; the components that show it live in
   *  src/components/stage. */
  story: {
    heading: string;
    skip: string;
    steps: [string, string, string, string, string];
    beats: [string, string, string, string, string];
    imageAlt: [string, string, string, string, string];
  };
  home: {
    services: { title: string; lead: RichText };
    about: { title: string; text: RichText[]; link: string };
    process: { title: string; lead: RichText; steps: Step[]; link: string };
  };
  /** Closing band on every page except the contact page. */
  strip: { title: string; text: string };
  related: { title: string };
  lab: {
    title: string;
    intro: string;
    imageAlt: string;
    cards: LabCard[];
  };
  labPage: InnerPageCopy;
  crowns: ServicePageCopy & { imageAlt: string; imageCaption: string };
  prostheses: ServicePageCopy;
  facings: ServicePageCopy;
  guards: ServicePageCopy;
  process: InnerPageCopy & {
    faq: { title: string; items: { q: string; a: RichText }[] };
  };
  noninvasive: {
    title: string;
    text: string[];
    pairLegend: string;
    pairs: { key: "facings" | "smile"; label: string; beforeAlt: string; afterAlt: string }[];
    before: string;
    after: string;
    /** Where the photographs come from. */
    source: string;
  };
  productsPage: InnerPageCopy;
  products: {
    title: string;
    applicationsTitle: string;
    advantagesTitle: string;
    items: ProductCopy[];
    shipping: string;
  };
  bluem: {
    title: string;
    intro: string;
    problems: string[];
    orderTitle: string;
    orderIntro: string;
    orderWays: { title: string; text: string }[];
    orderClosing: string;
    orderCta: string;
    orderSubject: string;
    listTitle: string;
    /** Says that the feature labels are the manufacturer's own. */
    featuresNote: string;
    items: PriceRow[];
    formula: {
      kicker: string;
      title: string;
      text: string;
      advantagesTitle: string;
      advantages: string[];
      imageAlt: string;
    };
  };
  reviews: {
    title: string;
    items: { name: string; quote: string }[];
    source: string;
  };
  jobsPage: InnerPageCopy;
  jobs: {
    title: string;
    benefitsTitle: string;
    items: JobCopy[];
    /** Closing paragraphs that apply to both roles, shown once. */
    shared: string[];
  };
  contact: {
    title: string;
    support: string;
    address: string;
    maps: string;
    facebook: string;
    hours: string;
    appointment: string;
    days: [string];
    rangeSpoken: [string];
  };
  contactPage: { rows: Row[] };
  footer: {
    hoursLine: [string];
    rights: string;
    vatLabel: string;
  };
  privacy: {
    hero: PageHeroCopy;
    updated: string;
    rows: Row[];
    companyTitle: string;
    /** Name of the person listed under the company details on the lab's
     *  current privacy page. */
    companyContact: string;
  };
  notFound: { title: string; home: string };
}
