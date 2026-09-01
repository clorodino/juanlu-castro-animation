// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import lottie from "astro-integration-lottie";
import partytown from '@astrojs/partytown'


// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    lottie(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
  ],
  site: "https://animation.juanlucastro.com",
  base: "",
  trailingSlash: "never",

});