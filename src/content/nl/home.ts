import type { Dictionary } from "../types";

/** Home page: the sections after the hero and the scroll story. */
export const home: Pick<Dictionary, "home" | "reviews"> = {
  home: {
    services: {
      title: "Een tandtechnisch labo voor uw praktijk",
      lead: "Global Smile is een tandtechnisch labo in Lokeren. Wij maken kroon- en brugwerk, uitneembare protheses, facings, mondbeschermers en splints, in opdracht van tandartspraktijken. Elk soort werk heeft hieronder zijn eigen pagina.",
    },
    about: {
      title: "Digitale techniek en handwerk onder één dak",
      text: [
        "Een werkstuk begint bij ons met een digitale scan of een afdruk uit uw praktijk, en eindigt op de werkbank, waar het met de hand wordt afgewerkt. Een kroon of brug ontwerpen we eerst op het scherm; kleur, glans en detail komen er daarna met de hand bij.",
        "U kiest per opdracht tussen twee lijnen. De RegularLine biedt betaalbare tandtechnieken met zeer goede materialen. Met de CustomFitLine gaan we een stap verder, met de beste producten en persoonlijk maatwerk.",
        "U vindt het labo aan de Mosten 13c in Lokeren, in het Waasland. Naast het tandtechnisch werk levert het labo eigen afdrukmateriaal en de mondverzorging van blue®m: beide staan bij onze [producten](products).",
      ],
      link: "Maak kennis met het labo",
    },
    process: {
      title: "Van scan of afdruk tot afgewerkt werkstuk",
      lead: "Een opdracht verloopt bij ons in vijf stappen, van de kennismaking tot het werkstuk dat terug naar uw praktijk gaat; wat van uw praktijk afhangt, spreken we vooraf met u af.",
      // The steps are on /werkwijze; the home page only links to them.
      steps: [],
      link: "Bekijk onze werkwijze",
    },
  },
  reviews: {
    title: "Ervaringen",
    items: [
      {
        name: "Julienne",
        quote:
          "Normaal werd het een brug of implantaten, maar dankzij Global Smile kon het op de non-invasieve manier",
      },
      {
        name: "Mario",
        quote: "Wie weet wat een carrière mij nu nog te wachten staat!",
      },
      {
        name: "Diana",
        quote: "Van mij krijgt Global Smile een dikke tien! Wat een service!",
      },
      {
        name: "Lies",
        quote:
          "Ik heb al lang last van bloedend tandvlees, en niets leek te helpen. Ik kreeg van Global Smile een tester van de blue®m fluoridevrije tandpasta, en na enkele dagen gebruik was mijn tandvlees reeds veel minder ontstoken! Ik ben alvast overtuigd!",
      },
    ],
    source: "Zoals gepubliceerd op globalsmile.be.",
  },
};
