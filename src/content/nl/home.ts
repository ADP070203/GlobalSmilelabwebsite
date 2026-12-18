import type { Dictionary } from "../types";

/** Home page: the sections after the hero and the scroll story. */
export const home: Pick<Dictionary, "home" | "reviews"> = {
  home: {
    services: {
      title: "Een tandtechnisch labo voor uw praktijk.",
      lead: "Global Smile is een tandtechnisch labo in Lokeren. Wij maken kroon- en brugwerk, uitneembare protheses, facings, mondbeschermers en splints voor tandartspraktijken, en dat al meer dan 20 jaar.",
    },
    about: {
      title: "Digitale techniek en handwerk onder één dak.",
      text: [
        "In ons labo staan innovatie, kwaliteit, flexibiliteit en esthetiek centraal. Een werkstuk begint bij ons met een digitale scan of een afdruk, en eindigt op de werkbank, waar het met de hand wordt afgewerkt.",
        "U kiest per opdracht tussen twee lijnen. De RegularLine biedt betaalbare tandtechnieken met zeer goede materialen. Met de CustomFitLine gaan we een stap verder, met de beste producten en persoonlijk maatwerk. Daarnaast levert het labo eigen afdrukmateriaal en de mondverzorging van blue®m: u vindt beide bij onze [producten](products).",
      ],
      link: "Maak kennis met het labo",
    },
    process: {
      title: "Zo werken we samen.",
      lead: "Een opdracht bij ons labo verloopt in enkele duidelijke stappen. Wat van uw praktijk afhangt, spreken we vooraf met u af.",
      steps: [
        {
          title: "U neemt contact op",
          text: "Bel of mail ons. Wij werken op afspraak en bespreken eerst wat u nodig heeft.",
        },
        {
          title: "U bezorgt een scan of afdruk",
          text: "Samen met de opdracht: het soort werkstuk, de kleur en de gewenste lijn.",
        },
        {
          title: "Wij ontwerpen, maken en werken af",
          text: "Digitaal waar het kan, met de hand waar het telt. Daarna gaat het werkstuk naar uw praktijk.",
        },
      ],
      link: "Bekijk onze werkwijze",
    },
  },
  reviews: {
    title: "Ervaringen.",
    items: [
      {
        name: "Mario",
        quote: "Wie weet wat een carrière mij nu nog te wachten staat!",
      },
      {
        name: "Julienne",
        quote:
          "Normaal werd het een brug of implantaten, maar dankzij Global Smile kon het op de non-invasieve manier",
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
