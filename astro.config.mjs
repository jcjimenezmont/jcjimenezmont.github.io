import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://jcjimenezmont.github.io/",
  output: "static",
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
