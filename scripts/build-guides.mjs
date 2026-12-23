#!/usr/bin/env node
/*
 * Drone Home Media — resource guides.
 * Writes /resources/index.html and one page per guide from guides/<guide>/ (page.mjs + content.json),
 * using the shared blocks in design/components.mjs. Never edit the generated pages by hand.
 * Run everything with: node scripts/build-all.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { root, guides, contentOf } from "../design/components.mjs";

const write = (path, html) => {
  mkdirSync(join(root, path), { recursive: true });
  writeFileSync(join(root, path, "index.html"), html);
};
write("resources", (await import("../guides/hub/page.mjs")).default());
for (const g of guides) write(g.path || `resources/${g.id}`, (await import(`../guides/${g.id}/page.mjs`)).default(contentOf[g.id]));
console.log(`wrote ${guides.length + 1} resource pages`);
