import type { RichText } from "@/content/types";
import { SITE, isPageKey, mailto, pagePath, type Locale } from "@/lib/site";

const LINK = /(\[[^\]]+\]\([a-z]+\))/g;
const PARTS = /^\[([^\]]+)\]\(([a-z]+)\)$/;

function hrefFor(target: string, locale: Locale): string | null {
  if (target === "mail") return mailto();
  if (target === "tel") return SITE.phoneHref;
  return isPageKey(target) ? pagePath(target, locale) : null;
}

/**
 * Renders copy that holds inline links written as `[label](target)`, where
 * the target is a page key from the registry, `mail` or `tel`.
 */
export function Rich({ text, locale }: { text: RichText; locale: Locale }) {
  return (
    <>
      {text.split(LINK).map((part, i) => {
        const match = PARTS.exec(part);
        const href = match ? hrefFor(match[2], locale) : null;
        if (!match || !href) return part;
        return (
          <a key={i} href={href} className="inline-link">
            {match[1]}
          </a>
        );
      })}
    </>
  );
}

/** The same copy without the link markup: for metadata and structured data. */
export function plainRich(text: RichText): string {
  return text.replace(/\[([^\]]+)\]\([a-z]+\)/g, "$1");
}
