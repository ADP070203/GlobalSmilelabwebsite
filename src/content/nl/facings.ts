import type { Dictionary } from "../types";

/** /facings. Search term: facings non-invasief.
 *  Deliberately NOT carried over from the source: "volledig pijnloos" and
 *  "spectaculaire resultaten". */
export const facings: Pick<Dictionary, "facings" | "noninvasive"> = {
  facings: {
    serviceType: "Non-invasieve facings",
    hero: {
      title: "Facings, non-invasief en met de hand gemaakt",
      lead: "Global Smile maakt non-invasieve facings in het eigen labo in Lokeren. De tandarts stelt de indicatie en plaatst ze; het labo maakt elke facing met de hand, op een afdruk of scan van het gebit.",
    },
    rows: [
      {
        title: "Wat zijn facings?",
        text: [
          "Een facing, ook facet of veneer genoemd, is een dun schildje van porselein dat op de voorzijde van een tand wordt gekleefd. Tandartsen gebruiken facings om de vorm, de kleur of de stand van voortanden bij te werken: een afgebroken hoekje, een spleetje, een verkleurde of afgesleten tand.",
          "Porselein laat licht door zoals tandglazuur dat doet. Samen met de geringe dikte van de kapjes zorgt dat voor een natuurlijk uitzicht.",
        ],
      },
      {
        title: "Voor de tandarts",
        text: [
          "U bezorgt ons een afdruk of scan, foto's van de uitgangssituatie en de gewenste kleur en vorm. Hoe duidelijker die informatie, hoe dichter het eerste resultaat bij de verwachting van uw patiënt ligt. Omdat elke facing apart met de hand wordt gemaakt, kunnen vorm en kleur per tand worden afgestemd.",
          "Niet elk gebit leent zich voor de non-invasieve methode. De stand van de tanden, de beet en de wens van de patiënt bepalen of het kan. Twijfelt u over een geval, leg het ons dan voor de behandeling voor. Wij zeggen u wat technisch haalbaar is.",
        ],
        after: [
          "Voor een tand die sterker beschadigd is, maken we [kroon- en brugwerk](crowns). Hoe een opdracht verloopt, leest u bij onze [werkwijze](process).",
        ],
      },
      {
        title: "Voor patiënten",
        text: [
          "Facings worden door een tandarts geplaatst. Hij of zij onderzoekt uw tanden en beslist of facings voor u een goede keuze zijn. Het labo maakt de kapjes daarna op maat van uw gebit.",
          "Heeft u interesse in deze methode, bespreek het dan met uw tandarts of [neem contact met ons op](contact). Wij werken uitsluitend op afspraak.",
        ],
      },
    ],
  },
  noninvasive: {
    title: "Wat non-invasief betekent",
    text: [
      "Non-invasief betekent: geen schade toebrengen. Bij deze methode wordt er niet geboord in gezonde tanden.",
      "De tandarts bevestigt flinterdunne porseleinen kapjes, zo dun als papier, op de bestaande tanden. Die kapjes worden bij Global Smile in huis gemaakt. Vergelijk het met een kleermaker: alles wordt met de hand op maat gemaakt.",
    ],
    pairLegend: "Kies een voorbeeld",
    pairs: [
      {
        key: "facings",
        label: "Facings",
        beforeAlt:
          "Voor: close-up van een glimlach met een afgebroken rand aan een voortand.",
        afterAlt:
          "Na: dezelfde glimlach met facings; de voortanden hebben een gave, rechte rand.",
      },
      {
        key: "smile",
        label: "Glimlach",
        beforeAlt: "Voor: een glimlach met donkerder, verkleurde tanden.",
        afterAlt: "Na: dezelfde glimlach met lichtere, gelijkmatige tanden.",
      },
    ],
    before: "Voor",
    after: "Na",
    source: "Voor- en nafoto's zoals gepubliceerd door het labo.",
  },
};
