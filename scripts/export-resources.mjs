#!/usr/bin/env node
/*
 * Drone Home Media — standalone copy of /resources for its own Netlify site, until the new
 * website launches. Writes dist-resources/ (git-ignored). Paths match the main site, so
 * merging later means deploying the main site; nothing is rewritten.
 *   node scripts/build-all.mjs && node scripts/export-resources.mjs
 */
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { allGuides } from "../design/components.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2] || join(root, "dist-resources");   // or: node scripts/export-resources.mjs <new folder>
if (!process.argv[2]) rmSync(out, { recursive: true, force: true });
mkdirSync(out);
const own = ["resources", ...allGuides.filter((g) => g.path && !g.path.startsWith("/resources/")).map((g) => g.path.slice(1))];
for (const p of [...own, "css", "js", "fonts", "assets/logo", "assets/resources", "assets/photos/og-home-2025-1200x630.jpg", "favicon.svg", "favicon-32.png", "favicon-180.png", "favicon-512.png"])
  cpSync(join(root, p), join(out, p), { recursive: true });

const photos = new Set();
own.forEach((p) => (function walk(dir) {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    if (statSync(f).isDirectory()) { walk(f); continue; }
    if (!n.endsWith(".html")) continue;
    // Left out of the standalone copy: unanswered [TODO] lines, blocks waiting for a photo or quotes, and the newsletter form (it belongs to the main site)
    const html = readFileSync(f, "utf8")
      .replace(/<!-- wanted -->[\s\S]*?<!-- \/wanted -->/g, "")
      .replace(/^\s*<p><span class="todo">.*<\/p>\n/gm, "")
      .replace(/^\s*<form class="newsletter"[\s\S]*?<\/form>\n/gm, "")
      // The logo goes to the current website, not back to this copy's own front page
      .replaceAll('href="/"', 'href="https://www.dronehomemedia.com/"');
    if (html.includes('class="todo"')) throw new Error(`unanswered TODO in ${f}`);
    for (const m of html.matchAll(/\/assets\/(?:photos|logos)\/[\w.\/-]+\.(?:webp|avif|jpg|png|mp4)/g)) photos.add(m[0]);
    writeFileSync(f, html);
  }
})(join(out, p)));
for (const p of photos) cpSync(join(root, p), join(out, p));

writeFileSync(join(out, "_redirects"), `/  /resources/  302
/resources/*  /resources/  302
# New pages that are not on the live site yet
/packages  https://www.dronehomemedia.com/services  302
/portfolio  https://www.dronehomemedia.com/real-estate-photography  302
# Everything else lives on the current website
/*  https://www.dronehomemedia.com/:splat  302
`);
// The main site will own these URLs, so search engines skip this copy
writeFileSync(join(out, "_headers"), `/*
  X-Robots-Tag: noindex
/assets/*
  Cache-Control: public, max-age=86400
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
writeFileSync(join(out, "netlify.toml"), `[build]\n  publish = "."\n  command = ""\n`);
console.log(`exported dist-resources (${photos.size} photo files)`);
