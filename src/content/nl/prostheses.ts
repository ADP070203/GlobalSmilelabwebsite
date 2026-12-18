import type { Dictionary } from "../types";

/** /uitneembare-protheses. Search term: tandprothese laten maken Lokeren.
 *  Source: the lab's page "tandprothese laten maken" (see
 *  design/lab-source-copy.md), without its result and pain claims. */
export const prostheses: Pick<Dictionary, "prostheses"> = {
  prostheses: {
    serviceType: "Uitneembare protheses",
    hero: {
      title: "Uitneembare protheses: een tandprothese laten maken in Lokeren.",
      lead: "Global Smile vervaardigt uitneembare protheses in het eigen labo in Lokeren. Dat doen we met een combinatie van handwerk en de nieuwste technologieën.",
    },
    rows: [
      {
        title: "Volledige en gedeeltelijke protheses",
        text: [
          "Een uitneembare prothese vervangt ontbrekende tanden en kan door de drager zelf worden uitgenomen en gereinigd. Een volledige prothese vervangt alle tanden van een kaak en rust op het tandvlees. Een gedeeltelijke prothese vervangt enkele tanden en vindt houvast aan de tanden die er nog staan.",
          "Uitneembare protheses horen bij onze RegularLine: betaalbare tandtechnieken met zeer goede materialen. Wie een stap verder wil, kiest voor de CustomFitLine, met de beste producten en persoonlijk maatwerk.",
        ],
        after: [
          "Welke uitvoeringen en materialen wij voor uw patiënt kunnen maken, bespreken we graag per geval: [neem contact op](contact).",
        ],
      },
      {
        title: "Voor de tandarts: van afdruk tot prothese",
        text: [
          "Een prothese ontstaat in overleg tussen praktijk en labo, in meerdere stappen. Hoeveel tussenstappen nodig zijn, hangt af van het geval.",
        ],
        steps: [
          {
            title: "Afdrukken",
            text: "De tandarts neemt afdrukken van de kaken. Het labo giet daar werkmodellen van.",
          },
          {
            title: "Beetbepaling",
            text: "De tandarts legt vast hoe boven- en onderkaak op elkaar staan, en kiest met de patiënt vorm en kleur van de tanden.",
          },
          {
            title: "Passen in was",
            text: "Het labo stelt de tanden op in was. In de praktijk wordt gecontroleerd of de beet, de stand en het uitzicht kloppen.",
          },
          {
            title: "Afwerking en plaatsing",
            text: "Na de goedkeuring werkt het labo de prothese af. De tandarts plaatst ze en volgt de patiënt verder op.",
          },
        ],
        after: [
          "Nauwkeurige afdrukken maken het verschil. Onze eigen [Dental Putty en Light Body](products) zijn onder meer bedoeld voor afdrukken voor protheses. De algemene afspraken tussen praktijk en labo staan bij onze [werkwijze](process).",
        ],
      },
      {
        title: "Herstellen of aanpassen",
        text: [
          "Een prothese wordt dagelijks gebruikt en de kaak verandert met de jaren. Een breuk, een tand die loskomt of een prothese die losser gaat zitten: het komt voor. Bel of mail ons en we zeggen u wat wij kunnen doen.",
        ],
      },
      {
        title: "Voor patiënten: een tandprothese laten maken",
        text: [
          "Wilt u in de buurt van Lokeren een tandprothese laten maken? Een prothese wordt altijd op maat gemaakt, op basis van afdrukken van uw mond, en het maken ervan gebeurt in een tandtechnisch labo zoals het onze.",
          "Een nieuwe prothese vraagt wat gewenning bij het spreken en het eten. Reinig ze elke dag en laat de pasvorm regelmatig nakijken, want uw kaak blijft veranderen.",
          "Global Smile werkt uitsluitend op afspraak. [Neem contact op](contact) of bespreek het met uw tandarts, dan bekijken we samen de volgende stap.",
        ],
      },
    ],
  },
};
