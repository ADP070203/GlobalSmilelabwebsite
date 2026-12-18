import type { ReactNode } from "react";
import { onest } from "@/lib/font";
import { MOTION_BOOT_SCRIPT, RESTORE_SCROLL_SCRIPT } from "@/lib/scroll";
import { HTML_LANG, type Locale } from "@/lib/site";

/**
 * The <html> document for one language. Each language has its own root layout
 * (route groups `(nl)` and `(en)`), so `lang` is correct in the static HTML.
 *
 * `suppressHydrationWarning` on <html>: the inline head script adds the
 * `js-motion` class before first paint (see MOTION_BOOT_SCRIPT).
 * No analytics, no third-party scripts, no cookies.
 */
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={HTML_LANG[locale]} className={onest.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: RESTORE_SCROLL_SCRIPT }} />
      </body>
    </html>
  );
}
