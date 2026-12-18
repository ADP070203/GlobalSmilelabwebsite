import type { Dictionary } from "../types";

/** /en/vacancies. The vacancy texts are the lab's own English. */
export const jobs: Pick<Dictionary, "jobsPage" | "jobs"> = {
  jobsPage: {
    hero: {
      title: "Vacancies: dentist and dental hygienist for nursing homes.",
      lead: "Global Smile is looking for a dentist and a dental hygienist for mobile dental care in nursing homes in the East Flanders region of Belgium.",
    },
    rows: [
      {
        title: "What is mobile dental care?",
        text: [
          "With mobile dental care, the care comes to the resident instead of the other way round. For many residents of a nursing home a visit to a dental practice is a demanding journey. Dental care on site makes a check-up, a treatment or the care of a denture feasible for them.",
        ],
      },
      {
        title: "How to respond",
        text: [
          "Does one of the two roles appeal to you? Email [info@globalsmile.be](mail) or call [+32 52 55 03 02](tel). We will gladly tell you more and put you in touch with a colleague who already works in the nursing homes.",
        ],
      },
    ],
  },
  jobs: {
    title: "Two open roles.",
    benefitsTitle: "Some of the many benefits",
    items: [
      {
        key: "dentist",
        role: "Dentist",
        title: "Mobile dental care for nursing homes in the East Flanders region",
        intro:
          "We are currently looking for a dentist to provide mobile dental care to residents of nursing homes. This is a unique opportunity where you’ll be relieved of administrative tasks and supported by dental assistants, allowing you to focus entirely on delivering high-quality care.",
        benefits: [
          "Flexible working days, tailored to your schedule",
          "Convenient daytime hours, with work completed by 5:00 PM",
          "No administrative burdens",
          "Assistance from skilled dental staff",
          "Grateful residents and a high level of appreciation",
        ],
        closing: [
          "If you would like to have a personal online conversation with a dentist who is already working in this setting and willing to share their experiences, don’t hesitate to contact us. We will gladly arrange a meeting so you can hear firsthand how this unique opportunity could enrich your professional life.",
        ],
        cta: "Respond as a dentist",
        subject: "Vacancy: mobile dentist for nursing homes",
      },
      {
        key: "hygienist",
        role: "Dental hygienist",
        title: "Mobile dental hygienist for nursing homes in the East Flanders region",
        intro:
          "We are currently seeking a dental hygienist to support the dental care of residents in nursing homes on a mobile basis. This is a unique opportunity to contribute to meaningful care within nursing homes.",
        benefits: [
          "Flexible working days tailored to your schedule",
          "Convenient daytime hours, with work completed by 5:00 PM",
          "Support from experienced assistants",
          "Grateful residents and a high level of appreciation",
        ],
        // TO CONFIRM WITH THE LAB: the extracted English source breaks off
        // after "don't hesitate"; the rest of this paragraph is completed
        // from the matching sentence in the dentist vacancy.
        closing: [
          "If you would like to have a personal conversation with a dental hygienist who is already working in this setting and willing to share their experiences, don’t hesitate to contact us. We will gladly arrange a meeting so you can hear firsthand how this unique opportunity could enrich your professional life.",
        ],
        cta: "Respond as a dental hygienist",
        subject: "Vacancy: mobile dental hygienist for nursing homes",
      },
    ],
    shared: [
      "If this opportunity appeals to you, sparks your interest, or you simply want more information, feel free to reach out to us. Additionally, we welcome recommendations of fellow dentists who might be interested in this role.",
    ],
  },
};
