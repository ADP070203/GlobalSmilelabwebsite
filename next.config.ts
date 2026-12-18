import type { NextConfig } from "next";
import { LEGACY_REDIRECTS, PAGES } from "./src/lib/site";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Two root layouts (nl, en), so the 404 page is a global one.
    globalNotFound: true,
  },
  // Permanent redirects from the addresses of the old WordPress site, so
  // existing links and search positions carry over to the new pages.
  async redirects() {
    return LEGACY_REDIRECTS.map(({ from, to }) => ({
      source: from,
      destination: PAGES[to].nl,
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
