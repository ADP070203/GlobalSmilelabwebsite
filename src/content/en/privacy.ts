import type { Dictionary } from "../types";

/**
 * /en/privacy. NEEDS THE LAB'S APPROVAL BEFORE LAUNCH.
 * English version of ../nl/privacy.ts; see the note there.
 */
export const privacy: Pick<Dictionary, "privacy"> = {
  privacy: {
    hero: {
      title: "Privacy notice",
      lead: "This website does not collect personal data itself: there is no contact form, there are no cookies and there are no visitor statistics. We only process the data you give us yourself when you call or email.",
    },
    updated: "Last updated: December 2026.",
    rows: [
      {
        title: "Who is responsible?",
        text: [
          "Global Smile, Mosten 13c, 9160 Lokeren, Belgium, is responsible for processing your personal data. The data are protected and processed in accordance with the General Data Protection Regulation (GDPR).",
        ],
      },
      {
        title: "Which data do we process?",
        text: ["When you call us or send an email, we may process the following data:"],
        list: [
          "Your surname, first name, email address, telephone number or other data that you provide to Global Smile yourself",
          "The information in the communication you address to us, such as a question, an order or a job application",
        ],
      },
      {
        title: "Why do we process these data?",
        list: [
          "To inform you or answer your questions, by email or telephone",
          "To reach you, where needed, to follow up your file or order",
          "To keep our accounts",
        ],
        after: [
          "For this processing we rely on your consent, on the need for the processing in order to provide our services to you, on a legal obligation or on a legitimate interest.",
        ],
      },
      {
        title: "Cookies, statistics and external links",
        text: [
          "This website places no cookies and uses no Google Analytics or other visitor statistics. There is no contact form and no newsletter.",
          "When you switch language, your browser briefly remembers where on the page you were. That information stays on your own device and is not sent to us.",
          "As with any website, the party that hosts the site may temporarily keep technical data, such as the IP address, to keep the site secure and available. The links to Google Maps and Facebook take you to third-party websites with their own privacy policies.",
        ],
      },
      {
        title: "Retention and access",
        text: [
          "Your personal data are kept for as long as strictly necessary to achieve the purposes for which they were collected, in line with legal requirements. Your data are processed only for and by Global Smile and are not passed on to third parties, unless the law obliges us to do so.",
        ],
      },
      {
        title: "Security",
        text: [
          "Your personal data are always treated confidentially. The website is secured with an SSL certificate, so the connection between your device and the site is encrypted.",
        ],
      },
      {
        title: "Your rights",
        list: [
          "The right to access, correct or complete your personal data",
          "The right to be forgotten: you can have some or all of your personal data erased",
          "The right to data portability, in certain circumstances",
          "The right to withdraw your consent or to object to the processing",
        ],
        after: [
          "To exercise your rights, write to [info@globalsmile.be](mail), with proof of identity. You also have the right to lodge a complaint with the Belgian Data Protection Authority.",
        ],
      },
      {
        title: "Changes",
        text: [
          "Global Smile reserves the right to change this privacy notice, within the limits of the rules on privacy and data protection. The version on this page is the one that applies.",
        ],
      },
    ],
    companyTitle: "Company details",
    companyContact: "Frits De Pauw",
  },
};
