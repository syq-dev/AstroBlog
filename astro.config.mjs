import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  redirects: { "/writing": "/thoughts", "/blog": "/thoughts", "/blog/[...slug]": "/thoughts/[...slug]" },
  site: "https://heyitsmeseej.com",
  integrations: [mdx(), sitemap(), tailwind()],
});
