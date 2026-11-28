import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aryaveersr.github.io",
  vite: { plugins: [tailwindcss()] },
  integrations: [icon(), sitemap()],
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.fontsource(),
      weights: ["200 700"],
    },
    {
      name: "Playfair Display",
      cssVariable: "--font-playfair",
      provider: fontProviders.fontsource(),
      fallbacks: ["Gelasio", "Georgia", "Times New Roman", "serif"],
      weights: ["400 900"],
    },
  ],
});
