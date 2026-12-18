import type { Dictionary } from "../types";

/** /werkwijze. Search term: samenwerken met tandtechnisch labo.
 *  The steps are the usual course of lab work; what is specific to this lab
 *  (delivery times, scan formats, pick-up) is an honest pointer to contact
 *  and an open question in design/lab-questions.md. */
export const process: Pick<Dictionary, "process"> = {
  process: {
    hero: {
      title: "Samenwerken met ons tand\u00ADtechnisch labo",
      lead: "Zo verloopt een opdracht bij Global Smile in Lokeren, van het eerste contact tot het afgewerkte werkstuk. Wij werken op afspraak, van maandag tot vrijdag van 9 tot 18 uur, en zijn bereikbaar per telefoon en e-mail.",
    },
    rows: [],
    steps: {
      title: "Een opdracht in vijf stappen",
      items: [
        {
          title: "Kennismaking",
          text: "U [belt of mailt](contact) ons. We bespreken eerst wat uw praktijk nodig heeft en hoe we het praktisch regelen.",
        },
        {
          title: "Opdracht met scan of afdruk",
          text: "U bezorgt ons een digitale scan of een afdruk, samen met de opdracht: het soort werkstuk, de kleur, de gewenste lijn en de datum van uw volgende afspraak met de patiënt.",
        },
        {
          title: "Ontwerp en vervaardiging",
          text: "Wij ontwerpen het werkstuk en maken het in ons eigen labo. Is er iets onduidelijk aan de afdruk of de opdracht, dan hoort u dat van ons voor we verder werken.",
        },
        {
          title: "Afwerking en controle",
          text: "Elk werkstuk wordt met de hand afgewerkt en op het model gepast voor het de deur uitgaat.",
        },
        {
          title: "Terug naar de praktijk",
          text: "Het werkstuk gaat naar uw praktijk. Moet er na het passen bij de patiënt iets bijgestuurd worden, dan laat u het ons weten.",
        },
      ],
    },
    more: [
      {
        title: "Een goede opdracht bespaart tijd",
        text: [
          "De meeste vragen tussen praktijk en labo gaan over informatie die ontbrak. Een volledige opdracht vermeldt het soort werkstuk, de betrokken tanden, de tandkleur, de gewenste lijn en de datum waarop u het werkstuk nodig heeft. Foto's helpen bij esthetisch werk zoals [facings](facings).",
          "Even belangrijk is de afdruk of scan zelf. Voor de klassieke afdruk heeft Global Smile eigen materiaal: [Dental Putty en Light Body](products).",
        ],
      },
      {
        title: "RegularLine en CustomFitLine",
        text: [
          "Met onze RegularLine bieden we betaalbare tandtechnieken aan met zeer goede materialen, zoals [kroon- en brugwerk](crowns) en [uitneembare protheses](prostheses). Met de CustomFitLine gaan we een stap verder, met de beste producten en persoonlijk maatwerk. U kiest per opdracht.",
        ],
      },
    ],
    faq: {
      title: "Veelgestelde vragen",
      items: [
        {
          q: "Hoe start ik een samenwerking met het labo?",
          a: "Bel +32 52 55 03 02 of mail naar info@globalsmile.be. Wij werken uitsluitend op afspraak, van maandag tot vrijdag van 9 tot 18 uur.",
        },
        {
          q: "Welke werkstukken maakt Global Smile?",
          a: "[Kroon- en brugwerk](crowns), [uitneembare protheses](prostheses), [non-invasieve facings](facings) en [mondbeschermers en splints](guards).",
        },
        {
          q: "Werkt het labo met digitale scans of met afdrukken?",
          a: "Met beide: een werkstuk begint bij ons met een digitale scan of een afdruk van de tandarts. Vraag ons welke scanbestanden we aanvaarden, dan bekijken we het voor uw scanner.",
        },
        {
          q: "Wat zijn de levertermijnen?",
          a: "Dat hangt af van het werkstuk en de gekozen lijn. Vraag bij uw opdracht naar de termijn en vermeld de datum van uw afspraak met de patiënt.",
        },
        {
          q: "Wat is het verschil tussen RegularLine en CustomFitLine?",
          a: "De RegularLine staat voor betaalbare tandtechnieken met zeer goede materialen. De CustomFitLine gaat een stap verder, met de beste producten en persoonlijk maatwerk.",
        },
        {
          q: "Kan ik als patiënt bij Global Smile terecht?",
          a: "Tandtechnisch werk loopt via een tandarts. Heeft u een vraag over een prothese, facings of onze producten, neem dan gerust [contact](contact) op. Wij werken uitsluitend op afspraak.",
        },
        {
          q: "Verkoopt het labo ook afdrukmateriaal?",
          a: "Ja. Dental Putty en Light Body bestelt u per e-mail. Prijzen en verzendkosten staan bij onze [producten](products).",
        },
      ],
    },
  },
};
