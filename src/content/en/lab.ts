import type { Dictionary } from "../types";

/** /en/lab. */
export const lab: Pick<Dictionary, "lab" | "labPage"> = {
  labPage: {
    hero: {
      title: "Global Smile, dental lab in Lokeren, East Flanders.",
      lead: "Global Smile is a dental lab in East Flanders with more than 20 years of experience in dental technology. In our lab, innovation, quality, flexibility and aesthetics are central.",
    },
    rows: [
      {
        title: "Digital where possible, by hand where it counts",
        text: [
          "Dental technology has changed a great deal in recent years. Scans, design software and milling machines make it possible to prepare a piece of work to a fraction of a millimetre. We work with them every day.",
          "Even so, a crown, a denture or a veneer has to fit one mouth, next to one person's own teeth. That is why every piece is finished by hand in our lab: shape, colour, gloss and detail. High technology and pure craftsmanship, as we like to put it.",
        ],
        after: [
          "Would you like to know which equipment and materials we use for your indication? [Ask us](contact) and we will gladly explain.",
        ],
      },
      {
        title: "What we make",
        text: [
          "The lab works to the order of dental practices. You can come to us for four kinds of work.",
        ],
        list: [
          "[Crown and bridge work](crowns), from a single crown to a bridge",
          "[Removable dentures](prostheses), full or partial",
          "[Non-invasive veneers](facings), made by hand in-house",
          "[Mouthguards and splints](guards), on a model of the teeth",
        ],
        after: [
          "How a case runs, from first contact to delivery, is set out on the page about [how we work](process).",
        ],
      },
      {
        title: "A dental lab in East Flanders, by appointment",
        text: [
          "You will find us in Lokeren, in the Waasland, between Ghent and Antwerp. The address is Mosten 13c, 9160 Lokeren. We work by appointment only, Monday to Friday from 9 am to 6 pm.",
          "Is your practice not working with us yet? Call or email for an introduction. We will also discuss how your impressions, scans and finished work can best travel between your practice and our lab.",
        ],
      },
      {
        title: "More than dental technology",
        text: [
          "Besides the technical work, Global Smile has its own impression material, Dental Putty and Light Body, and supplies blue®m oral care. Everything is listed with its price under [products](products).",
          "Global Smile is also looking for a dentist and a dental hygienist for mobile dental care in nursing homes. The two [vacancies](jobs) have their own page.",
        ],
      },
    ],
  },
  lab: {
    title: "Meet the Global Smile Lab.",
    intro:
      "Where high technology and pure craftsmanship come together. The lab works with two lines and also makes non-invasive veneers.",
    imageAlt:
      "The Global Smile lab: a worktop with screens and equipment, with blue cabinets along the wall.",
    cards: [
      {
        key: "regular",
        name: "RegularLine",
        text: "Affordable dental techniques with very good materials, such as crown and bridge work and removable dentures.",
      },
      {
        key: "customfit",
        name: "CustomFitLine",
        text: "A step further than the RegularLine, with the best products and personal custom work.",
      },
      {
        key: "noninvasive",
        name: "Non-invasive",
        text: "Paper-thin porcelain veneers (facings), custom-made by hand in our lab.",
      },
    ],
  },
};
