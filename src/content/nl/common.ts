import type { Dictionary } from "../types";

/**
 * Dutch copy shared by every page: search titles and descriptions, menu
 * names, the home hero and the scroll story.
 *
 * Rules for all Dutch copy (see design/lab-source-copy.md and
 * design/lab-questions.md): only confirmed facts about the lab; general
 * explanations of dental technology are allowed; nothing lab-specific is
 * guessed (materials, machines, delivery times, guarantees, prices). Not
 * carried over from the lab's old site: "pijnloos", "spectaculaire
 * resultaten" and the superlatives around blue®m.
 * \u00AD = soft hyphen at a compound boundary.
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
  meta: { notFoundTitle: "Pagina niet gevonden | Global Smile" },
  pages: {
    home: {
      title: "Tandtechnisch labo in Lokeren | Global Smile",
      description:
        "Global Smile is een tandtechnisch labo in Lokeren met meer dan 20 jaar ervaring: kroon- en brugwerk, uitneembare protheses, facings, mondbeschermers en splints.",
      nav: "Home",
    },
    lab: {
      title: "Dentaal labo in Oost-Vlaanderen | Global Smile Lokeren",
      description:
        "Maak kennis met Global Smile, dentaal labo in Lokeren, Oost-Vlaanderen. Meer dan 20 jaar ervaring, digitale techniek en handwerk, RegularLine en CustomFitLine.",
      nav: "Labo",
    },
    crowns: {
      title: "Kroon- en brugwerk uit ons labo in Lokeren | Global Smile",
      description:
        "Labo voor kroon- en brugwerk in Lokeren. Van scan of afdruk tot afgewerkte kroon of brug, in RegularLine of CustomFitLine. Voor tandartspraktijken.",
      nav: "Kronen en bruggen",
    },
    prostheses: {
      title: "Tandprothese laten maken in Lokeren | Global Smile",
      description:
        "Een tandprothese laten maken in Lokeren: Global Smile vervaardigt volledige en gedeeltelijke uitneembare protheses in het eigen labo, in opdracht van de tandarts.",
      nav: "Uitneembare protheses",
    },
    facings: {
      title: "Facings, non-invasief en op maat | Global Smile Lokeren",
      description:
        "Non-invasieve facings: flinterdunne porseleinen kapjes, bij Global Smile in Lokeren met de hand op maat gemaakt. Met voor- en nafoto's uit het labo.",
      nav: "Facings",
    },
    guards: {
      title: "Mondbeschermer op maat en opbeetplaat | Global Smile",
      description:
        "Mondbeschermer op maat of opbeetplaat: het labo van Global Smile in Lokeren maakt sportmondbeschermers en splints in opdracht van de tandarts.",
      nav: "Mondbeschermers en splints",
    },
    process: {
      title: "Samenwerken met een tandtechnisch labo | Global Smile",
      description:
        "Samenwerken met een tandtechnisch labo: zo verloopt een opdracht bij Global Smile in Lokeren, van eerste contact tot afgewerkt werkstuk. Met veelgestelde vragen.",
      nav: "Werkwijze",
    },
    products: {
      title: "Dental Putty, Light Body en blue®m bestellen | Global Smile",
      description:
        "Dental Putty en Light Body, afdrukmateriaal voor de tandartspraktijk, en blue®m bestellen voor de mondverzorging. Prijzen en bestelwijze bij Global Smile.",
      nav: "Producten",
    },
    jobs: {
      title: "Vacature tandarts woonzorgcentra Oost-Vlaanderen | Global Smile",
      description:
        "Vacature voor een tandarts en een mondhygiëniste: ambulante tandzorg in woonzorgcentra, regio Oost-Vlaanderen. Flexibele werkdagen, geen administratieve lasten.",
      nav: "Vacatures",
    },
    contact: {
      title: "Contact | Global Smile, dentaal labo in Lokeren",
      description:
        "Contacteer Global Smile: Mosten 13c, 9160 Lokeren, +32 52 55 03 02, info@globalsmile.be. Wij werken op afspraak, van maandag tot vrijdag van 9 tot 18 uur.",
      nav: "Contact",
    },
    privacy: {
      title: "Privacyverklaring | Global Smile",
      description: "Privacyverklaring van Global Smile, dentaal labo in Lokeren.",
      nav: "Privacy",
    },
  },
  teasers: {
    crowns:
      "Kronen en bruggen, digitaal ontworpen en met de hand afgewerkt, in RegularLine of CustomFitLine.",
    prostheses:
      "Volledige en gedeeltelijke protheses, in ons eigen labo vervaardigd in opdracht van de tandarts.",
    facings:
      "Flinterdunne porseleinen facings, in ons labo met de hand op maat gemaakt.",
    guards:
      "Sportmondbeschermers, nachtbeugels en opbeetplaten, gemaakt op een model van het gebit.",
    lab: "Meer dan 20 jaar ervaring op dentaaltechnisch gebied, in Lokeren.",
    process:
      "Van eerste contact tot afgewerkt werkstuk: zo verloopt een opdracht bij ons labo.",
    products:
      "Dental Putty en Light Body voor uw afdrukken, en de mondverzorging van blue®m.",
    contact:
      "Bel of mail ons. Wij werken op afspraak, van maandag tot vrijdag.",
  },
  ids: {
    services: "diensten",
    lab: "diensten",
    process: "werkwijze",
    reviews: "ervaringen",
    products: "eigen-producten",
    bluem: "bluem",
  },
  a11y: {
    skipToContent: "Ga naar inhoud",
    mainNav: "Hoofdnavigatie",
    menu: "Menu",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    language: "Taal",
    home: "Global Smile, naar de startpagina",
    call: "Bel",
    mail: "Mail naar",
    externalSite: "externe website",
    today: "vandaag",
    breadcrumb: "Kruimelpad",
    footerNav: "Alle pagina's",
  },
  nav: { services: "Diensten", home: "Home" },
  cta: { label: "Contacteer ons", short: "Contact" },
  hero: {
    title: "Tandtechnisch labo in Lokeren",
    support: [
      "Kroon- en brugwerk, protheses, facings en splints voor tandartspraktijken, digitaal ontworpen en met de hand afgewerkt.",
      "Global Smile, al meer dan 20 jaar.",
    ],
    scroll: "Scroll",
  },
  story: {
    heading: "Hoe een kroon gemaakt wordt",
    skip: "Uitleg overslaan",
    steps: ["Scan", "Ontwerp", "Frezen", "Afwerking", "Passen"],
    beats: [
      "Elke kroon begint met een digitale scan of een afdruk van de tandarts.",
      "Op het scherm ontwerpen we de kroon, tot op een fractie van een millimeter.",
      "De vorm wordt uit een blok keramiek gefreesd.",
      "Daarna werken we de kroon met de hand af, tot kleur en glans kloppen.",
      "Tot slot passen we de kroon op het model, klaar voor de praktijk.",
    ],
    imageAlt: [
      "Illustratie: de digitale scan van een geprepareerde tand.",
      "Illustratie: de kroon, op het scherm ontworpen over de scan.",
      "Illustratie: de kroon wordt uit een blok keramiek gefreesd.",
      "Illustratie: de kroon krijgt bij de afwerking kleur en glans.",
      "Illustratie: de afgewerkte kroon, gepast op het model.",
    ],
  },
  strip: {
    title: "Stel uw vraag aan het labo",
    text: "Bel of mail ons voor een vraag, een opdracht of een afspraak. Wij werken uitsluitend op afspraak, van maandag tot vrijdag van 9 tot 18 uur.",
  },
  related: { title: "Ook in ons labo" },
  footer: {
    hoursLine: ["Op afspraak, maandag–vrijdag"],
    rights: "© 2026 Global Smile",
    vatLabel: "BTW",
  },
  notFound: { title: "Deze pagina bestaat niet", home: "Naar de startpagina" },
};
