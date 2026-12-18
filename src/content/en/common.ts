import type { Dictionary } from "../types";

/**
 * English copy shared by every page. A faithful version of the Dutch in
 * ../nl, in British spelling, under the same rules: only confirmed facts
 * about the lab, nothing lab-specific guessed. Should be read once by a
 * native speaker before launch.
 */
export const common: Pick<
  Dictionary,
  | "meta"
  | "pages"
  | "teasers"
  | "ids"
  | "a11y"
  | "nav"
  | "cta"
  | "hero"
  | "story"
  | "strip"
  | "related"
  | "footer"
  | "notFound"
> = {
  meta: { notFoundTitle: "Page not found | Global Smile" },
  pages: {
    home: {
      title: "Dental laboratory in Lokeren, Belgium | Global Smile",
      description:
        "Global Smile is a dental laboratory in Lokeren with more than 20 years of experience: crown and bridge work, removable dentures, veneers, mouthguards and splints.",
      nav: "Home",
    },
    lab: {
      title: "Dental lab in East Flanders | Global Smile, Lokeren",
      description:
        "Meet Global Smile, a dental lab in Lokeren, East Flanders. More than 20 years of experience, digital technology and handcraft, RegularLine and CustomFitLine.",
      nav: "Lab",
    },
    crowns: {
      title: "Crown and bridge work from our lab in Lokeren | Global Smile",
      description:
        "Dental lab for crown and bridge work in Lokeren. From scan or impression to finished crown or bridge, in RegularLine or CustomFitLine. For dental practices.",
      nav: "Crowns and bridges",
    },
    prostheses: {
      title: "Removable dentures made in Lokeren | Global Smile",
      description:
        "Removable dentures made in Lokeren: Global Smile makes full and partial dentures in its own dental laboratory, to the dentist's order.",
      nav: "Removable dentures",
    },
    facings: {
      title: "Non-invasive veneers, made by hand | Global Smile Lokeren",
      description:
        "Non-invasive veneers (facings): paper-thin porcelain shells, made to measure by hand at Global Smile in Lokeren. With before and after photographs from the lab.",
      nav: "Veneers",
    },
    guards: {
      title: "Custom mouthguards and occlusal splints | Global Smile",
      description:
        "Custom mouthguard or occlusal splint: the Global Smile lab in Lokeren makes sports mouthguards and splints to the dentist's order.",
      nav: "Mouthguards and splints",
    },
    process: {
      title: "Working with a dental laboratory | Global Smile",
      description:
        "Working with a dental laboratory: how a case runs at Global Smile in Lokeren, from first contact to finished work. With frequently asked questions.",
      nav: "How we work",
    },
    products: {
      title: "Order Dental Putty, Light Body and blue®m | Global Smile",
      description:
        "Dental Putty and Light Body impression material for the dental practice, and blue®m oral care. Prices and how to order at Global Smile.",
      nav: "Products",
    },
    jobs: {
      title: "Vacancy: dentist for nursing homes, East Flanders | Global Smile",
      description:
        "Vacancies for a dentist and a dental hygienist: mobile dental care in nursing homes in the East Flanders region. Flexible working days, no administrative burden.",
      nav: "Vacancies",
    },
    contact: {
      title: "Contact | Global Smile, dental lab in Lokeren",
      description:
        "Contact Global Smile: Mosten 13c, 9160 Lokeren, Belgium, +32 52 55 03 02, info@globalsmile.be. By appointment, Monday to Friday from 9 am to 6 pm.",
      nav: "Contact",
    },
    privacy: {
      title: "Privacy notice | Global Smile",
      description: "Privacy notice of Global Smile, dental lab in Lokeren.",
      nav: "Privacy",
    },
  },
  teasers: {
    crowns:
      "Crowns and bridges, designed digitally and finished by hand, in RegularLine or CustomFitLine.",
    prostheses:
      "Full and partial dentures, made in our own lab to the dentist's order.",
    facings:
      "Paper-thin porcelain veneers, made to measure by hand in our lab.",
    guards:
      "Sports mouthguards, night guards and occlusal splints, made on a model of the teeth.",
    lab: "More than 20 years of experience in dental technology, in Lokeren.",
    process:
      "From first contact to finished work: how a case runs at our lab.",
    products:
      "Dental Putty and Light Body for your impressions, and blue®m oral care.",
    contact: "Call or email us. We work by appointment, Monday to Friday.",
  },
  ids: {
    services: "services",
    lab: "services",
    process: "how-we-work",
    reviews: "testimonials",
    products: "own-products",
    bluem: "bluem",
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    home: "Global Smile, to the home page",
    call: "Call",
    mail: "Email",
    externalSite: "external website",
    today: "today",
    breadcrumb: "Breadcrumb",
    footerNav: "All pages",
  },
  nav: { services: "Services", home: "Home" },
  cta: { label: "Contact us", short: "Contact" },
  hero: {
    title: "Dental laboratory in Lokeren",
    support: [
      "Crown and bridge work, dentures, veneers and splints for dental practices, designed digitally and finished by hand.",
      "Global Smile, for more than 20 years.",
    ],
    scroll: "Scroll",
  },
  story: {
    heading: "How a crown is made",
    skip: "Skip explanation",
    steps: ["Scan", "Design", "Milling", "Finishing", "Fitting"],
    beats: [
      "Every crown starts with a digital scan or an impression from the dentist.",
      "On screen we design the crown, down to a fraction of a millimetre.",
      "The shape is milled from a block of ceramic.",
      "Then we finish the crown by hand, until colour and gloss are right.",
      "Finally we fit the crown on the model, ready for the practice.",
    ],
    imageAlt: [
      "Illustration: the digital scan of a prepared tooth.",
      "Illustration: the crown, designed on screen over the scan.",
      "Illustration: the crown being milled from a block of ceramic.",
      "Illustration: the crown gets its colour and gloss during finishing.",
      "Illustration: the finished crown, fitted on the model.",
    ],
  },
  strip: {
    title: "Ask the lab a question",
    text: "Call or email us with a question, a case or to make an appointment. We work by appointment only, Monday to Friday from 9 am to 6 pm.",
  },
  related: { title: "Also in our lab" },
  footer: {
    hoursLine: ["By appointment, Monday–Friday"],
    rights: "© 2026 Global Smile",
    vatLabel: "VAT",
  },
  notFound: { title: "This page does not exist", home: "Go to home page" },
};
