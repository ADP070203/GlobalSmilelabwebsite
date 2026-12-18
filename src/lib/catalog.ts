import { getDictionary } from "@/content";
import { BLUEM_PRODUCTS, SHOP_PHOTOS, type Asset } from "./assets";
import { pagePath, plain, type Locale } from "./site";

/**
 * The shop catalogue: every product the lab sells, as one list per language.
 * Text and prices come from the dictionaries (content/<locale>/products.ts);
 * this file only adds what a shop needs on top: an address per product, a
 * category for the filter and the photo.
 * There is no basket or payment: the lab takes orders by email.
 */

export type CategoryKey = "impression" | "daily" | "brushes" | "interdental" | "care";
export const CATEGORY_KEYS: CategoryKey[] = ["impression", "daily", "brushes", "interdental", "care"];

export interface Product {
  id: string;
  slug: string;
  href: string;
  brand: string;
  category: CategoryKey;
  name: string;
  summary: string;
  paragraphs: string[];
  /** The manufacturer's own feature labels (blue®m, in English). */
  features: string[];
  applications: string[];
  advantages: string[];
  /** Display price, or null when the lab has not published one. */
  price: string | null;
  priceValue: number | null;
  priceNote: string;
  image: Asset;
  imageAlt: string;
  /** `cover` for full-bleed studio photos, `contain` for cut-out shots. */
  fit: "cover" | "contain";
  subject: string;
}

/** blue®m price-list rows, in the order of `bluem.items`. */
const BLUEM: { id: string; nl: string; en: string; category: CategoryKey }[] = [
  { id: "toothpaste", nl: "bluem-tandpasta", en: "bluem-toothpaste", category: "daily" },
  { id: "mouthwash", nl: "bluem-mondwater", en: "bluem-mouthwash", category: "daily" },
  { id: "gel", nl: "bluem-orale-gel", en: "bluem-oral-gel", category: "care" },
  { id: "sonic", nl: "bluem-sonische-tandenborstel", en: "bluem-sonic-toothbrush", category: "brushes" },
  { id: "toothbrush", nl: "bluem-ultrazachte-tandenborstel", en: "bluem-ultra-soft-toothbrush", category: "brushes" },
  { id: "spray", nl: "bluem-mondspray", en: "bluem-mouth-spray", category: "daily" },
  { id: "floss", nl: "bluem-flosstape", en: "bluem-dental-floss-tape", category: "interdental" },
  { id: "toothpicks", nl: "bluem-tandenstokers", en: "bluem-toothpicks", category: "interdental" },
  { id: "gum", nl: "bluem-kauwgom", en: "bluem-chewing-gum", category: "daily" },
];
const OWN = {
  putty: { nl: "dental-putty", en: "dental-putty", image: SHOP_PHOTOS.putty },
  lightbody: { nl: "light-body", en: "light-body", image: SHOP_PHOTOS.lightbody },
};
const FORMULA = { nl: "bluem-teeth-bone-formula", en: "bluem-teeth-bone-formula" };

/** Interface text of the shop. */
export const SHOP = {
  nl: {
    title: "Alle producten",
    search: "Zoek een product",
    searchPlaceholder: "Zoek op naam of kenmerk",
    filter: "Filter op categorie",
    all: "Alles",
    categories: {
      impression: "Afdrukmateriaal",
      daily: "Dagelijkse verzorging",
      brushes: "Tandenborstels",
      interdental: "Tussen de tanden",
      care: "Extra zorg",
    },
    count: (n: number) => (n === 1 ? "1 product" : `${n} producten`),
    none: "Geen producten gevonden. Pas uw zoekterm of filter aan.",
    reset: "Wis zoekterm en filter",
    onRequest: "Prijs op aanvraag",
    order: "Bestel via e-mail",
    orderNote: "Bestellen gaat per e-mail. Wij bevestigen uw bestelling en de levering.",
    features: "Kenmerken",
    back: "Alle producten",
    more: "Meer in deze categorie",
    view: "Bekijk",
  },
  en: {
    title: "All products",
    search: "Search for a product",
    searchPlaceholder: "Search by name or feature",
    filter: "Filter by category",
    all: "All",
    categories: {
      impression: "Impression material",
      daily: "Daily care",
      brushes: "Toothbrushes",
      interdental: "Between the teeth",
      care: "Extra care",
    },
    count: (n: number) => (n === 1 ? "1 product" : `${n} products`),
    none: "No products found. Change your search or filter.",
    reset: "Clear search and filter",
    onRequest: "Price on request",
    order: "Order by email",
    orderNote: "Orders go by email. We confirm your order and the delivery.",
    features: "Features",
    back: "All products",
    more: "More in this category",
    view: "View",
  },
} as const;

function priceValue(price: string): number | null {
  const m = price.match(/(\d+),(\d{2})/);
  return m ? Number(`${m[1]}.${m[2]}`) : null;
}

export function productPath(locale: Locale, slug: string): string {
  return `${pagePath("products", locale)}/${slug}`;
}

export function getProducts(locale: Locale): Product[] {
  const t = getDictionary(locale);
  const base = (slug: string) => ({ slug, href: productPath(locale, slug) });

  const own: Product[] = t.products.items.map((item) => ({
    id: item.key,
    ...base(OWN[item.key][locale]),
    brand: "Global Smile",
    category: "impression",
    name: item.name,
    summary: item.text[0],
    paragraphs: item.text,
    features: [],
    applications: item.applications,
    advantages: item.advantages,
    price: item.price,
    priceValue: priceValue(item.price),
    priceNote: item.priceNote,
    image: OWN[item.key].image,
    imageAlt: item.imageAlt,
    fit: "cover",
    subject: item.subject,
  }));

  const bluem: Product[] = t.bluem.items.map((item, i) => ({
    id: BLUEM[i].id,
    ...base(BLUEM[i][locale]),
    brand: "blue®m",
    category: BLUEM[i].category,
    name: item.name,
    summary: item.text,
    paragraphs: [item.text],
    features: item.features,
    applications: [],
    advantages: [],
    price: item.price,
    priceValue: priceValue(item.price),
    priceNote: "",
    image: BLUEM_PRODUCTS[i],
    imageAlt: `blue®m ${item.name}`,
    fit: "cover",
    subject: `${t.bluem.orderSubject}: ${plain(item.name)}`,
  }));

  const f = t.bluem.formula;
  const formula: Product = {
    id: "formula",
    ...base(FORMULA[locale]),
    brand: "blue®m",
    category: "care",
    name: "Teeth & bone formula",
    summary: f.kicker,
    paragraphs: [f.text],
    features: [],
    applications: [],
    advantages: f.advantages,
    price: null,
    priceValue: null,
    priceNote: "",
    image: SHOP_PHOTOS.formula,
    imageAlt: f.imageAlt,
    fit: "cover",
    subject: `${t.bluem.orderSubject}: teeth & bone formula`,
  };

  return [...own, ...bluem, formula];
}

export function getProduct(locale: Locale, slug: string): Product | undefined {
  return getProducts(locale).find((p) => p.slug === slug);
}

/** The same product's address in both languages, for the language toggle. */
export function productLangPaths(id: string): Record<Locale, string> {
  const find = (locale: Locale) => getProducts(locale).find((p) => p.id === id)!.href;
  return { nl: find("nl"), en: find("en") };
}
