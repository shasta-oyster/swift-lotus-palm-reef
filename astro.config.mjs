import { defineConfig } from "astro/config";
import { grokPwaPlugin } from "./scripts/grok-pwa-plugin.mjs";

/** Static Astro site. Dev stays on 0.0.0.0:8080; preview QA stays on 127.0.0.1:8081. */
export default defineConfig({
  site: "https://bigbootydonuts.com",
  output: "static",
  trailingSlash: "never",
  server: {
    host: "0.0.0.0",
    port: 8080,
  },
  preview: {
    host: "127.0.0.1",
    port: 8081,
  },
  vite: {
    plugins: [grokPwaPlugin()],
  },
});
