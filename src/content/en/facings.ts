import type { Dictionary } from "../types";

/** /en/veneers. "Facings" is the word the lab uses; "veneers" is the usual
 *  British term, so both appear. */
export const facings: Pick<Dictionary, "facings" | "noninvasive"> = {
  facings: {
    serviceType: "Non-invasive veneers",
    hero: {
      title: "Non-invasive veneers, made by hand",
      lead: "Global Smile makes non-invasive veneers, which we call facings, in its own lab in Lokeren. The dentist makes the diagnosis and places them; the lab makes each veneer by hand, from an impression or scan of the teeth.",
    },
    rows: [
      {
        title: "What are veneers?",
        text: [
          "A veneer, or facing, is a thin porcelain shell that is bonded to the front of a tooth. Dentists use veneers to improve the shape, colour or position of front teeth: a chipped corner, a small gap, a discoloured or worn tooth.",
          "Porcelain lets light through much as tooth enamel does. Together with the thinness of the shells, that gives a natural appearance.",
        ],
      },
      {
        title: "For the dentist",
        text: [
          "You send us an impression or scan, photographs of the starting situation and the shade and shape you want. The clearer that information, the closer the first result is to what your patient expects. Because each facing is made separately by hand, shape and shade can be matched tooth by tooth.",
          "Not every set of teeth is suited to the non-invasive method. The position of the teeth, the bite and the patient's wishes decide whether it can be done. If you are in doubt about a case, put it to us before treatment. We will tell you what is technically feasible.",
        ],
        after: [
          "For a tooth with more damage we make [crown and bridge work](crowns). How a case runs is on the page about [how we work](process).",
        ],
      },
      {
        title: "For patients",
        text: [
          "Veneers are placed by a dentist, who examines your teeth and decides whether veneers are a good choice for you. The lab then makes the shells to fit your teeth.",
          "If you are interested in this method, talk to your dentist or [get in touch with us](contact). We work by appointment only.",
        ],
      },
    ],
  },
  noninvasive: {
    title: "What non-invasive means",
    text: [
      "Non-invasive means: causing no damage. With this method there is no drilling into healthy teeth.",
      "The dentist fixes paper-thin porcelain caps onto the existing teeth. These caps are made in-house at Global Smile. Compare it with a tailor: everything is made to measure by hand.",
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
