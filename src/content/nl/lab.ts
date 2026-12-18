import type { Dictionary } from "../types";

/** /labo. Search term: dentaal labo Oost-Vlaanderen. */
export const lab: Pick<Dictionary, "lab" | "labPage"> = {
  labPage: {
    hero: {
      title: "Global Smile, dentaal labo in Lokeren, Oost-Vlaanderen.",
      lead: "Global Smile is een dentaal labo in Oost-Vlaanderen met al meer dan 20 jaar ervaring op dentaal\u00ADtechnisch gebied. In ons labo staan innovatie, kwaliteit, flexibiliteit en esthetiek centraal.",
    },
    rows: [
      {
        title: "Digitaal waar het kan, met de hand waar het telt",
        text: [
          "Tandtechniek is de voorbije jaren sterk veranderd. Scans, ontwerpsoftware en freesmachines maken het mogelijk om een werkstuk tot op een fractie van een millimeter voor te bereiden. Wij werken daar elke dag mee.",
          "Toch blijft een kroon, een prothese of een facing een stuk dat in één mond moet passen, naast de eigen tanden van één persoon. Daarom wordt elk werkstuk bij ons met de hand afgewerkt: vorm, kleur, glans en detail. High-technology en pure ambacht, zoals wij het graag zeggen.",
        ],
        after: [
          "Wilt u weten met welke toestellen en materialen wij voor uw indicatie werken? [Vraag het ons](contact), we lichten het graag toe.",
        ],
      },
      {
        title: "Wat we maken",
        text: [
          "Het labo werkt in opdracht van tandartspraktijken. U kunt bij ons terecht voor vier soorten werk.",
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
          "U vindt ons in Lokeren, in het Waasland, tussen Gent en Antwerpen. Het adres is Mosten 13c, 9160 Lokeren. Wij werken uitsluitend op afspraak, van maandag tot vrijdag van 9 tot 18 uur.",
          "Werkt uw praktijk nog niet met ons samen? Bel of mail voor een kennismaking. Dan bespreken we ook hoe uw afdrukken, scans en werkstukken het vlotst tussen uw praktijk en ons labo reizen.",
        ],
      },
      {
        title: "Meer dan tandtechniek",
        text: [
          "Naast het tandtechnische werk heeft Global Smile eigen afdrukmateriaal, Dental Putty en Light Body, en verdelen we de mondverzorging van blue®m. Alles staat met prijs bij onze [producten](products).",
          "Global Smile zoekt ook een tandarts en een mondhygiëniste voor ambulante tandzorg in woonzorgcentra. De twee [vacatures](jobs) staan op een eigen pagina.",
        ],
      },
    ],
  },
  lab: {
    title: "Maak kennis met het Global Smile Labo.",
    intro:
      "Waar high-technology en pure ambacht elkaar verenigen. Het labo werkt met twee lijnen en maakt daarnaast non-invasieve facings.",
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
