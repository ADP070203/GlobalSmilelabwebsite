import type { Dictionary } from "../types";

/** /en/contact. */
export const contact: Pick<Dictionary, "contact" | "contactPage"> = {
  contactPage: {
    rows: [
      {
        title: "For dentists",
        text: [
          "Call or email us to discuss a case or to get to know the lab. How we work together is set out under [how we work](process). An overview of what we make is on the page about [the lab](lab).",
        ],
      },
      {
        title: "For patients",
        text: [
          "You can come to us with a question about a [denture](prostheses), about [veneers](facings) or about blue®m oral care. The dental laboratory work itself goes through your dentist.",
        ],
      },
      {
        title: "Orders",
        text: [
          "You order Dental Putty, Light Body and blue®m by email. Prices and shipping costs are listed under [products](products).",
        ],
      },
    ],
  },
  contact: {
    title: "Contact Global Smile in Lokeren",
    support:
      "Call or email about a case, a question about our products or an appointment.",
    address: "Address",
    maps: "Open in maps",
    facebook: "Global Smile on Facebook",
    hours: "Hours",
    appointment: "We work by appointment only.",
    days: ["Monday–Friday"],
    rangeSpoken: ["9 am to 6 pm"],
  },
};
