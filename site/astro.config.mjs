import { defineConfig } from "astro/config";

// SITE_URL is set when the site is published (e.g. https://cisa-koeln.de)
export default defineConfig({
  site: process.env.SITE_URL || "https://samaistudio.github.io",
  base: process.env.BASE_PATH || "/",   // "/cisa-koeln" on GitHub Pages
  trailingSlash: "always",
  build: { format: "directory" },
});
