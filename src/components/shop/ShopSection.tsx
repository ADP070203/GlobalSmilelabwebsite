import { getDictionary } from "@/content";
import { CATEGORY_KEYS, SHOP, getProducts, type Product } from "@/lib/catalog";
import { plain, type Locale } from "@/lib/site";
import { ProductShop, type ShopItem } from "./ProductShop";

export function toShopItem(p: Product, onRequest: string): ShopItem {
  return {
    id: p.id,
    href: p.href,
    brand: p.brand,
    category: p.category,
    name: p.name,
    price: p.price ?? onRequest,
    image: { src: p.image.src, width: p.image.width, height: p.image.height },
    imageAlt: p.imageAlt,
    fit: p.fit,
    haystack: plain(
      [p.brand, p.brand.replace("®", "e"), p.name, p.summary, ...p.features, ...p.applications]
        .join(" ")
        .toLowerCase(),
    ),
  };
}

/** The shop on the products page: all products with search and filter. */
export function ShopSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s = SHOP[locale];
  const products = getProducts(locale);
  return (
    <section
      id={t.ids.products}
      className="section shop-section bg-enamel on-light"
      data-section="shop"
      aria-labelledby="shop-title"
    >
      <div className="wrap">
        <h2 id="shop-title" className="sr-only">
          {s.title}
        </h2>
        <ProductShop
          items={products.map((p) => toShopItem(p, s.onRequest))}
          labels={{
            search: s.search,
            searchPlaceholder: s.searchPlaceholder,
            filter: s.filter,
            all: s.all,
            none: s.none,
            reset: s.reset,
            countOne: s.count(1),
            countMany: s.count(0).replace("0", "{n}"),
            categories: CATEGORY_KEYS.map((key) => ({ key, label: s.categories[key] })),
          }}
        />
        <p className="shop-shipping t-small c-slate">{t.products.shipping}</p>
      </div>
    </section>
  );
}
