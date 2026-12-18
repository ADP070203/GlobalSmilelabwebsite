import type { Metadata, Viewport } from "next";
import { getDictionary } from "@/content";
import {
  HREFLANG,
  NOINDEX_PAGES,
  OG_LOCALE,
  SITE,
  SITE_URL,
  pagePath,
  plain,
  type Locale,
  type PageKey,
} from "./site";
import { productLangPaths, type Product } from "./catalog";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

/**
 * Metadata for one page in one language: its own title and description, the
 * canonical address and the `hreflang` pair, all from the page registry.
 */
export function buildMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getDictionary(locale);
  const title = plain(t.pages[page].title);
  const description = plain(t.pages[page].description);
  const other: Locale = locale === "nl" ? "en" : "nl";
  const path = pagePath(page, locale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE.name,
    formatDetection: { telephone: false, email: false, address: false },
    alternates: {
      canonical: path,
      languages: {
        [HREFLANG.nl]: pagePath(page, "nl"),
        [HREFLANG.en]: pagePath(page, "en"),
        "x-default": pagePath(page, "nl"),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: path,
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[other]],
      // JPEG at 1200 x 630: some share previews do not accept WebP.
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: !NOINDEX_PAGES.includes(page), follow: true },
  };
}

/** Metadata for one product page: the product as title, its own canonical
 *  address and the same product in the other language. */
export function buildProductMetadata(locale: Locale, product: Product): Metadata {
  const base = buildMetadata(locale, "products");
  const title = plain(`${product.brand} ${product.name} | ${SITE.name}`);
  const description = plain(
    [product.summary, product.price].filter(Boolean).join(" ").slice(0, 158),
  );
  const paths = productLangPaths(product.id);
  return {
    ...base,
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { [HREFLANG.nl]: paths.nl, [HREFLANG.en]: paths.en, "x-default": paths.nl },
    },
    openGraph: { ...base.openGraph, title, description, url: paths[locale] },
    twitter: { card: "summary_large_image", title, description },
  };
}
