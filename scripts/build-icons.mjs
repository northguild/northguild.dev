// Draws the raster icons for https://northguild.dev/ from apps/site/public/favicon.svg, into
// apps/site/public/:
// - favicon.ico, 16, 32 and 48 pixels. Google Search shows no SVG favicon, and browsers and
//   crawlers that never read the page still ask for /favicon.ico.
// - favicon-32x32.png, the PNG Google and older browsers pick from the <link> tags.
// - apple-touch-icon.png, 180 pixels, for an iOS home screen. Without it iOS shows a
//   screenshot of the page. It is opaque and square: iOS rounds the corners itself.
// - icon-192.png, for site.webmanifest. The 512-pixel manifest icon is logo.png, the same
//   picture, which the home page's JSON-LD already names.
//
// Run: node scripts/build-icons.mjs   (by hand, never in the build; needs sharp, a root dev
// dependency). Run it again after changing favicon.svg. It is deterministic: the same bytes
// every run.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const PUBLIC = resolve(here, "../apps/site/public");
const SVG = readFileSync(resolve(PUBLIC, "favicon.svg"));

/** The SVG drawn as an opaque PNG of `size` by `size` pixels. */
async function iconPng(size) {
  // The SVG's box is 32 pixels; render it at the target size rather than scaling a
  // small bitmap up, so every size is sharp.
  const density = Math.max(72, Math.ceil((72 * size) / 32));
  return sharp(SVG, { density })
    .resize(size, size)
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** An ICO file holding each PNG as is (every browser since Windows Vista reads PNG
    entries). */
function icoFile(images) {
  const HEADER = 6;
  const ENTRY = 16;
  const header = Buffer.alloc(HEADER);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = HEADER + ENTRY * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(ENTRY);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width; 0 means 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // no palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
}

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map(async (size) => ({ size, png: await iconPng(size) })),
);
writeFileSync(resolve(PUBLIC, "favicon.ico"), icoFile(icoImages));
writeFileSync(resolve(PUBLIC, "favicon-32x32.png"), await iconPng(32));
writeFileSync(resolve(PUBLIC, "apple-touch-icon.png"), await iconPng(180));
writeFileSync(resolve(PUBLIC, "icon-192.png"), await iconPng(192));

console.log(
  "Wrote favicon.ico, favicon-32x32.png, apple-touch-icon.png and icon-192.png.",
);
