import type { Dictionary } from "../types";

/** /vacatures. Search term: vacature tandarts woonzorgcentra. The two
 *  vacancies are the lab's own text. */
export const jobs: Pick<Dictionary, "jobsPage" | "jobs"> = {
  jobsPage: {
    hero: {
      title: "Vacatures: tandarts en mondhygiëniste voor woonzorgcentra",
      lead: "Global Smile zoekt een tandarts en een mondhygiëniste voor ambulante tandzorg in woonzorg\u00ADcentra in de regio Oost-Vlaanderen.",
    },
    rows: [
      {
        title: "Wat is ambulante tandzorg?",
        text: [
          "Bij ambulante tandzorg komt de tandarts naar de bewoner. Voor veel bewoners van een woonzorgcentrum is een bezoek aan een tandartspraktijk een zware verplaatsing. Tandzorg ter plaatse maakt een controle, een behandeling of de zorg voor een prothese voor hen haalbaar.",
        ],
      },
      {
        title: "Reageren",
        text: [
          "Mail naar [info@globalsmile.be](mail) of bel [+32 52 55 03 02](tel), en vermeld voor welke van de twee functies je reageert. Het labo is bereikbaar van maandag tot vrijdag, van 9 tot 18 uur.",
        ],
      },
    ],
  },
  jobs: {
    title: "Twee openstaande functies",
    benefitsTitle: "Enkele van de vele voordelen",
    items: [
      {
        key: "dentist",
        role: "Tandarts",
        title: "Ambulante tandzorg in woonzorg­centra, regio Oost-Vlaanderen",
        intro:
          "Momenteel zijn we op zoek naar een tandarts die op ambulante wijze de tandzorg van de bewoners in woonzorg­centra onder handen wil nemen. Je wordt ontlast van administratieve taken en krijgt assistentie, zodat je je volledig op de zorg voor de bewoners kunt richten.",
        benefits: [
          "Flexibele werkdagen naar keuze",
          "Vlotte daguren, de werkzaamheden voltooid tegen 17:00",
          "Geen administratieve lasten",
          "Ondersteuning door assistenten",
          "Dankbare bewoners, veel waardering",
        ],
        closing: [],
        cta: "Reageer als tandarts",
        subject: "Vacature ambulante tandarts woonzorgcentra",
      },
      {
        key: "hygienist",
        role: "Mondhygiëniste",
        title: "Ambulante mondhygiëniste in woonzorg­centra, regio Oost-Vlaanderen",
        intro:
          "Momenteel zijn we op zoek naar een mondhygiëniste die op ambulante wijze de tandzorg van de bewoners mee wil ondersteunen.",
        benefits: [
          "Flexibele werkdagen naar keuze",
          "Vlotte daguren, de werkzaamheden voltooid tegen 17:00",
          "Ondersteuning door assistenten",
          "Dankbare bewoners, veel waardering",
        ],
        closing: [],
        cta: "Reageer als mondhygiëniste",
        subject: "Vacature ambulante mondhygiëniste woonzorgcentra",
      },
    ],
    // In the source these two paragraphs are identical under both roles, so
    // they are shown once. "zijn/haarwil delen" (a typo in the source) is
    // corrected using the meaning of the English version.
    shared: [
      "Wil je eerst spreken met een tandarts die al ter plekke werkt en zijn of haar ervaringen wil delen, laat het ons dan weten. We regelen graag een ontmoeting, zodat je uit eerste hand hoort hoe het werk in de woonzorgcentra verloopt.",
      "Spreekt een van beide functies je aan of wil je meer informatie, neem dan contact op. Ken je een collega-tandarts voor wie dit iets kan zijn, dan horen we dat ook graag.",
    ],
  },
};
