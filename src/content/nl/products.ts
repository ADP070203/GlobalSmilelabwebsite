import type { Dictionary } from "../types";

/** /producten. Search terms: dental putty, blue®m bestellen. */
export const products: Pick<Dictionary, "productsPage" | "products" | "bluem"> = {
  productsPage: {
    hero: {
      title: "Dental Putty, Light Body en blue®m.",
      lead: "Eigen afdrukmateriaal voor de tandartspraktijk en de mondverzorging van blue®m. Bestellen doet u eenvoudig per e-mail bij Global Smile in Lokeren.",
    },
    rows: [
      {
        title: "De tweefasen afdruktechniek, kort",
        text: [
          "Bij een tweefasenafdruk werken twee materialen samen. De stevige putty vult de afdruklepel en geeft de afdruk zijn vorm. Het dunvloeibare light body vloeit daarna rond de preparatie en in de fijnste details.",
          "Dental Putty en Light Body van Global Smile zijn op elkaar afgestemd en bedoeld voor afdrukken voor [kroon- en brugwerk](crowns), [protheses](prostheses) en [splints en sportbitjes](guards).",
        ],
      },
      {
        title: "Bestellen en verzending",
        text: [
          "Bestellen kan via [info@globalsmile.be](mail). Vermeld het product, het aantal en uw leveradres. De verzending kost €11,94 en is gratis vanaf €150.",
          "Wilt u blue®m bestellen of heeft u een vraag over een product? Mail ons, of geef uw bestelling door bij uw afspraak. Alle [contactgegevens](contact) staan op één pagina.",
        ],
      },
    ],
  },
  products: {
    title: "Onze eigen producten.",
    applicationsTitle: "Toepassingen",
    advantagesTitle: "Voordelen",
    items: [
      {
        key: "putty",
        name: "Dental Putty",
        text: [
          "Onze Putty is een hoogwaardig afdruk­materiaal dat speciaal ontwikkeld is voor tandartsen die streven naar nauwkeurige resultaten bij uiteenlopende behandelingen.",
          "Dankzij de optimale consistentie is dit materiaal eenvoudig te hanteren en ideaal in combinatie met Light Body voor een tweefasen afdruk­techniek.",
        ],
        applications: [
          "Kroon- en brugwerk",
          "Protheses",
          "Splints",
          "Sportbitjes en beugel­beschermers",
        ],
        advantages: [
          "Uitstekende detailweergave",
          "Gemakkelijk te mengen en verwerken",
          "Betrouwbare pasvorm voor diverse toepassingen",
        ],
        price: "€43,50 per stuk",
        priceNote: "doosje met 2 potjes",
        order: "Bestel Dental Putty",
        subject: "Bestelling Dental Putty",
        imageAlt: "Een pot Dental Putty, polysiliconen afdrukmateriaal.",
      },
      {
        key: "lightbody",
        name: "Light Body",
        text: [
          "De Light Body is een soepel vloeiend afdruk­materiaal dat perfect aansluit bij onze Putty. Door de uitstekende vloei-eigenschappen worden zelfs de kleinste details haarscherp vastgelegd, wat zorgt voor een uitzonderlijke pasvorm bij afdrukken.",
        ],
        applications: [
          "Kroon- en brugwerk",
          "Protheses",
          "Splints",
          "Sportbitjes en beugel­beschermers",
        ],
        advantages: [
          "Superieure vloei-eigenschappen voor hoge precisie",
          "Ideale combinatie met Putty",
          "Zeer nauwkeurige reproductie van details",
        ],
        price: "€14,94 per stuk",
        priceNote: "",
        order: "Bestel Light Body",
        subject: "Bestelling Light Body",
        imageAlt: "Een cartridge Light Body, polysiliconen afdrukmateriaal.",
      },
    ],
    shipping: "Verzending: €11,94. Gratis vanaf €150.",
  },
  bluem: {
    title: "blue®m bij Global Smile.",
    intro:
      "Naast het tandtechnische werk helpen wij u ook bij een juiste mond­verzorging. De producten van blue®m zijn bedoeld voor wie te maken heeft met:",
    problems: [
      "Bloedend tandvlees",
      "Terugtrekkend tandvlees",
      "Ontstekings­gevoeligheid",
      "Wonden of aften in de mond",
      "Slechte adem",
      "Problemen rond implantaten",
    ],
    orderTitle: "Zo bestelt u",
    orderIntro:
      "Wilt u de producten van blue®m bestellen? U kunt uw bestelling op verschillende manieren doorgeven.",
    orderWays: [
      {
        title: "Via e-mail",
        text: "Stuur uw bestelling naar ons e-mailadres en wij zorgen ervoor dat uw producten klaarstaan.",
      },
      {
        title: "Via een persoonlijk bericht",
        text: "Neem contact met ons op via social media of via onze contactpagina.",
      },
      {
        title: "Tijdens uw afspraak",
        text: "Geef uw bestelling door bij het maken van uw afspraak of bespreek het tijdens uw bezoek.",
      },
    ],
    orderClosing:
      "Heeft u vragen over de producten? Ons team helpt u graag verder!",
    orderCta: "Bestel via e-mail",
    orderSubject: "Bestelling blue®m",
    listTitle: "Prijslijst",
    featuresNote:
      "De kenmerken onder elk product zijn de Engelse benamingen van de fabrikant.",
    // TO CONFIRM WITH THE LAB: on the source page the product names were
    // images, so each label below is derived from that product's description.
    // The lab must confirm the nine names before launch. Prices are as listed.
    items: [
      {
        name: "Tandpasta",
        text: "Met actieve zuurstof, voor de dagelijkse mondverzorging.",
        features: ["Active Oxygen Power", "Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Born in the Dental Clinic"],
        price: "€12,50",
      },
      {
        name: "Mondwater",
        text: "Met actieve zuurstof, voor de dagelijkse routine.",
        features: ["Active Oxygen Power", "Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Born in the Dental Clinic"],
        price: "€16,95",
      },
      {
        name: "Orale gel",
        text: "Zuurstofgel uit de professionele lijn, voor na een extractie, mondchirurgie of het plaatsen van implantaten.",
        features: ["Oxygen Power", "Oral Wound Healing", "Top-Notch Ingredients", "Restores Oxygen Levels"],
        price: "€29,95",
      },
      {
        name: "Sonische elektrische tandenborstel",
        text: "Drie functies, slank ontwerp. USB-lader inbegrepen, zonder adapter.",
        features: ["Precision Tooling", "Sonic Vibration Power", "Ultimate Teeth Cleaner", "Slim design, Maximum Reach", "Gums Conditioner"],
        price: "€59,95",
      },
      {
        name: "Ultrazachte tandenborstel",
        text: "Voor elke dag.",
        features: ["Precision Tooling", "Ultimate Teeth Cleaner", "Gums Conditioner", "Effective Plaque Remover"],
        price: "€4,95",
      },
      {
        name: "Mondspray",
        text: "Zuurstofspray om de mond op te frissen, waar en wanneer u wilt.",
        features: ["Active Oxygen Power", "Fresh Breath", "Instant Freshness", "Born in the Dental Clinic", "Anytime, Anywhere"],
        price: "€5,95",
      },
      {
        name: "Flosstape",
        text: "Breed, plat en gewaxt, met muntsmaak, voor tussen tanden en kiezen.",
        features: ["Effortless interdental cleaning", "Extra-flat, easy to handle", "Helps to reduce cavities", "Fresh mint flavour"],
        price: "€4,95",
      },
      {
        name: "Tandenstokers",
        text: "Gewaxt hout met muntsmaak, voor de smalste ruimtes tussen de tanden.",
        features: ["Ultimate Toothpick", "Prevents Dental Problems", "Safe & Easy", "Precision Tooling", "Fresh Mint Flavour"],
        price: "€2,95",
      },
      {
        name: "Kauwgom",
        text: "Dentale kauwgom met een frisse smaak.",
        features: ["Clean Teeth, Fresh Breath", "Gums Conditioner", "Immunity Booster", "Bad Breath Control", "Top-Notch Ingredients"],
        price: "€4,95",
      },
    ],
    formula: {
      kicker: "Mondverzorging van binnenuit",
      title: "bluem® teeth & bone formula",
      text: "bluem® teeth & bone formula bevat biologisch actief magnesium, koper, mangaan, zink, borium, vitamine C, vitamine B6, B12 en foliumzuur. Daarnaast bevat het ook hoge doseringen calcium, vitamine D3 en vitamine K2.",
      advantagesTitle: "Voordelen",
      // As listed by the lab on its current site. TO CONFIRM WITH THE LAB:
      // that these supplement claims may be published as they stand.
      advantages: [
        "Complete en hoogwaardige combinatie van ingrediënten",
        "Effectief voor behoud van gezonde tanden en sterke botten",
        "Draagt bij aan succes tandheelkundige behandeling",
        "Met vitamine D3 en K2",
        "Makkelijk in te nemen capsules",
        "Hypo-allergeen, 100% vegetarisch",
      ],
      imageAlt: "Een pot bluem® teeth & bone formula.",
    },
  },
};
