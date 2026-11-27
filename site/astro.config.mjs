import { defineConfig } from "astro/config";

// SITE_URL is set when the site is published (e.g. https://cisa-koeln.de)
export default defineConfig({
  site: process.env.SITE_URL || "https://cisakoeln.github.io",
  base: process.env.BASE_PATH || "/",   // site lives at the root of cisakoeln.github.io
  trailingSlash: "always",
  build: { format: "directory" },
});
