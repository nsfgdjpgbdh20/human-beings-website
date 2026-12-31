import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://www.humanbeings.co.jp",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react()],
  adapter: vercel(),
});
