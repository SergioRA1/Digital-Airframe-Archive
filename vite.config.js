import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { basePath, googleSiteVerification } from "./src/site.js";

// GitHub Pages can't send security headers, so the built pages carry their
// Content Security Policy in a <meta> tag. It allows only this site, the
// Wikimedia photos (upload.wikimedia.org, which redirects thumbnails to
// thumb.wikimedia.org) and GoatCounter (visitor statistics, when switched on in
// src/site.js). Styles allow 'unsafe-inline' for the <noscript> style in
// index.html. Not added in `npm run dev`, whose live reload uses inline
// scripts.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org https://*.goatcounter.com",
  "connect-src 'self' https://*.goatcounter.com",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityPolicy = {
  name: "content-security-policy",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: {
        "http-equiv": "Content-Security-Policy",
        content: contentSecurityPolicy,
      },
      injectTo: "head-prepend",
    },
    // Google Search Console's ownership tag, when set in src/site.js.
    ...(googleSiteVerification
      ? [
          {
            tag: "meta",
            attrs: {
              name: "google-site-verification",
              content: googleSiteVerification,
            },
            injectTo: "head",
          },
        ]
      : []),
  ],
};

export default defineConfig({
  // The GitHub Pages subfolder. Paths are absolute rather than relative
  // because pages sit at different depths (f-35/, es/f-35/gallery/).
  base: basePath,
  plugins: [react(), securityPolicy],
});
