import type { Dictionary } from "../types";

/** /contact. */
export const contact: Pick<Dictionary, "contact" | "contactPage"> = {
  contactPage: {
    rows: [
      {
        title: "Voor tandartsen",
        text: [
          "Bel of mail ons om een opdracht te bespreken of met het labo kennis te maken. Hoe een samenwerking verloopt, leest u bij onze [werkwijze](process). Een overzicht van wat we maken, vindt u op de pagina over [het labo](lab).",
        ],
      },
      {
        title: "Voor patiënten",
        text: [
          "Met een vraag over een [tandprothese](prostheses), over [facings](facings) of over de mondverzorging van blue®m kunt u bij ons terecht. Het tandtechnische werk zelf loopt via uw tandarts.",
        ],
      },
      {
        title: "Bestellingen",
        text: [
          "Dental Putty, Light Body en blue®m bestelt u per e-mail. Prijzen en verzendkosten staan bij onze [producten](products).",
        ],
      },
    ],
  },
  contact: {
    title: "Contacteer Global Smile in Lokeren",
    support:
      "Bel of mail voor een opdracht, een vraag over onze producten of een afspraak.",
    address: "Adres",
    maps: "Open in kaarten",
    facebook: "Global Smile op Facebook",
    hours: "Uren",
    appointment: "Wij werken uitsluitend op afspraak.",
    days: ["Maandag–vrijdag"],
    rangeSpoken: ["9 uur tot 18 uur"],
  },
};
