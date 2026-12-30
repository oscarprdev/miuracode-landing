// @ts-check
import { defineConfig } from "astro/config";

// Public address of the site, used for canonical, Open Graph and Twitter URLs.
// Change it here, or set SITE_URL at build time. It does not move the routes:
// the site is always served from the root.
const site = process.env.SITE_URL || "https://miuracode.com/";

export default defineConfig({
  site: site.endsWith("/") ? site : `${site}/`,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  // The default ("jsx") drops whitespace that shows on the page.
  compressHTML: false,
});
