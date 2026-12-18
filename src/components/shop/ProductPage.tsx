import { Motion } from "@/components/motion/Motion";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CheckIcon } from "@/components/ui/Icons";
import { getDictionary } from "@/content";
import { SHOP, getProducts, productLangPaths, type Product } from "@/lib/catalog";
import { SITE, SITE_URL, mailto, pagePath, plain, type Locale } from "@/lib/site";

function productJsonLd(locale: Locale, p: Product): string {
  const t = getDictionary(locale);
  const data: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: plain(`${p.brand} ${p.name}`),
      description: plain(p.summary),
      image: `${SITE_URL}${p.image.src}`,
      brand: { "@type": "Brand", name: p.brand },
      ...(p.priceValue !== null && {
        offers: {
          "@type": "Offer",
          price: p.priceValue.toFixed(2),
          priceCurrency: "EUR",
          url: `${SITE_URL}${p.href}`,
          seller: { "@type": "Organization", name: SITE.name },
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: t.nav.home, path: pagePath("home", locale) },
        { name: t.pages.products.nav, path: pagePath("products", locale) },
        { name: p.name, path: p.href },
      ].map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: plain(item.name),
        item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
      })),
    },
  ];
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** One product's own page: photo, name, price, what it is, how to order. */
export function ProductPage({ locale, product: p }: { locale: Locale; product: Product }) {
  const t = getDictionary(locale);
  const s = SHOP[locale];
  const langPaths = productLangPaths(p.id);
  const more = getProducts(locale)
    .filter((o) => o.category === p.category && o.id !== p.id)
    .slice(0, 4);

  return (
    <>
      <SiteHeader locale={locale} page="products" langPaths={langPaths} />
      <main id="main" data-page-content data-page="product">
        <header className="page-hero product-hero on-light" data-section="page-hero">
          <div className="wrap">
            <nav className="breadcrumb t-small" aria-label={t.a11y.breadcrumb}>
              <ol>
                <li>
                  <a href={pagePath("home", locale)}>{t.nav.home}</a>
                </li>
                <li>
                  <a href={pagePath("products", locale)}>{t.pages.products.nav}</a>
                </li>
                <li aria-current="page">{p.name}</li>
              </ol>
            </nav>
          </div>
        </header>

        <section className="section bg-enamel on-light product-detail" data-section="product">
          <div className="wrap product-detail-grid">
            <figure className={`product-detail-photo shop-photo-${p.fit}`} data-product={p.id}>
              <img
                src={p.image.src}
                width={p.image.width}
                height={p.image.height}
                alt={p.imageAlt}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
            <div className="product-detail-body">
              <p className="t-small c-slate">
                {p.brand} · {s.categories[p.category]}
              </p>
              <h1 className="t-h1">{p.name}</h1>
              <p className="product-detail-price">
                <span className="t-h2 nowrap">{p.price ?? s.onRequest}</span>
                {p.priceNote && <span className="t-body c-slate"> ({p.priceNote})</span>}
              </p>
              {p.paragraphs.map((text) => (
                <p key={text} className="t-body">
                  {text}
                </p>
              ))}

              {p.features.length > 0 && (
                <div className="product-detail-list">
                  <h2 className="list-title t-small">{s.features}</h2>
                  {/* The manufacturer's own labels, in English as published. */}
                  <ul className="check-list t-body" lang="en">
                    {p.features.map((f) => (
                      <li key={f}>
                        <CheckIcon />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {p.applications.length > 0 && (
                <div className="product-detail-list">
                  <h2 className="list-title t-small">{t.products.applicationsTitle}</h2>
                  <ul className="check-list t-body">
                    {p.applications.map((a) => (
                      <li key={a}>
                        <CheckIcon />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {p.advantages.length > 0 && (
                <div className="product-detail-list">
                  <h2 className="list-title t-small">{t.products.advantagesTitle}</h2>
                  <ul className="check-list t-body">
                    {p.advantages.map((a) => (
                      <li key={a}>
                        <CheckIcon />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="product-detail-order">
                <a href={mailto(p.subject)} className="btn btn-dark" data-order={p.id}>
                  {s.order}
                </a>
                <p className="t-small c-slate">{s.orderNote}</p>
                <p className="t-small c-slate">{t.products.shipping}</p>
              </div>
            </div>
          </div>
        </section>

        {more.length > 0 && (
          <section className="section bg-mist on-light" data-section="product-more" aria-labelledby="more-title">
            <div className="wrap">
              <h2 id="more-title" className="t-h2">
                {s.more}
              </h2>
              <ul className="shop-grid shop-grid-more">
                {more.map((o) => (
                  <li key={o.id}>
                    <a href={o.href} className="shop-card" data-product={o.id}>
                      <span className={`shop-photo shop-photo-${o.fit}`}>
                        <img
                          src={o.image.src}
                          width={o.image.width}
                          height={o.image.height}
                          alt={o.imageAlt}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="shop-brand t-small c-slate">{o.brand}</span>
                      <span className="shop-name t-h3">{o.name}</span>
                      <span className="shop-price t-body">{o.price ?? s.onRequest}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="shop-back">
                <a href={pagePath("products", locale)} className="btn btn-dark">
                  {s.back}
                </a>
              </p>
            </div>
          </section>
        )}
        <ContactStrip locale={locale} />
      </main>
      <SiteFooter locale={locale} page="products" langPaths={langPaths} />
      <Motion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: productJsonLd(locale, p) }}
      />
    </>
  );
}
