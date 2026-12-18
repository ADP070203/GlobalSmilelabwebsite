"use client";

import { rememberScrollPosition } from "@/lib/scroll";
import type { Locale } from "@/lib/site";

/**
 * "NL / EN" as a plain text toggle. Each language is its own statically
 * rendered document, so switching is a normal navigation; the scroll position
 * is carried over (section + fraction) and restored before first paint.
 */
export function LangToggle({
  locale,
  paths,
  label,
  className = "",
}: {
  locale: Locale;
  paths: Record<Locale, string>;
  label: string;
  className?: string;
}) {
  const items: { code: Locale; text: string; name: string }[] = [
    { code: "nl", text: "NL", name: "Nederlands" },
    { code: "en", text: "EN", name: "English" },
  ];
  return (
    <div
      className={`lang-toggle t-label ${className}`}
      role="group"
      aria-label={label}
    >
      {items.map((item, i) => (
        <span key={item.code} style={{ display: "contents" }}>
          {i > 0 && (
            <span className="lang-sep" aria-hidden="true">
              /
            </span>
          )}
          <a
            href={paths[item.code]}
            hrefLang={item.code}
            lang={item.code}
            aria-label={`${item.text}, ${item.name}`}
            aria-current={item.code === locale ? "true" : undefined}
            onClick={() => {
              if (item.code !== locale) rememberScrollPosition();
            }}
          >
            {item.text}
          </a>
        </span>
      ))}
    </div>
  );
}
