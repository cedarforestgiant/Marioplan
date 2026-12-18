// Static build for GitHub Pages: `npm run build:pages` -> dist-pages/client.
// Separate from vite.config.js, which stays the Base44 build (Cloudflare Worker). This one prerenders every
// page to plain HTML under the repo's Pages path, with no server and no Base44 hosting scripts.
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Served from the root of the custom domain https://marioplan.com/. Without the custom domain, GitHub Pages
// serves a project site at https://<user>.github.io/<repo>/: build with PAGES_BASE=/Marioplan/ for that.
const BASE = process.env.PAGES_BASE ?? "/";

// Platform-only modules, stubbed for the static build:
// - `base44:document`: the Base44 builder/analytics hooks (served by the Base44 Vite plugin). Render nothing.
// - `cloudflare:workers`: the Worker runtime the managed error-capture files report through. Prerendering runs in
//   Node at build time and nothing reaches Base44 from here, so a no-op is enough.
// - the browser SDK client (`src/api/base44Client.js`): same client with analytics off, since there is no Base44
//   backend on Pages to receive its tracking beacons.
const STUBS = {
  "base44:document": "export function Base44Scripts() { return null; }",
  "cloudflare:workers": "export const env = {}; export function waitUntil(promise) { Promise.resolve(promise).catch(() => {}); }",
  base44Client: [
    'import { createClient } from "@base44/sdk";',
    'export const base44 = createClient({ appId: "static-pages", serverUrl: "", analytics: { enabled: false } });',
  ].join("\n"),
};
const BASE44_CLIENT = /[\\/]src[\\/]api[\\/]base44Client(\.js)?$/;

function platformStubs() {
  return {
    name: "platform-stubs",
    enforce: "pre",
    resolveId(source) {
      if (source in STUBS) return `\0stub:${source}`;
      if (source === "@/api/base44Client" || BASE44_CLIENT.test(source)) return "\0stub:base44Client";
    },
    load(id) {
      if (id.startsWith("\0stub:")) return STUBS[id.slice("\0stub:".length)];
    },
  };
}

export default defineConfig({
  base: BASE,
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: { outDir: "dist-pages" },
  plugins: [
    platformStubs(),
    tanstackStart({
      srcDirectory: "src",
      // Internal tools stay out of the public site: /walkthrough records the demo video. It still works in `npm run dev`.
      router: { routeFileIgnorePattern: "^walkthrough" },
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true, failOnError: true },
      pages: [
        { path: "/" },
        { path: "/demo" },
        { path: "/demo/epoetin-beta" },
        { path: "/dashboard" },
        { path: "/assistants" },
        { path: "/terms" },
        { path: "/privacy" },
        // GitHub Pages (and Cloudflare Pages) serve /404.html for any unknown address.
        { path: "/404", prerender: { outputPath: "/404.html", autoSubfolderIndex: false, crawlLinks: false } },
      ],
    }),
    react(),
  ],
});
