import type { Dictionary } from "../types";

/** /en/products. */
export const products: Pick<Dictionary, "productsPage" | "products" | "bluem"> = {
  productsPage: {
    hero: {
      title: "Dental Putty, Light Body and blue®m.",
      lead: "Our own impression material for the dental practice, and blue®m oral care. You order simply by email from Global Smile in Lokeren.",
    },
    rows: [
      {
        title: "The two-phase impression technique, in short",
        text: [
          "In a two-phase impression two materials work together. The firm putty fills the impression tray and gives the impression its shape. The thin-flowing light body then flows around the preparation and into the finest details.",
          "Dental Putty and Light Body from Global Smile are matched to each other and intended for impressions for [crown and bridge work](crowns), [dentures](prostheses) and [splints and sports mouthguards](guards).",
        ],
      },
      {
        title: "Ordering and shipping",
        text: [
          "You can order through [info@globalsmile.be](mail). State the product, the quantity and your delivery address. Shipping costs €11.94 and is free from €150.",
          "Would you like to order blue®m, or do you have a question about a product? Email us, or pass on your order at your appointment. All [contact details](contact) are on one page.",
        ],
      },
    ],
  },
  products: {
    title: "Our own products.",
    applicationsTitle: "Applications",
    advantagesTitle: "Advantages",
    items: [
      {
        key: "putty",
        name: "Dental Putty",
        text: [
          "Our Putty is a high-quality impression material, developed specially for dentists who aim for accurate results across a range of treatments.",
          "Thanks to its optimal consistency the material is easy to handle, and ideal in combination with Light Body for a two-phase impression technique.",
        ],
        applications: [
          "Crown and bridge work",
          "Dentures",
          "Splints",
          "Sports mouthguards and brace protectors",
        ],
        advantages: [
          "Excellent reproduction of detail",
          "Easy to mix and work with",
          "Reliable fit for a variety of applications",
        ],
        price: "€43.50 each",
        priceNote: "box of 2 jars",
        order: "Order Dental Putty",
        subject: "Order Dental Putty",
        imageAlt: "A jar of Dental Putty, polysilicone impression material.",
      },
      {
        key: "lightbody",
        name: "Light Body",
        text: [
          "Light Body is a smooth-flowing impression material that matches our Putty perfectly. Thanks to its excellent flow, even the smallest details are captured sharply, which gives an exceptional fit in impressions.",
        ],
        applications: [
          "Crown and bridge work",
          "Dentures",
          "Splints",
          "Sports mouthguards and brace protectors",
        ],
        advantages: [
          "Superior flow for high precision",
          "Ideal combination with Putty",
          "Very accurate reproduction of detail",
        ],
        price: "€14.94 each",
        priceNote: "",
        order: "Order Light Body",
        subject: "Order Light Body",
        imageAlt: "A cartridge of Light Body, polysilicone impression material.",
      },
    ],
    shipping: "Shipping: €11.94. Free from €150.",
  },
  bluem: {
    title: "blue®m at Global Smile.",
    intro:
      "Besides our dental technical work, we also help you with proper oral care. The blue®m products are intended for anyone dealing with:",
    problems: [
      "Bleeding gums",
      "Receding gums",
      "Sensitivity to inflammation",
      "Wounds or ulcers in the mouth",
      "Bad breath",
      "Problems around implants",
    ],
    orderTitle: "How to order",
    orderIntro:
      "Would you like to order blue®m products? You can place your order in several ways.",
    orderWays: [
      {
        title: "By email",
        text: "Send your order to our email address and we will make sure your products are ready.",
      },
      {
        title: "By personal message",
        text: "Contact us through social media or our contact page.",
      },
      {
        title: "During your appointment",
        text: "Pass on your order when you make your appointment, or discuss it during your visit.",
      },
    ],
    orderClosing:
      "Do you have questions about the products? Our team is happy to help!",
    orderCta: "Order by email",
    orderSubject: "Order blue®m",
    listTitle: "Price list",
    featuresNote:
      "The features under each product are the manufacturer's own labels.",
    // TO CONFIRM WITH THE LAB: on the source page the product names were
    // images, so each label below is derived from that product's description.
    // The lab must confirm the nine names before launch. Prices are as listed.
    items: [
      {
        name: "Toothpaste",
        text: "With active oxygen, for your daily oral care.",
        features: ["Active Oxygen Power", "Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Born in the Dental Clinic"],
        price: "€12.50",
      },
      {
        name: "Mouthwash",
        text: "With active oxygen, for your daily routine.",
        features: ["Active Oxygen Power", "Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Born in the Dental Clinic"],
        price: "€16.95",
      },
      {
        name: "Oral gel",
        text: "Oxygen gel from the professional range, for after an extraction, oral surgery or the placement of implants.",
        features: ["Oxygen Power", "Oral Wound Healing", "Top-Notch Ingredients", "Restores Oxygen Levels"],
        price: "€29.95",
      },
      {
        name: "Sonic electric toothbrush",
        text: "Three functions, slim design. USB charger included, without adapter.",
        features: ["Precision Tooling", "Sonic Vibration Power", "Ultimate Teeth Cleaner", "Slim design, Maximum Reach", "Gums Conditioner"],
        price: "€59.95",
      },
      {
        name: "Ultra soft toothbrush",
        text: "For every day.",
        features: ["Precision Tooling", "Ultimate Teeth Cleaner", "Gums Conditioner", "Effective Plaque Remover"],
        price: "€4.95",
      },
      {
        name: "Mouth spray",
        text: "Oxygen spray to freshen up your mouth, anytime, anywhere.",
        features: ["Active Oxygen Power", "Fresh Breath", "Instant Freshness", "Born in the Dental Clinic", "Anytime, Anywhere"],
        price: "€5.95",
      },
      {
        name: "Dental floss tape",
        text: "Wide, flat and waxed, with a mint flavour, for between teeth and molars.",
        features: ["Effortless interdental cleaning", "Extra-flat, easy to handle", "Helps to reduce cavities", "Fresh mint flavour"],
        price: "€4.95",
      },
      {
        name: "Toothpicks",
        text: "Waxed wood with a mint flavour, for the narrowest spaces between teeth.",
        features: ["Ultimate Toothpick", "Prevents Dental Problems", "Safe & Easy", "Precision Tooling", "Fresh Mint Flavour"],
        price: "€2.95",
      },
      {
        name: "Chewing gum",
        text: "Dental chewing gum with a fresh flavour.",
        features: ["Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Bad Breath Control", "Top-Notch Ingredients"],
        price: "€4.95",
      },
    ],
    formula: {
      kicker: "Oral care from the inside",
      title: "bluem® teeth & bone formula",
      text: "bluem® teeth & bone formula contains biologically active magnesium, copper, manganese, zinc, boron, vitamin C, vitamins B6 and B12, and folic acid. It also contains high doses of calcium, vitamin D3 and vitamin K2.",
      advantagesTitle: "Advantages",
      // As listed by the lab on its current site. TO CONFIRM WITH THE LAB:
      // that these supplement claims may be published as they stand.
      advantages: [
        "Complete, high-quality combination of ingredients",
        "Effective for maintaining healthy teeth and strong bones",
        "Contributes to the success of dental treatment",
        "With vitamins D3 and K2",
        "Easy-to-take capsules",
        "Hypoallergenic, 100% vegetarian",
      ],
      imageAlt: "A jar of bluem® teeth & bone formula.",
    },
  },
};
