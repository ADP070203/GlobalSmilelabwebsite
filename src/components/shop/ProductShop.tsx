"use client";

import { useMemo, useState } from "react";

export interface ShopItem {
  id: string;
  href: string;
  brand: string;
  category: string;
  name: string;
  price: string;
  image: { src: string; width: number; height: number };
  imageAlt: string;
  fit: "cover" | "contain";
  /** Lower-case text the search looks in: name, brand, summary, features. */
  haystack: string;
}

export interface ShopLabels {
  search: string;
  searchPlaceholder: string;
  filter: string;
  all: string;
  none: string;
  reset: string;
  countOne: string;
  countMany: string;
  categories: { key: string; label: string }[];
}

/**
 * The shop grid: a search field, category filter and one card per product.
 * Every card is a plain link to the product's own page, and all cards are in
 * the server-rendered HTML, so the page works without JavaScript; search and
 * filter only narrow what is shown.
 */
export function ProductShop({ items, labels }: { items: ShopItem[]; labels: ShopLabels }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(
      (item) =>
        (!category || item.category === category) &&
        words.every((w) => item.haystack.includes(w)),
    );
  }, [items, query, category]);

  const count =
    shown.length === 1 ? labels.countOne : labels.countMany.replace("{n}", String(shown.length));
  const filters = [{ key: null as string | null, label: labels.all }, ...labels.categories];

  return (
    <div className="shop">
      <div className="shop-tools">
        <form className="shop-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="shop-q">
            {labels.search}
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            id="shop-q"
            type="search"
            className="t-body"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
          />
        </form>
        <div className="shop-filters" role="group" aria-label={labels.filter}>
          {filters.map((f) => (
            <button
              key={f.key ?? "all"}
              type="button"
              className="shop-chip t-label"
              aria-pressed={category === f.key}
              onClick={() => setCategory(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="shop-count t-small c-slate" aria-live="polite">
        {count}
      </p>

      {shown.length === 0 ? (
        <div className="shop-empty">
          <p className="t-body">{labels.none}</p>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
          >
            {labels.reset}
          </button>
        </div>
      ) : (
        <ul className="shop-grid">
          {shown.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="shop-card" data-product={item.id}>
                <span className={`shop-photo shop-photo-${item.fit}`}>
                  <img
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="shop-brand t-small c-slate">{item.brand}</span>
                <span className="shop-name t-h3">{item.name}</span>
                <span className="shop-price t-body">{item.price}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
