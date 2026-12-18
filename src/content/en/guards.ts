import type { Dictionary } from "../types";

/** /en/mouthguards-and-splints. */
export const guards: Pick<Dictionary, "guards"> = {
  guards: {
    serviceType: "Mouthguards and splints",
    hero: {
      title: "Custom mouthguards and splints.",
      lead: "A custom mouthguard for the athlete, an occlusal splint for someone who grinds or clenches: the Global Smile lab makes both to the dentist's order, on a model of the teeth.",
    },
    rows: [
      {
        title: "Sports mouthguard or occlusal splint: the difference",
        text: [
          "A sports mouthguard is a resilient guard worn over the teeth during sport. It absorbs a blow or a fall and spreads the force, so that teeth, lips and jaw are better protected.",
          "An occlusal splint is something else. It is a thin, hard plate that the patient usually wears at night, on the dentist's prescription. The plate protects the teeth against wear from grinding or clenching, which is why it is also called a night guard.",
        ],
      },
      {
        title: "Why a custom mouthguard?",
        text: [
          "A guard from a sports shop is shaped at home in warm water. A custom mouthguard is made in the lab on a model of the wearer's own teeth. It therefore fits closely, stays in place without the athlete having to clench, and makes breathing and talking easier.",
          "For an occlusal splint, custom work is not a choice but a requirement: the plate has to fit the patient's bite exactly.",
        ],
      },
    ],
    steps: {
      title: "From impression to guard",
      items: [
        {
          title: "Impression or scan",
          text: "The dentist takes an impression or scan of the teeth. For a splint this includes a bite registration.",
        },
        {
          title: "Model",
          text: "The lab makes a model of the teeth. The guard or plate is shaped on it.",
        },
        {
          title: "Finishing",
          text: "The edges are trimmed and polished, so that nothing presses or rubs.",
        },
        {
          title: "Check in the practice",
          text: "The dentist fits the piece on the patient and, for a splint, checks the bite.",
        },
      ],
      after:
        "Our own [Dental Putty and Light Body](products) are intended, among other things, for impressions for splints, sports mouthguards and brace protectors.",
    },
    more: [
      {
        title: "For the dentist: what we like to know",
        list: [
          "Sports mouthguard or occlusal splint, and for which jaw",
          "For a sports guard: the sport and the age of the athlete",
          "Whether the patient wears braces or still has mixed dentition",
          "For a splint: the bite registration and your prescription",
        ],
        after: [
          "Which types and designs we make, and how quickly: [ask us](contact) and we will look at it together. How a case runs is on the page about [how we work](process).",
        ],
      },
      {
        title: "Care, in short",
        text: [
          "Rinse a guard or splint with cold water after wearing it, keep it dry in a ventilated case and bring it along to the check-up at the dentist. In young athletes the teeth change: have the fit checked regularly.",
        ],
      },
    ],
  },
};
