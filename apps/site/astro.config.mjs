import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The first 12 hex digits of the share card's SHA-256, hashed once per build.
// Base.astro ends the card's URL in `?v=` plus this (context/share-card.md).
const ogCardHash = createHash("sha256")
  .update(readFileSync(new URL("./public/og.png", import.meta.url)))
  .digest("hex")
  .slice(0, 12);

// Static output; the Worker in wrangler.jsonc serves `dist/` as assets only.
export default defineConfig({
  site: "https://northguild.dev",
  output: "static",
  // @astrojs/sitemap leaves the 404 and 500 pages out of the sitemap itself.
  integrations: [sitemap()],
  vite: {
    define: { __OG_CARD_HASH__: JSON.stringify(ogCardHash) },
    // Astro builds for "esnext", which gives the CSS minifier (Lightning CSS)
    // no browsers to aim at. It then keeps only the last of a
    // prefixed/unprefixed pair. These targets are Vite's own defaults.
    // They are only half the fix: with targets, Lightning CSS still drops an
    // unprefixed `backdrop-filter` written before its `-webkit-` twin, so
    // packages/theme/primitives.css must keep `-webkit-` first. Change either
    // one and the glass blur is lost: outside Safari without the order,
    // in Safari before 18 without the targets.
    build: {
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox114",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
