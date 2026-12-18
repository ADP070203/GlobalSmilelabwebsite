import type { Dictionary } from "../types";

/** /en/veneers. "Facings" is the word the lab uses; "veneers" is the usual
 *  British term, so both appear. */
export const facings: Pick<Dictionary, "facings" | "noninvasive"> = {
  facings: {
    serviceType: "Non-invasive veneers",
    hero: {
      title: "Non-invasive veneers, made by hand.",
      lead: "Veneers, which we call facings, are paper-thin porcelain shells that the dentist fixes onto the existing teeth. With the non-invasive method there is no drilling into healthy teeth. Global Smile makes them in its own lab.",
    },
    rows: [
      {
        title: "What are veneers?",
        text: [
          "A veneer, or facing, is a thin porcelain shell that is bonded to the front of a tooth. Dentists use veneers to improve the shape, colour or position of front teeth: a chipped corner, a small gap, a discoloured or worn tooth.",
          "Because the shells are so thin, the result is natural and aesthetic.",
        ],
      },
      {
        title: "For the dentist",
        text: [
          "The facings are made in-house at Global Smile, by hand and to measure. You send us an impression or scan, photographs of the starting situation and the shade and shape you want. The clearer that information, the closer the first result is to what your patient expects.",
          "Not every set of teeth is suited to the non-invasive method. The position of the teeth, the bite and the patient's wishes decide whether it can be done. In doubt about a case? Put it to us before treatment and we will think along about what is technically feasible.",
        ],
        after: [
          "Looking for a solution for a tooth with more damage? See our [crown and bridge work](crowns). How a case runs is on the page about [how we work](process).",
        ],
      },
      {
        title: "For patients",
        text: [
          "Veneers are placed by a dentist, who examines your teeth and decides whether veneers are a good choice for you. The lab then makes the shells to fit your teeth.",
          "Interested in this method? Talk to your dentist or [get in touch with us](contact). We work by appointment only.",
        ],
      },
    ],
  },
  noninvasive: {
    title: "Non-invasive.",
    text: [
      "Non-invasive means: causing no damage. If you choose this option, there is no drilling into healthy teeth.",
      "The dentist fixes paper-thin porcelain caps onto the existing teeth. These caps, the facings, are made in-house at Global Smile. Think of it as going to a tailor: everything is made to measure by hand.",
    ],
    pairLegend: "Choose an example",
    pairs: [
      {
        key: "facings",
        label: "Facings",
        beforeAlt: "Before: close-up of a smile with a chipped edge on a front tooth.",
        afterAlt:
          "After: the same smile with facings; the front teeth have an even, straight edge.",
      },
      {
        key: "smile",
        label: "Smile",
        beforeAlt: "Before: a smile with darker, discoloured teeth.",
        afterAlt: "After: the same smile with lighter, even teeth.",
      },
    ],
    before: "Before",
    after: "After",
    source: "Before and after photographs as published by the lab.",
  },
};
