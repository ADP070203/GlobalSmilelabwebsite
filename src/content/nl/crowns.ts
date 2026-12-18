import type { Dictionary } from "../types";

/** /kronen-en-bruggen. Search term: kroon- en brugwerk labo. */
export const crowns: Pick<Dictionary, "crowns"> = {
  crowns: {
    serviceType: "Kroon- en brugwerk",
    hero: {
      title: "Kroon- en brugwerk uit ons labo in Lokeren",
      lead: "Global Smile maakt kroon- en brugwerk in opdracht van de tandarts. Elke kroon of brug wordt digitaal ontworpen en met de hand afgewerkt, in de RegularLine of de CustomFitLine.",
    },
    imageAlt:
      "Schermbeeld uit de ontwerpsoftware: een brug, in het geel, ontworpen op een digitaal model van de kaak.",
    imageCaption: "Een brug in de ontwerpsoftware van het labo.",
    rows: [
      {
        title: "Wat is kroon- en brugwerk?",
        text: [
          "Een kroon is een kap die een beschadigde of verzwakte tand volledig bedekt en haar vorm en functie herstelt. Een brug vervangt één of meer ontbrekende tanden en steunt daarvoor op de buurtanden of op implantaten.",
          "Beide zijn vast werk: de tandarts bevestigt het werkstuk en de patiënt neemt het niet uit. De tandarts stelt de indicatie, prepareert de tand en plaatst de kroon of brug. Het labo maakt het werkstuk zelf, op basis van de scan of afdruk en de opdracht van de tandarts.",
        ],
      },
    ],
    steps: {
      title: "Van scan of afdruk tot kroon",
      lead: "Zo ontstaat een kroon in ons labo, in vijf stappen. Een brug volgt dezelfde weg.",
      items: [
        {
          title: "Scan of afdruk",
          text: "Elke kroon begint met een digitale scan of een afdruk van de tandarts, samen met de beetregistratie en de tandkleur.",
        },
        {
          title: "Ontwerp",
          text: "Op het scherm ontwerpen we de kroon, tot op een fractie van een millimeter: de rand, de contactpunten met de buurtanden en het contact met de tegenoverliggende tanden.",
        },
        {
          title: "Frezen",
          text: "De ontworpen vorm wordt uit een blok keramiek gefreesd.",
        },
        {
          title: "Afwerking",
          text: "Daarna werken we de kroon met de hand af, zodat kleur en glans aansluiten bij de tanden ernaast.",
        },
        {
          title: "Passen",
          text: "Tot slot passen we de kroon op het model. Pas dan vertrekt ze naar de praktijk.",
        },
      ],
      after:
        "Meer over opdrachten, afspraken en levering leest u bij onze [werkwijze](process).",
    },
    more: [
      {
        title: "RegularLine of CustomFitLine",
        text: [
          "Met onze RegularLine bieden we betaalbare tandtechnieken aan met zeer goede materialen. Kroon- en brugwerk maakt daar deel van uit.",
          "Met de CustomFitLine gaan we een stap verder dan de RegularLine. Hierbij maken we gebruik van de beste producten en persoonlijk maatwerk om het fijnste resultaat te verkrijgen. U geeft bij de opdracht aan welke lijn u wenst.",
        ],
      },
      {
        title: "Waarom pasvorm telt",
        text: [
          "Een kroon die goed past, sluit netjes aan op de preparatierand, raakt de buurtanden op de juiste plaats en staat goed in de beet. Dat scheelt inslijpen aan de stoel en een tweede afspraak voor de patiënt.",
          "Die pasvorm begint bij de informatie die het labo krijgt. Op een scherpe afdruk of scan met een duidelijk zichtbare preparatierand kan de technicus de rand van de kroon nauwkeurig ontwerpen. Voor de klassieke afdruk heeft Global Smile eigen afdrukmateriaal: [Dental Putty en Light Body](products), bedoeld voor de tweefasen afdruktechniek.",
        ],
      },
      {
        title: "Wat bij een opdracht hoort",
        text: ["Bij een opdracht voor kroon- en brugwerk hoort doorgaans:"],
        list: [
          "Een digitale scan of een afdruk van beide kaken",
          "Een beetregistratie",
          "De tandkleur, liefst met een foto erbij",
          "De gewenste lijn: RegularLine of CustomFitLine",
          "De datum waarop u de patiënt terugziet",
        ],
        after: [
          "Vraag naar onze materialen, de scanbestanden die we aanvaarden en onze levertermijnen: [neem contact op](contact) en we bekijken het samen.",
        ],
      },
    ],
  },
};
