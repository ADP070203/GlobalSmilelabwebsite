import type { Dictionary } from "../types";

/** /facings. Search term: facings non-invasief.
 *  Deliberately NOT carried over from the source: "volledig pijnloos" and
 *  "spectaculaire resultaten". */
export const facings: Pick<Dictionary, "facings" | "noninvasive"> = {
  facings: {
    serviceType: "Non-invasieve facings",
    hero: {
      title: "Facings, non-invasief en met de hand gemaakt.",
      lead: "Facings zijn flinterdunne porseleinen kapjes die de tandarts op de bestaande tanden bevestigt. Bij de non-invasieve methode wordt er niet geboord in gezonde tanden. Global Smile maakt ze in het eigen labo.",
    },
    rows: [
      {
        title: "Wat zijn facings?",
        text: [
          "Een facing, ook facet of veneer genoemd, is een dun schildje van porselein dat op de voorzijde van een tand wordt gekleefd. Tandartsen gebruiken facings om de vorm, de kleur of de stand van voortanden bij te werken: een afgebroken hoekje, een spleetje, een verkleurde of afgesleten tand.",
          "Doordat de kapjes zo dun zijn, krijgt u een natuurlijk en esthetisch resultaat.",
        ],
      },
      {
        title: "Voor de tandarts",
        text: [
          "De facings worden bij Global Smile in huis vervaardigd, met de hand en op maat. U bezorgt ons een afdruk of scan, foto's van de uitgangssituatie en de gewenste kleur en vorm. Hoe duidelijker die informatie, hoe dichter het eerste resultaat bij de verwachting van uw patiënt ligt.",
          "Niet elk gebit leent zich voor de non-invasieve methode. De stand van de tanden, de beet en de wens van de patiënt bepalen of het kan. Twijfelt u over een geval? Leg het ons voor de behandeling voor, dan denken we mee over wat technisch haalbaar is.",
        ],
        after: [
          "Zoekt u een oplossing voor een tand die sterker beschadigd is? Bekijk dan ons [kroon- en brugwerk](crowns). Hoe een opdracht verloopt, leest u bij onze [werkwijze](process).",
        ],
      },
      {
        title: "Voor patiënten",
        text: [
          "Facings worden door een tandarts geplaatst. Hij of zij onderzoekt uw tanden en beslist of facings voor u een goede keuze zijn. Het labo maakt de kapjes daarna op maat van uw gebit.",
          "Heeft u interesse in deze methode? Bespreek het met uw tandarts of [neem contact met ons op](contact). Wij werken uitsluitend op afspraak.",
        ],
      },
    ],
  },
  noninvasive: {
    title: "Non-invasief.",
    text: [
      "Non-invasief betekent: geen schade toebrengen. Wie voor deze optie kiest, laat niet boren in gezonde tanden.",
      "De tandarts bevestigt flinterdunne porseleinen kapjes, zo dun als papier, op de bestaande tanden. Deze kapjes, de facings, worden bij Global Smile inhouse vervaardigd. Zie het als bij een tailor gaan: alles wordt met de hand op maat gemaakt.",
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
