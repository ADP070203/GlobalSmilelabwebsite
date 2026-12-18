import type { MetadataRoute } from "next";
import { getProducts, productLangPaths } from "@/lib/catalog";
import {
  HREFLANG,
  LOCALES,
  NOINDEX_PAGES,
  PAGE_KEYS,
  SITE_URL,
  pagePath,
} from "@/lib/site";

const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Every indexable page in both languages, from the page registry. The
 *  privacy page is `noindex` and stays out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const products = getProducts("nl").flatMap((p) => {
    const paths = productLangPaths(p.id);
    const languages = { [HREFLANG.nl]: abs(paths.nl), [HREFLANG.en]: abs(paths.en) };
    return LOCALES.map((locale) => ({
      url: abs(paths[locale]),
      priority: 0.6,
      alternates: { languages },
    }));
  });
  const pages = PAGE_KEYS.filter((key) => !NOINDEX_PAGES.includes(key)).flatMap((key) => {
    const languages = {
      [HREFLANG.nl]: abs(pagePath(key, "nl")),
      [HREFLANG.en]: abs(pagePath(key, "en")),
    };
    return LOCALES.map((locale) => ({
      url: abs(pagePath(key, locale)),
      priority: key === "home" ? 1 : key === "contact" || key === "jobs" ? 0.5 : 0.8,
      alternates: { languages },
    }));
  });  return [...pages, ...products];
}
