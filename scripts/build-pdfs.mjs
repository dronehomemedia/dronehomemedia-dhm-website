#!/usr/bin/env node
/*
 * Drone Home Media — PDF versions of the resource guides, from guides/<guide>/pdf.mjs + content.json.
 * Writes assets/resources/pdf/. Needs Playwright with Chromium, so run it by hand after a content or
 * style change (the PDFs are committed; Netlify does not build them):
 *   node scripts/build-pdfs.mjs
 * The first page of the home prep template is also saved as the preview image (needs pdftoppm from Poppler).
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { root, allGuides, contentOf, esc, pdfName } from "../design/components.mjs";
import { css as tokens, token, regular } from "../design/tokens.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const file = (p) => pathToFileURL(join(root, p)).href;
const css = tokens.replace(/url\("(\/fonts\/[^"]+)"\)/g, (_, f) => `url("${file(f)}")`) + readFileSync(join(root, "design/styles/pdf.css"), "utf8");
// Page footers can't use the page's fonts, so the regular sans font is embedded here
const sans = regular.find((f) => token("--font-sans").includes(f.family));
const b64 = readFileSync(join(root, sans.file)).toString("base64");
const footer = (who) => `<style>@font-face{font-family:P;src:url(data:font/woff2;base64,${b64})}</style><div style="font:7.5pt P,sans-serif;color:${token("--muted")};width:100%;padding:0 .6in;display:flex;justify-content:space-between"><span>${who}</span><span><span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

const out = join(root, "assets/resources/pdf"), tmp = mkdtempSync(join(tmpdir(), "dhm-pdf-"));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const DHM = "Drone Home Media · 617-410-6689 · dronehomemedia.com", LOGO = `<img src="${file("assets/logo/dhm-logo-wordmark-ink.svg")}" alt="Drone Home Media">`;
const jobs = (await Promise.all(allGuides.map(async (g) => {
  const made = (await import(`../guides/${g.id}/pdf.mjs`)).default(contentOf[g.id]);
  return [made].flat().map((v) => ({ name: pdfName(g), brand: "dhm", cls: "", h1: g.h1, ...v }));
}))).flat().map((j) => ({ ...j, who: j.brand === "dhm" ? DHM : "", by: j.brand === "dhm" ? " | Drone Home Media" : "", mark: { dhm: LOGO, none: "", slot: '<div class="slot"></div>' }[j.brand] }));
await Promise.all(jobs.map(async (j) => {
  const src = join(tmp, `${j.name}.html`);
  writeFileSync(src, `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(j.h1)}${j.by}</title><style>${css}</style><body class="${j.cls}"><header>${j.mark}<h1>${esc(j.h1)}</h1><p>${esc(j.lead)}</p></header><main>${j.body}</main></body></html>`);
  const page = await browser.newPage();
  await page.goto(pathToFileURL(src).href, { waitUntil: "load" });
  const bad = await page.$$eval("img", (i) => i.filter((x) => !x.naturalWidth).map((x) => x.src));
  if (bad.length) throw new Error(`missing images: ${bad}`);
  // Shrink photos to 3x their printed size, or the PDFs run to several MB
  await page.$$eval("main img", (all) => Promise.all(all.map(async (i) => {
    const w = i.clientWidth, h = i.clientHeight, k = Math.min(1, Math.max(3 * w / i.naturalWidth, 3 * h / i.naturalHeight));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(i.naturalWidth * k), height: Math.round(i.naturalHeight * k) }), x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height);
    i.src = c.toDataURL("image/jpeg", 0.85); await i.decode();
  })));
  await page.pdf({ path: join(out, `${j.name}.pdf`), format: "Letter", printBackground: true, tagged: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: footer(j.who), margin: { top: ".6in", bottom: ".75in", left: ".6in", right: ".6in" } });
}));
// Preview image for the branding tool: page 1 of the template
execFileSync("pdftoppm", ["-r", "120", "-f", "1", "-l", "1", "-singlefile", "-png", join(out, "home-prep-template.pdf"), join(tmp, "page")]);
const pv = await browser.newPage();
const webp = await pv.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); const c = Object.assign(document.createElement("canvas"), { width: i.width, height: i.height }); c.getContext("2d").drawImage(i, 0, 0); return c.toDataURL("image/webp", 0.85); }, `data:image/png;base64,${readFileSync(join(tmp, "page.png")).toString("base64")}`);
writeFileSync(join(root, "assets/resources/home-prep-page.webp"), Buffer.from(webp.split(",")[1], "base64"));
await browser.close();
rmSync(tmp, { recursive: true });
console.log(`wrote ${jobs.length} PDFs`);
