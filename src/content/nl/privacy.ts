import type { Dictionary } from "../types";

/**
 * /privacy. NEEDS THE LAB'S APPROVAL BEFORE LAUNCH.
 * Adapted from the privacy policy on the lab's current site (see
 * design/lab-source-copy.md) to what THIS site does: no contact form, no
 * cookies, no analytics; contact is by phone and email only. The text is not
 * legal advice and must be read by the lab or its adviser. Open points are in
 * design/lab-questions.md (hosting provider, company details).
 */
export const privacy: Pick<Dictionary, "privacy"> = {
  privacy: {
    hero: {
      title: "Privacyverklaring",
      lead: "Deze website verzamelt zelf geen persoonsgegevens: er is geen contactformulier, er zijn geen cookies en er is geen bezoekersstatistiek. Wij verwerken alleen de gegevens die u ons zelf bezorgt wanneer u belt of mailt.",
    },
    updated: "Laatst bijgewerkt: december 2026.",
    rows: [
      {
        title: "Wie is verantwoordelijk?",
        text: [
          "Global Smile, Mosten 13c, 9160 Lokeren, is verantwoordelijk voor de verwerking van uw persoonsgegevens. Die gegevens worden beschermd en verwerkt in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG, in het Engels GDPR).",
        ],
      },
      {
        title: "Welke gegevens verwerken wij?",
        text: [
          "Wanneer u ons belt of een e-mail stuurt, kunnen wij de volgende gegevens verwerken:",
        ],
        list: [
          "Uw naam, voornaam, e-mailadres, telefoonnummer of andere gegevens die u zelf aan Global Smile verstrekt",
          "De informatie in de communicatie die u tot ons richt, zoals een vraag, een bestelling of een sollicitatie",
        ],
      },
      {
        title: "Waarom verwerken wij deze gegevens?",
        list: [
          "Om u te informeren of uw vragen te beantwoorden, per e-mail of telefoon",
          "Om u, indien nodig, te bereiken voor de opvolging van uw dossier of bestelling",
          "Voor het verwerken van onze boekhouding",
        ],
        after: [
          "Voor deze verwerking beroepen wij ons op uw toestemming, op de noodzaak van de verwerking om onze diensten aan u te verlenen, op een wettelijke verplichting of op een gerechtvaardigd belang.",
        ],
      },
      {
        title: "Cookies, statistieken en externe links",
        text: [
          "Deze website plaatst geen cookies en gebruikt geen Google Analytics of andere bezoekersstatistiek. Er is geen contactformulier en geen nieuwsbrief.",
          "Wanneer u van taal wisselt, onthoudt uw browser kort op welke plaats van de pagina u was. Die informatie blijft op uw eigen toestel en wordt niet naar ons verstuurd.",
          "Zoals bij elke website kan de partij die de site host technische gegevens, zoals het IP-adres, tijdelijk bijhouden om de site veilig en bereikbaar te houden. De links naar Google Maps en Facebook brengen u naar websites van derden, met een eigen privacybeleid.",
        ],
      },
      {
        title: "Bewaring en toegang",
        text: [
          "Uw persoonsgegevens worden bewaard zolang als strikt noodzakelijk is om de doelen te realiseren waarvoor ze verzameld werden, in lijn met de wettelijke vereisten. Uw gegevens worden uitsluitend verwerkt voor en door Global Smile en worden niet aan derden doorgegeven, tenzij de wet ons daartoe verplicht.",
        ],
      },
      {
        title: "Beveiliging",
        text: [
          "Uw persoonsgegevens worden steeds vertrouwelijk behandeld. De website is beveiligd met een SSL-certificaat, zodat de verbinding tussen uw toestel en de site versleuteld is.",
        ],
      },
      {
        title: "Uw rechten",
        list: [
          "Recht op inzage, correctie of aanvulling van uw persoonsgegevens",
          "Recht om vergeten te worden: u kunt een deel of al uw persoonsgegevens laten schrappen",
          "Recht op gegevensoverdraagbaarheid, in bepaalde omstandigheden",
          "Recht om uw toestemming in te trekken of bezwaar te maken tegen de verwerking",
        ],
        after: [
          "Om uw rechten uit te oefenen, richt u zich schriftelijk, met bewijs van identiteit, tot [info@globalsmile.be](mail). U heeft ook het recht om klacht in te dienen bij de Gegevensbeschermingsautoriteit.",
        ],
      },
      {
        title: "Wijzigingen",
        text: [
          "Global Smile behoudt zich het recht voor om deze privacyverklaring te wijzigen, binnen de grenzen van de regelgeving over privacy en gegevensbescherming. De versie op deze pagina is de geldende versie.",
        ],
      },
    ],
    companyTitle: "Ondernemingsgegevens",
    companyContact: "Frits De Pauw",
  },
};
