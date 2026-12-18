import type { Dictionary } from "../types";

/** /labo. Search term: dentaal labo Oost-Vlaanderen. */
export const lab: Pick<Dictionary, "lab" | "labPage"> = {
  labPage: {
    hero: {
      title: "Global Smile, dentaal labo in Lokeren, Oost-Vlaanderen",
      lead: "Global Smile is een dentaal labo in Oost-Vlaanderen met al meer dan 20 jaar ervaring op dentaal\u00ADtechnisch gebied. Wij werken in opdracht van tandartspraktijken en maken elk werkstuk in ons eigen labo in Lokeren.",
    },
    rows: [
      {
        title: "Digitaal ontwerp, afwerking met de hand",
        text: [
          "Een werkstuk begint bij ons met een digitale scan of een afdruk van de tandarts. Op het scherm ontwerpen we de vorm tot op een fractie van een millimeter, en een kroon wordt daarna uit een blok keramiek gefreesd.",
          "Een kroon, een prothese of een facing moet in één mond passen, naast de eigen tanden van één persoon. Daarom werken we elk werkstuk met de hand af en passen we het op het model voor het naar de praktijk gaat. Het labo omschrijft die combinatie zelf als ‘high-technology en pure ambacht’.",
        ],
        after: [
          "Met welke toestellen en materialen wij voor uw indicatie werken, lichten we graag toe: [vraag het ons](contact).",
        ],
      },
      {
        title: "Wat we maken",
        text: [
          "U kunt bij ons terecht voor vier soorten werk. Elk heeft een eigen pagina met uitleg voor de tandarts.",
        ],
        list: [
          "[Kroon- en brugwerk](crowns), van een enkele kroon tot een brug",
          "[Uitneembare protheses](prostheses), volledig of gedeeltelijk",
          "[Non-invasieve facings](facings), in huis met de hand gemaakt",
          "[Mondbeschermers en splints](guards), op een model van het gebit",
        ],
        after: [
          "Hoe een opdracht verloopt, van eerste contact tot levering, leest u op de pagina over onze [werkwijze](process).",
        ],
      },
      {
        title: "Een dentaal labo in Oost-Vlaanderen, op afspraak",
        text: [
          "U vindt ons in Lokeren, in het Waasland. Het adres is Mosten 13c, 9160 Lokeren. Wij werken uitsluitend op afspraak, van maandag tot vrijdag van 9 tot 18 uur.",
          "Werkt uw praktijk nog niet met ons samen, bel of mail dan voor een kennismaking. We bespreken dan ook hoe afdrukken, scans en werkstukken tussen uw praktijk en ons labo reizen.",
        ],
      },
      {
        title: "Producten en vacatures",
        text: [
          "Naast het tandtechnische werk heeft Global Smile eigen afdrukmateriaal, Dental Putty en Light Body, en verdelen we de mondverzorging van blue®m. Alles staat met prijs bij onze [producten](products).",
          "Global Smile zoekt ook een tandarts en een mondhygiëniste voor ambulante tandzorg in woonzorgcentra. De twee [vacatures](jobs) staan op een eigen pagina.",
        ],
      },
    ],
  },
  lab: {
    title: "RegularLine, CustomFitLine en non-invasief",
    intro:
      "U kiest per opdracht tussen twee lijnen, de RegularLine en de CustomFitLine. Daarnaast maakt het labo non-invasieve facings.",
    imageAlt:
      "Het labo van Global Smile: een werkblad met schermen en toestellen, met blauwe kasten langs de wand.",
    cards: [
      {
        key: "regular",
        name: "RegularLine",
        text: "Betaalbare tandtechnieken met zeer goede materialen, zoals kroon- en brugwerk en uitneembare protheses.",
      },
      {
        key: "customfit",
        name: "CustomFitLine",
        text: "Een stap verder dan de RegularLine, met de beste producten en persoonlijk maatwerk.",
      },
      {
        key: "noninvasive",
        name: "Non-invasief",
        text: "Flinterdunne porseleinen facings, in ons labo met de hand op maat gemaakt.",
      },
    ],
  },
};
