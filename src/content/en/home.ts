import type { Dictionary } from "../types";

/** Home page: the sections after the hero and the scroll story. */
export const home: Pick<Dictionary, "home" | "reviews"> = {
  home: {
    services: {
      title: "A dental laboratory for your practice.",
      lead: "Global Smile is a dental laboratory in Lokeren, Belgium. We make crown and bridge work, removable dentures, veneers, mouthguards and splints for dental practices, and have done so for more than 20 years.",
    },
    about: {
      title: "Digital technology and handcraft under one roof.",
      text: [
        "In our lab, innovation, quality, flexibility and aesthetics are central. A piece of work starts with a digital scan or an impression and ends at the bench, where it is finished by hand.",
        "For each case you choose between two lines. The RegularLine offers affordable dental techniques with very good materials. With the CustomFitLine we go a step further, with the best products and personal custom work. The lab also supplies its own impression material and blue®m oral care: you will find both under [products](products).",
      ],
      link: "Meet the lab",
    },
    process: {
      title: "How we work together.",
      lead: "A case at our lab runs in a few clear steps. Whatever depends on your practice, we agree with you beforehand.",
      steps: [
        {
          title: "You get in touch",
          text: "Call or email us. We work by appointment and first discuss what you need.",
        },
        {
          title: "You send a scan or impression",
          text: "Together with the order: the type of work, the shade and the line you want.",
        },
        {
          title: "We design, make and finish",
          text: "Digitally where possible, by hand where it counts. Then the work goes to your practice.",
        },
      ],
      link: "See how we work",
    },
  },
  reviews: {
    title: "Testimonials.",
    items: [
      {
        name: "Mario",
        quote: "Who knows what kind of career still awaits me now!",
      },
      {
        name: "Julienne",
        quote:
          "Normally it would have been a bridge or implants, but thanks to Global Smile it could be done the non-invasive way",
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
