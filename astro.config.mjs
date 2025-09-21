// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  experimental: {
    fonts: [
      {
        provider: fontProviders.fontshare(),
        name: "Montserrat",
        cssVariable: "--theme-fonts-default",
        weights: [400, 600, 900],
        styles: ["normal"],
        fallbacks: ["system-ui", "serif"],
      },
      {
        provider: fontProviders.fontshare(),
        name: "JetBrains Mono",
        cssVariable: "--theme-fonts-monospace",
        weights: [600, 700],
        fallbacks: ["monospace"],
      },
    ],
  },
});
