import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://littleunknown.com",
  trailingSlash: "always",
  // Old address of the Toothlings download page (shared before 2026-12-20).
  redirects: {
    "/apps/toothlings/android/": "/apps/toothlings/download/",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
});
