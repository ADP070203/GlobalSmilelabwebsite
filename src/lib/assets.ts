/**
 * Every image the page can use, in one place, with its real pixel size.
 *
 * `ready` says whether the file exists in /public. The page never
 * hard-depends on an image: while `ready` is false the section shows its flat
 * token surface and still looks complete.
 */

export interface Asset {
  src: string;
  width: number;
  height: number;
  ready: boolean;
}

export const ASSETS = {
  /* The five stills of the crown story (crown-scan, -design, -milling,
   * -finishing, -fit) are listed in src/components/stage/stills.ts; the social
   * share image is /og-image.jpg. Both come from tools/render (ASSETS.md). */

  /* ---- The lab's own photographs, from globalsmile.be --------------------
   * BEFORE LAUNCH: the before/after pictures show real patients' teeth, as
   * published by the lab on its current site. Consent for reuse on the new
   * site must be confirmed with the lab (and through it, the patients)
   * before this goes live. The same check applies to the product shots,
   * whose rights may sit with the manufacturer.
   * ---------------------------------------------------------------------- */
  /** The lab in Lokeren. 3:2. */
  labInterior: {
    src: "/images/lab/lab-interior.webp",
    width: 1200,
    height: 800,
    ready: true,
  },
  /** Two porcelain facings on black. Used in the single dark card. */
  facings: {
    src: "/images/lab/facings.webp",
    width: 1280,
    height: 856,
    ready: true,
  },
  baFacingsBefore: {
    src: "/images/lab/ba-facings-before.webp",
    width: 1500,
    height: 1000,
    ready: true,
  },
  baFacingsAfter: {
    src: "/images/lab/ba-facings-after.webp",
    width: 1500,
    height: 1000,
    ready: true,
  },
  baSmileBefore: {
    src: "/images/lab/ba-smile-before.webp",
    width: 1200,
    height: 800,
    ready: true,
  },
  baSmileAfter: {
    src: "/images/lab/ba-smile-after.webp",
    width: 1200,
    height: 800,
    ready: true,
  },
  productPutty: {
    src: "/images/lab/product-putty.webp",
    width: 1000,
    height: 666,
    ready: true,
  },
  productLightBody: {
    src: "/images/lab/product-light-body.webp",
    width: 800,
    height: 900,
    ready: true,
  },
  productTeethBone: {
    src: "/images/lab/product-teeth-bone.webp",
    width: 458,
    height: 523,
    ready: true,
  },
  /** A bridge in the lab's design software, from globalsmile.be. Used on
   *  the crown and bridge page. */
  cadBridge: {
    src: "/images/lab/cad-bridge.webp",
    width: 1066,
    height: 718,
    ready: true,
  },
  /* ---- Service cards on the home page ----------------------------------
   * The crown is the last still of the crown story. The denture and the
   * mouthguard are 3D illustrations from tools/render/cards.mjs, NOT
   * photographs of the lab's work: replace them when the lab supplies
   * real photos; they are kept as a fallback. All three have a transparent
   * background.
   *
   * The two photographs below are what the home cards show (owner's choice,
   * 2026-12-18). They come from Wikimedia Commons, edges faded to black:
   * Denture: "의치" (denture) by DTJeon, CC BY-SA 4.0 (credit is required
   * and shown under the cards),
   * https://commons.wikimedia.org/wiki/File:%EC%9D%98%EC%B9%98.jpg
   * Splint: "Knirscherschiene" by Mik81, public domain,
   * https://commons.wikimedia.org/wiki/File:Knirscherschiene.jpg */
  cardDenturePhoto: { src: "/images/cards/denture-photo.webp", width: 1200, height: 800, ready: true },
  cardSplintPhoto: { src: "/images/cards/splint-photo.webp", width: 999, height: 666, ready: true },
  cardCrown: { src: "/images/crown-fit.webp", width: 960, height: 1200, ready: true },
  cardDenture: { src: "/images/cards/denture.webp", width: 671, height: 364, ready: true },
  cardMouthguard: { src: "/images/cards/mouthguard.webp", width: 692, height: 350, ready: true },
} satisfies Record<string, Asset>;

export const LOGO = { src: "/logo.svg", width: 128, height: 128 } as const;

/** Shop photos, built by tools/shots/bluem-assets.mjs: every product upright
 *  in the centre, on the same floor line and backdrop. */
const shopPhoto = (name: string): Asset => ({
  src: `/images/bluem/${name}.webp`,
  width: 720,
  height: 960,
  ready: true,
});

/** blue®m products, in the order of the price list (content `bluem.items`).
 *  The studio photos come from the manufacturer's product pages on
 *  bluemcare.com; the lab must confirm it may use them as a reseller, and
 *  that each photo is the variant it sells. */
export const BLUEM_PRODUCTS: Asset[] = [
  "toothpaste", "mouthwash", "gel", "sonic", "toothbrush", "spray", "floss", "toothpicks", "gum",
].map(shopPhoto);

export const SHOP_PHOTOS = {
  putty: shopPhoto("putty"),
  lightbody: shopPhoto("lightbody"),
  formula: shopPhoto("formula"),
};
