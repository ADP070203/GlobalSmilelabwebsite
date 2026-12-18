import type { Dictionary } from "../types";

/** /en/contact. */
export const contact: Pick<Dictionary, "contact" | "contactPage"> = {
  contactPage: {
    rows: [
      {
        title: "For dentists",
        text: [
          "Would you like to discuss a case or get to know our lab? Call or email us. How we work together is set out under [how we work](process). An overview of what we make is on the page about [the lab](lab).",
        ],
      },
      {
        title: "For patients",
        text: [
          "Do you have a question about a [denture](prostheses), about [veneers](facings) or about blue®m oral care? Feel free to get in touch. We work by appointment only.",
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
    title: "Questions? Feel free to ask.",
    support:
      "Are you interested in one of our methods or products, or would you like to make an appointment?",
    address: "Address",
    maps: "Open in maps",
    facebook: "Global Smile on Facebook",
    hours: "Hours",
    appointment: "We work by appointment only.",
    days: ["Monday–Friday"],
    rangeSpoken: ["9 am to 6 pm"],
  },
};
