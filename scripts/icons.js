// Draws the PNG icons that browsers need besides public/favicon.svg: the
// home-screen icon for iPhones and iPads (which ignore SVG icons) and the
// icons named in public/manifest.webmanifest. Run `npm run icons` after
// changing favicon.svg, and commit the PNGs it writes into public/.
//
// The favicon's text is drawn with Inter Black from scripts/previews/fonts,
// so the output doesn't depend on the fonts installed on the machine.

import { readFileSync, writeFileSync } from "node:fs";

import { Resvg } from "@resvg/resvg-js";

const publicDir = new URL("../public/", import.meta.url);

const fontOptions = {
  fontFiles: [
    new URL("previews/fonts/Inter-Black.ttf", import.meta.url).pathname,
  ],
  loadSystemFonts: false,
  defaultFontFamily: "Inter",
};

const favicon = readFileSync(new URL("favicon.svg", publicDir), "utf8")
  .replace(/font-family="[^"]*"/, 'font-family="Inter"')
  .replace(/font-weight="[^"]*"/, 'font-weight="900"');

const inner = favicon.slice(favicon.indexOf(">") + 1, favicon.lastIndexOf("</svg>"));

// A maskable icon may be cropped to a circle or a rounded square, so its
// design sits inside the central 80% on a full background.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#050708" />
  <g transform="translate(3.2 3.2) scale(0.8)">${inner}</g>
</svg>`;

const icons = [
  ["apple-touch-icon.png", favicon, 180],
  ["icon-192.png", favicon, 192],
  ["icon-512.png", favicon, 512],
  ["icon-maskable-512.png", maskable, 512],
];

for (const [file, svg, size] of icons) {
  const png = new Resvg(svg, {
    font: fontOptions,
    fitTo: { mode: "width", value: size },
  })
    .render()
    .asPng();

  writeFileSync(new URL(file, publicDir), png);
  console.log(`public/${file} (${size}×${size})`);
}
