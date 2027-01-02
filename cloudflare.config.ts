import { bindings, defineConfig } from "cf/config";

export const prerender = true;

export default defineConfig({
  worker: {
    name: "paladins-reforged",
    compatibilityDate: "2026-12-17",
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    env: {
      MY_ASSETS: bindings.assets(),
    },
    assets: {
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
    },
  },
});
