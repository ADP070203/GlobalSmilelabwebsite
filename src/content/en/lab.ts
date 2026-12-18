import type { Dictionary } from "../types";

/** /en/lab. */
export const lab: Pick<Dictionary, "lab" | "labPage"> = {
  labPage: {
    hero: {
      title: "Global Smile, dental lab in Lokeren, East Flanders",
      lead: "Global Smile is a dental lab in East Flanders with more than 20 years of experience in dental technology. We work to the order of dental practices and make every piece in our own lab in Lokeren.",
    },
    rows: [
      {
        title: "Digital design, finishing by hand",
        text: [
          "With us a piece of work starts with a digital scan or an impression from the dentist. On screen we design the shape to a fraction of a millimetre, and a crown is then milled from a block of ceramic.",
          "A crown, a denture or a veneer has to fit one mouth, next to one person's own teeth. That is why we finish every piece by hand and fit it on the model before it goes to the practice. The lab's own description of that combination is ‘high technology and pure craftsmanship’.",
        ],
        after: [
          "We will gladly explain which equipment and materials we use for your indication: [ask us](contact).",
        ],
      },
      {
        title: "What we make",
        text: [
          "You can come to us for four kinds of work. Each has its own page with an explanation for the dentist.",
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
          "You will find us in Lokeren, in the Waasland region. The address is Mosten 13c, 9160 Lokeren. We work by appointment only, Monday to Friday from 9 am to 6 pm.",
          "If your practice does not work with us yet, call or email for an introduction. We will then also discuss how impressions, scans and finished work travel between your practice and our lab.",
        ],
      },
      {
        title: "Products and vacancies",
        text: [
          "Besides the technical work, Global Smile has its own impression material, Dental Putty and Light Body, and supplies blue®m oral care. Everything is listed with its price under [products](products).",
          "Global Smile is also looking for a dentist and a dental hygienist for mobile dental care in nursing homes. The two [vacancies](jobs) have their own page.",
        ],
      },
    ],
  },
  lab: {
    title: "RegularLine, CustomFitLine and non-invasive",
    intro:
      "For each case you choose between two lines, the RegularLine and the CustomFitLine. The lab also makes non-invasive veneers.",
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
