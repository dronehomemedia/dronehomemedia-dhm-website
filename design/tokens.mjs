/* Reads design/styles/01-tokens.css, so scripts and PDFs use the same fonts and colors as the pages. */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "styles/01-tokens.css"), "utf8");
export const token = (name) => {
  const m = css.match(new RegExp(`${name}:\\s*([^;]+);`));
  if (!m) throw new Error(`no token ${name}`);
  return m[1].trim();
};
const one = (block, re) => (block.match(re) || [])[1];
export const fonts = [...css.matchAll(/@font-face\s*{([^}]+)}/g)].map(([, b]) => ({
  family: one(b, /font-family:\s*"([^"]+)"/), file: one(b, /url\("([^"]+)"\)/), weight: one(b, /font-weight:\s*(\d+)/), style: one(b, /font-style:\s*(\w+)/),
}));
export const regular = fonts.filter((f) => f.weight === "400" && f.style === "normal");
