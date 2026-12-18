import type { Dictionary } from "../types";

/** /mondbeschermers-en-splints. Search terms: mondbeschermer op maat,
 *  opbeetplaat labo. The lab's old site has no page on this; the owner
 *  confirmed the service. The explanations are general; everything specific
 *  to the lab is an open question in design/lab-questions.md. */
export const guards: Pick<Dictionary, "guards"> = {
  guards: {
    serviceType: "Mondbeschermers en splints",
    hero: {
      title: "Mond\u00ADbeschermers en splints op maat.",
      lead: "Een mondbeschermer op maat voor de sporter, een opbeetplaat voor wie knarst of klemt: het labo van Global Smile maakt beide in opdracht van de tandarts, op een model van het gebit.",
    },
    rows: [
      {
        title: "Sportmondbeschermer of opbeetplaat: het verschil",
        text: [
          "Een sportmondbeschermer, vaak sportbitje genoemd, is een veerkrachtige beschermer die tijdens het sporten over de tanden wordt gedragen. Hij vangt een slag of een val op en verdeelt de kracht, zodat tanden, lippen en kaak beter beschermd zijn.",
          "Een opbeetplaat of splint is iets anders. Het is een dunne, harde plaat die de patiënt meestal 's nachts draagt, op voorschrift van de tandarts. De plaat beschermt de tanden tegen slijtage door knarsen of klemmen. Ze wordt daarom ook nachtbeugel genoemd.",
        ],
      },
      {
        title: "Waarom een mondbeschermer op maat?",
        text: [
          "Een beschermer uit de sportwinkel wordt thuis in warm water gevormd. Een mondbeschermer op maat wordt in het labo gemaakt op een model van het eigen gebit. Hij sluit daardoor nauw aan, blijft op zijn plaats zonder dat de sporter de tanden op elkaar moet klemmen, en laat ademen en praten beter toe.",
          "Voor een opbeetplaat is maatwerk geen keuze maar een voorwaarde: de plaat moet precies in de beet van de patiënt passen.",
        ],
      },
    ],
    steps: {
      title: "Van afdruk tot beschermer",
      items: [
        {
          title: "Afdruk of scan",
          text: "De tandarts neemt een afdruk of scan van het gebit. Voor een splint hoort daar een beetregistratie bij.",
        },
        {
          title: "Model",
          text: "Het labo maakt een model van de tanden. Daarop krijgt de beschermer of de plaat zijn vorm.",
        },
        {
          title: "Afwerking",
          text: "De randen worden bijgewerkt en gepolijst, zodat niets drukt of schuurt.",
        },
        {
          title: "Controle in de praktijk",
          text: "De tandarts past het werkstuk bij de patiënt en kijkt bij een splint de beet na.",
        },
      ],
      after:
        "Onze eigen [Dental Putty en Light Body](products) zijn onder meer bedoeld voor afdrukken voor splints, sportbitjes en beugelbeschermers.",
    },
    more: [
      {
        title: "Voor de tandarts: wat we graag weten",
        list: [
          "Sportmondbeschermer of opbeetplaat, en voor welke kaak",
          "Bij een sportbeschermer: de sport en de leeftijd van de sporter",
          "Of de patiënt een beugel draagt of nog in de wisseling zit",
          "Bij een splint: de beetregistratie en uw voorschrift",
        ],
        after: [
          "Welke types en uitvoeringen wij maken en op welke termijn: [vraag ernaar](contact), we bekijken het samen. Hoe een opdracht verloopt, staat bij onze [werkwijze](process).",
        ],
      },
      {
        title: "Onderhoud, kort",
        text: [
          "Spoel een beschermer of opbeetplaat na het dragen af met koud water, bewaar hem droog in een doosje met verluchting en breng hem mee naar de controle bij de tandarts. Bij jonge sporters verandert het gebit: laat de pasvorm dan geregeld nakijken.",
        ],
      },
    ],
  },
};
