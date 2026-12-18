import type { Dictionary } from "../types";

/** /contact. */
export const contact: Pick<Dictionary, "contact" | "contactPage"> = {
  contactPage: {
    rows: [
      {
        title: "Voor tandartsen",
        text: [
          "Wilt u een opdracht bespreken of met ons labo kennismaken? Bel of mail ons. Hoe een samenwerking verloopt, leest u bij onze [werkwijze](process). Een overzicht van wat we maken, vindt u op de pagina over [het labo](lab).",
        ],
      },
      {
        title: "Voor patiënten",
        text: [
          "Heeft u een vraag over een [tandprothese](prostheses), over [facings](facings) of over de mondverzorging van blue®m? Neem gerust contact op. Wij werken uitsluitend op afspraak.",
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
    title: "Vragen? Stel ze gerust.",
    support:
      "Heeft u interesse in één van onze methodes, producten of wilt u graag een afspraak maken?",
    address: "Adres",
    maps: "Open in kaarten",
    facebook: "Global Smile op Facebook",
    hours: "Uren",
    appointment: "Wij werken uitsluitend op afspraak.",
    days: ["Maandag–vrijdag"],
    rangeSpoken: ["9 uur tot 18 uur"],
  },
};
