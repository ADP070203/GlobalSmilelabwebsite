import type { Dictionary } from "../types";

/** /vacatures. Search term: vacature tandarts woonzorgcentra. The two
 *  vacancies are the lab's own text. */
export const jobs: Pick<Dictionary, "jobsPage" | "jobs"> = {
  jobsPage: {
    hero: {
      title: "Vacatures: tandarts en mondhygiëniste voor woonzorgcentra.",
      lead: "Global Smile zoekt een tandarts en een mondhygiëniste voor ambulante tandzorg in woonzorg\u00ADcentra in de regio Oost-Vlaanderen.",
    },
    rows: [
      {
        title: "Wat is ambulante tandzorg?",
        text: [
          "Bij ambulante tandzorg komt de zorg naar de bewoner in plaats van omgekeerd. Voor veel bewoners van een woonzorgcentrum is een bezoek aan een tandartspraktijk een zware verplaatsing. Tandzorg ter plaatse maakt een controle, een behandeling of de zorg voor een prothese voor hen haalbaar.",
        ],
      },
      {
        title: "Reageren",
        text: [
          "Spreekt een van beide functies u aan? Mail naar [info@globalsmile.be](mail) of bel [+32 52 55 03 02](tel). We vertellen u graag meer en brengen u in contact met een collega die al in de woonzorgcentra werkt.",
        ],
      },
    ],
  },
  jobs: {
    title: "Twee openstaande functies.",
    benefitsTitle: "Enkele van de vele voordelen",
    items: [
      {
        key: "dentist",
        role: "Tandarts",
        title: "Ambulante tandzorg in woonzorg­centra, regio Oost-Vlaanderen",
        intro:
          "Momenteel zijn we op zoek naar een tandarts die op ambulante wijze de tandzorg van de bewoners in woonzorg­centra onder handen wilt nemen. We bieden een unieke kans waarbij je wordt ontlast van administratieve taken en assistentie hebt, zodat je je volledig kunt focussen op het verlenen van hoogwaardige zorg.",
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
          "Momenteel zijn we op zoek naar een mondhygiëniste die op ambulante wijze de tandzorg van de bewoners mee wilt ondersteunen.",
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
      "Indien je graag eens persoonlijk zou spreken met een tandarts die reeds ter plekke werkt en zijn of haar ervaringen wil delen, twijfel niet om ons te contacteren. We regelen graag een ontmoeting zodat je uit eerste hand kunt horen hoe deze unieke kans uw professionele leven kan verrijken.",
      "Indien deze mogelijkheid je aanspreekt, interesse opwekt of je graag meer informatie wenst, neem gerust contact op. We zijn ook geïnteresseerd in aanbevelingen van collega-tandartsen die mogelijks interesse hebben.",
    ],
  },
};
