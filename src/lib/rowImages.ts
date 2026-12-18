import type { Locale } from "@/lib/site";

/**
 * Pictures shown beside the text rows of the inner pages, keyed by the
 * section's `data-section` name and the row's position. One place, so both
 * languages always show the same picture.
 *
 * Only the lab's own images (from globalsmile.be) are used, marked `own`.
 * The prostheses and mouthguard pages have no picture on purpose (owner's
 * decision): add one here when the lab supplies its own photos. `credit`
 * exists for the day a licensed photo is added.
 */
export interface RowImage {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  own?: boolean;
  credit?: { text: string; href: string };
  /** Show the alt text as a visible caption. Only when it reads as one. */
  caption?: boolean;
  /**
   * Side of the picture on wide screens. Left out, picture rows of one
   * section alternate, starting at the end (right). Set it when two sections
   * of the same page would otherwise both start on the same side.
   */
  side?: "start" | "end";
}

export const ROW_IMAGES: Record<string, Record<number, RowImage>> = {
  "lab-text": {
    0: {
      src: "/images/lab/design-arch.webp",
      width: 800,
      height: 533,
      own: true,
      caption: true,
      alt: {
        nl: "Een brug op implantaten in de ontwerpsoftware van het labo, van bovenaf gezien.",
        en: "An implant-supported bridge in the lab's design software, seen from above.",
      },
    },
    1: {
      src: "/images/lab/design-side.webp",
      width: 800,
      height: 533,
      own: true,
      caption: true,
      alt: {
        nl: "Hetzelfde ontwerp van opzij, met de tanden op het gescande model.",
        en: "The same design from the side, with the teeth on the scanned model.",
      },
    },
  },
  "crowns-intro": {
    0: {
      src: "/images/lab/scan-abutment.webp",
      width: 800,
      height: 533,
      own: true,
      caption: true,
      alt: {
        nl: "Digitale scan van een gebit met een opbouw tussen twee tanden, klaar voor een kroon.",
        en: "Digital scan of a jaw with an abutment between two teeth, ready for a crown.",
      },
    },
  },
  "crowns-text": {
    1: {
      src: "/images/lab/scan-occlusal.webp",
      width: 800,
      height: 533,
      own: true,
      caption: true,
      side: "start",
      alt: {
        nl: "Digitale scan van een bovenkaak, van onderaf gezien, met de plaats van een implantaat.",
        en: "Digital scan of an upper jaw seen from below, with the position of an implant.",
      },
    },
  },
  "process-text": {
    0: {
      src: "/images/lab/scan-occlusal.webp",
      width: 800,
      height: 533,
      own: true,
      caption: true,
      alt: {
        nl: "Digitale scan van een bovenkaak zoals het labo die van een praktijk ontvangt.",
        en: "Digital scan of an upper jaw as the lab receives it from a practice.",
      },
    },
  },
};
