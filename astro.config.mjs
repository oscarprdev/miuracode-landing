// @ts-check
import { defineConfig, fontProviders } from "astro/config";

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
  // The screenshot is fetched and optimized at build time, so visitors never
  // hit r2.dev, which is rate-limited.
  image: { domains: ["pub-60ec2eb7f1634f12a490642bf138b344.r2.dev"] },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Instrument Sans",
      cssVariable: "--font-instrument",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
