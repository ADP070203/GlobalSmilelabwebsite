import type { Dictionary } from "../types";

/** Home page: the sections after the hero and the scroll story. */
export const home: Pick<Dictionary, "home" | "reviews"> = {
  home: {
    services: {
      title: "A dental laboratory for your practice",
      lead: "Global Smile is a dental laboratory in Lokeren, Belgium. We make crown and bridge work, removable dentures, veneers, mouthguards and splints, to order for dental practices. Each type of work has its own page below.",
    },
    about: {
      title: "Digital technology and handcraft under one roof",
      text: [
        "A piece of work starts with a digital scan or an impression from your practice and ends at the bench, where it is finished by hand. We design a crown or bridge on screen first; shade, gloss and detail are then added by hand.",
        "For each case you choose between two lines. The RegularLine offers affordable dental techniques with very good materials. With the CustomFitLine we go a step further, with the best products and personal custom work.",
        "You will find the lab at Mosten 13c in Lokeren, in the Waasland. Besides the dental work, the lab supplies its own impression material and blue®m oral care: both are listed under [products](products).",
      ],
      link: "Meet the lab",
    },
    process: {
      title: "From scan or impression to finished work",
      lead: "A case with us runs in five steps, from the first conversation to the work going back to your practice; whatever depends on your practice, we agree with you beforehand.",
      // The steps are on the process page; the home page only links to them.
      steps: [],
      link: "See how we work",
    },
  },
  reviews: {
    title: "Testimonials",
    items: [
      {
        name: "Julienne",
        quote:
          "Normally it would have been a bridge or implants, but thanks to Global Smile it could be done the non-invasive way",
      },
      {
        name: "Mario",
        quote: "Who knows what kind of career still awaits me now!",
      },
      {
        name: "Diana",
        quote: "Global Smile gets a big ten from me! What a service!",
      },
      {
        name: "Lies",
        quote:
          "I have suffered from bleeding gums for a long time, and nothing seemed to help. Global Smile gave me a tester of the blue®m fluoride-free toothpaste, and after a few days of use my gums were already much less inflamed! I am certainly convinced!",
      },
    ],
    source: "As published on globalsmile.be, translated from Dutch.",
  },
};
