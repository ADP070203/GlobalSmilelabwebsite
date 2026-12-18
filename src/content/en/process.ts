import type { Dictionary } from "../types";

/** /en/how-we-work. */
export const process: Pick<Dictionary, "process"> = {
  process: {
    hero: {
      title: "Working with our dental laboratory",
      lead: "This is how a case runs at Global Smile in Lokeren, from first contact to finished work. We work by appointment, Monday to Friday from 9 am to 6 pm, and can be reached by phone and email.",
    },
    rows: [],
    steps: {
      title: "A case in five steps",
      items: [
        {
          title: "Introduction",
          text: "You [call or email](contact) us. We first discuss what your practice needs and how we arrange things in practical terms.",
        },
        {
          title: "Order with scan or impression",
          text: "You send us a digital scan or an impression, together with the order: the type of work, the shade, the line you want and the date of your next appointment with the patient.",
        },
        {
          title: "Design and making",
          text: "We design the piece and make it in our own lab. If anything about the impression or the order is unclear, you hear from us before we continue.",
        },
        {
          title: "Finishing and checking",
          text: "Every piece is finished by hand and fitted on the model before it leaves the lab.",
        },
        {
          title: "Back to the practice",
          text: "The work goes to your practice. If anything needs adjusting after the try-in with the patient, you let us know.",
        },
      ],
    },
    more: [
      {
        title: "A good order saves time",
        text: [
          "Most questions between practice and lab are about information that was missing. A complete order states the type of work, the teeth involved, the shade, the line you want and the date by which you need the work. Photographs help with aesthetic work such as [veneers](facings).",
          "The impression or scan itself matters just as much. For the conventional impression Global Smile has its own material: [Dental Putty and Light Body](products).",
        ],
      },
      {
        title: "RegularLine and CustomFitLine",
        text: [
          "With our RegularLine we offer affordable dental techniques with very good materials, such as [crown and bridge work](crowns) and [removable dentures](prostheses). With the CustomFitLine we go a step further, with the best products and personal custom work. You choose for each case.",
        ],
      },
    ],
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "How do I start working with the lab?",
          a: "Call +32 52 55 03 02 or email info@globalsmile.be. We work by appointment only, Monday to Friday from 9 am to 6 pm.",
        },
        {
          q: "What does Global Smile make?",
          a: "[Crown and bridge work](crowns), [removable dentures](prostheses), [non-invasive veneers](facings) and [mouthguards and splints](guards).",
        },
        {
          q: "Does the lab work with digital scans or with impressions?",
          a: "With both: a piece of work starts with a digital scan or an impression from the dentist. Ask us which scan files we accept and we will check it for your scanner.",
        },
        {
          q: "What are the delivery times?",
          a: "That depends on the work and the line you choose. Ask about the turnaround when you place your order and state the date of your appointment with the patient.",
        },
        {
          q: "What is the difference between RegularLine and CustomFitLine?",
          a: "The RegularLine stands for affordable dental techniques with very good materials. The CustomFitLine goes a step further, with the best products and personal custom work.",
        },
        {
          q: "Can I come to Global Smile as a patient?",
          a: "Dental laboratory work goes through a dentist. If you have a question about a denture, veneers or our products, feel free to [contact](contact) us. We work by appointment only.",
        },
        {
          q: "Does the lab also sell impression material?",
          a: "Yes. You order Dental Putty and Light Body by email. Prices and shipping costs are listed under [products](products).",
        },
      ],
    },
  },
};
