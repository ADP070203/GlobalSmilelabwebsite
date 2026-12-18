import type { Dictionary } from "../types";

/** /en/crowns-and-bridges. */
export const crowns: Pick<Dictionary, "crowns"> = {
  crowns: {
    serviceType: "Crown and bridge work",
    hero: {
      title: "Crown and bridge work from our lab in Lokeren",
      lead: "Global Smile makes crown and bridge work to the dentist's order. Every crown or bridge is designed digitally and finished by hand, in the RegularLine or the CustomFitLine.",
    },
    imageAlt:
      "Screenshot from the design software: a bridge, in yellow, designed on a digital model of the jaw.",
    imageCaption: "A bridge in the lab's design software.",
    rows: [
      {
        title: "What is crown and bridge work?",
        text: [
          "A crown is a cap that fully covers a damaged or weakened tooth and restores its shape and function. A bridge replaces one or more missing teeth and is supported by the neighbouring teeth or by implants.",
          "Both are fixed work: the dentist fixes the piece in place and the patient does not take it out. The dentist makes the diagnosis, prepares the tooth and places the crown or bridge. The lab makes the piece itself, from the scan or impression and the dentist's order.",
        ],
      },
    ],
    steps: {
      title: "From scan or impression to crown",
      lead: "This is how a crown is made in our lab, in five steps. A bridge follows the same route.",
      items: [
        {
          title: "Scan or impression",
          text: "Every crown starts with a digital scan or an impression from the dentist, together with the bite registration and the tooth shade.",
        },
        {
          title: "Design",
          text: "On screen we design the crown, down to a fraction of a millimetre: the margin, the contact points with the neighbouring teeth and the contact with the opposing teeth.",
        },
        {
          title: "Milling",
          text: "The designed shape is milled from a block of ceramic.",
        },
        {
          title: "Finishing",
          text: "Then we finish the crown by hand, so that colour and gloss match the teeth beside it.",
        },
        {
          title: "Fitting",
          text: "Finally we fit the crown on the model. Only then does it leave for the practice.",
        },
      ],
      after:
        "More about orders, appointments and delivery is on the page about [how we work](process).",
    },
    more: [
      {
        title: "RegularLine or CustomFitLine",
        text: [
          "With our RegularLine we offer affordable dental techniques with very good materials. Crown and bridge work is part of it.",
          "With the CustomFitLine we go a step further than the RegularLine. Here we use the best products and personal custom work to achieve the finest result. You state the line you want on the order.",
        ],
      },
      {
        title: "Why fit matters",
        text: [
          "A crown that fits well closes neatly on the preparation margin, touches the neighbouring teeth in the right place and sits correctly in the bite. That saves adjusting at the chair and a second appointment for the patient.",
          "That fit starts with the information the lab receives. A sharp impression or scan with a clearly visible preparation margin lets the technician design the margin of the crown accurately. For the conventional impression Global Smile has its own material: [Dental Putty and Light Body](products), intended for the two-phase impression technique.",
        ],
      },
      {
        title: "What belongs with an order",
        text: ["An order for crown and bridge work usually includes:"],
        list: [
          "A digital scan or an impression of both jaws",
          "A bite registration",
          "The tooth shade, preferably with a photograph",
          "The line you want: RegularLine or CustomFitLine",
          "The date on which you see the patient again",
        ],
        after: [
          "Ask about our materials, the scan files we accept and our delivery times: [get in touch](contact) and we will look at it together.",
        ],
      },
    ],
  },
};
