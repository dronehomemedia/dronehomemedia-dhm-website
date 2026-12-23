#!/usr/bin/env node
/*
 * Drone Home Media — resource guides.
 * Writes /resources/index.html and one page per guide from guides/<guide>/ (page.mjs + content.json),
 * using the shared blocks in design/components.mjs. Never edit the generated pages by hand.
 * Run everything with: node scripts/build-all.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { root, allGuides, gurl, contentOf } from "../design/components.mjs";

const write = (path, html) => {
  mkdirSync(join(root, path), { recursive: true });
  writeFileSync(join(root, path, "index.html"), html);
};
write("resources", (await import("../guides/hub/page.mjs")).default());
for (const g of allGuides) write(gurl(g), (await import(`../guides/${g.id}/page.mjs`)).default(contentOf[g.id]));
// A guide that was removed, or moved to a link-only address, must not stay online at its old one
const current = new Set(allGuides.map((g) => gurl(g).split("/")[2]));
for (const d of readdirSync(join(root, "resources"), { withFileTypes: true }))
  if (d.isDirectory() && !current.has(d.name)) { rmSync(join(root, "resources", d.name, "index.html"), { force: true }); console.log(`took down resources/${d.name}`); }

for (const g of allGuides.filter((x) => x.key)) rmSync(join(root, `assets/resources/pdf/dhm-${g.id}.pdf`), { force: true });

// No page that visitors can find may point to a link-only guide
const open = ["resources", ...allGuides.filter((g) => !g.hidden).map(gurl)].map((p) => [p, readFileSync(join(root, p, "index.html"), "utf8")]);
for (const g of allGuides.filter((x) => x.hidden)) for (const [p, html] of open)
  if (html.includes(g.key) || html.includes(`/resources/${g.id}`)) throw new Error(`${p} links to ${g.id}, which is hidden. Remove that link first`);

// A list of every guide for other tools, such as DHM Pulse. Kept out of the public site (_redirects)
writeFileSync(join(root, "guides/catalog.json"), JSON.stringify(allGuides.map((g) => ({ id: g.id, title: g.title, summary: g.summary, access: g.hidden ? "link-only" : "listed", url: gurl(g), pdf: g.pdf || null })), null, 2) + "\n");
console.log(`wrote ${allGuides.length + 1} resource pages`);
