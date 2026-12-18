import type { Dictionary } from "../types";

/** /en/vacancies. The vacancy texts are the lab's own English. */
export const jobs: Pick<Dictionary, "jobsPage" | "jobs"> = {
  jobsPage: {
    hero: {
      title: "Vacancies: dentist and dental hygienist for nursing homes",
      lead: "Global Smile is looking for a dentist and a dental hygienist for mobile dental care in nursing homes in the East Flanders region of Belgium.",
    },
    rows: [
      {
        title: "What is mobile dental care?",
        text: [
          "With mobile dental care, the dentist comes to the resident. For many residents of a nursing home a visit to a dental practice is a demanding journey. Dental care on site makes a check-up, a treatment or the care of a denture feasible for them.",
        ],
      },
      {
        title: "How to respond",
        text: [
          "Email [info@globalsmile.be](mail) or call [+32 52 55 03 02](tel), and say which of the two roles you are responding to. The lab can be reached Monday to Friday, from 9 am to 6 pm.",
        ],
      },
    ],
  },
  jobs: {
    title: "Two open roles",
    benefitsTitle: "Some of the many benefits",
    items: [
      {
        key: "dentist",
        role: "Dentist",
        title: "Mobile dental care for nursing homes in the East Flanders region",
        intro:
          "We are currently looking for a dentist to provide mobile dental care to residents of nursing homes. You will be relieved of administrative tasks and supported by dental assistants, so that you can focus entirely on the care of the residents.",
        benefits: [
          "Flexible working days, tailored to your schedule",
          "Convenient daytime hours, with work completed by 5:00 PM",
          "No administrative burdens",
          "Assistance from skilled dental staff",
          "Grateful residents and a high level of appreciation",
        ],
        closing: [
          "If you would first like a personal online conversation with a dentist who already works in this setting and is willing to share their experiences, let us know. We will gladly arrange a meeting, so that you can hear first-hand what the work in the nursing homes is like.",
        ],
        cta: "Respond as a dentist",
        subject: "Vacancy: mobile dentist for nursing homes",
      },
      {
        key: "hygienist",
        role: "Dental hygienist",
        title: "Mobile dental hygienist for nursing homes in the East Flanders region",
        intro:
          "We are currently looking for a dental hygienist to support the dental care of residents in nursing homes on a mobile basis.",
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
          "If you would first like a personal conversation with a dental hygienist who already works in this setting and is willing to share their experiences, let us know. We will gladly arrange a meeting, so that you can hear first-hand what the work in the nursing homes is like.",
        ],
        cta: "Respond as a dental hygienist",
        subject: "Vacancy: mobile dental hygienist for nursing homes",
      },
    ],
    shared: [
      "If one of the two roles appeals to you or you would like more information, please get in touch. We are also glad to hear of a fellow dentist who might be interested.",
    ],
  },
};
