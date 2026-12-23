#!/usr/bin/env node
/*
 * Drone Home Media — PDF versions of the resource guides, from data/resources.json.
 * Writes assets/resources/pdf/dhm-<guide>.pdf. Needs Playwright with Chromium, so run it by hand
 * after a content change (the PDFs are committed; Netlify does not build them):
 *   node scripts/build-pdfs.mjs
 * The home prep guide comes in three versions: DHM, no branding, and a template with a gap at the top
 * and in the footer that js/brand-pdf.js fills with the agent's logo or name. The template must stay free
 * of any DHM mention. Its first page is also saved as the preview image (needs pdftoppm from Poppler).
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = JSON.parse(readFileSync(join(root, "data/resources.json"), "utf8"));
const file = (p) => pathToFileURL(join(root, p)).href;
const photo = (p) => `data:image/webp;base64,${readFileSync(join(root, p)).toString("base64")}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => `$${n.toLocaleString("en-US")}`;
const list = (a) => `<ul class="ticks">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const steps = (a) => `<ol class="steps">${a.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>`;
const cell = (v) => v === null ? "<td>—</td>" : v === true ? "<td>Included</td>" : `<td>${esc(v)}</td>`;
const table = (cols, rows) => `<table><thead><tr><th scope="col">What you get</th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(([h, ...v]) => `<tr><th scope="row">${esc(h)}</th>${v.map(cell).join("")}</tr>`).join("")}</tbody></table>`;
const prices = (rows) => `<ul class="prices">${rows.map(([t, d, p]) => `<li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("")}</ul>`;

const V = D.video_styles, A = D.app, S = D.social, C = D.credits, L = D.concierge;
const total = (p) => p.base + p.bonus;
const guides = {
  "video-styles": ["Nine ways to put a listing, or yourself, on film.", `
    <div class="cols">${V.styles.map((s) => `<section class="item style"><img src="${photo(`assets/resources/video/${s.cover}.webp`)}" alt=""><div><h2>${esc(s.name)}</h2><p class="price">${esc(s.price)} <span>${esc(s.unit)}</span></p></div><p>${esc(s.description)}</p>${list(s.inclusions)}</section>`).join("")}</div>`],
  app: ["Review and download your listing media, and place new orders, from your iPhone or Android phone.", A.steps.map((s, i) => `
    <section class="keep app"><div><p class="eyebrow">Step ${i + 1}</p><h2>${esc(s.title)}</h2>${(s.body || []).map((b) => `<p>${b}</p>`).join("")}${s.list ? `<ol>${s.list.map((l) => `<li>${l}</li>`).join("")}</ol>` : ""}${s.after ? `<p>${esc(s.after)}</p>` : ""}${s.stores ? `<p><a href="${A.ios}">App Store</a> &nbsp; <a href="${A.android}">Google Play</a></p>` : ""}${s.note ? `<p class="note"><strong>${esc(s.note[0])}:</strong> ${esc(s.note[1])}</p>` : ""}</div>
    ${s.images.length ? `<div class="phones">${s.images.map(([f, alt, cap]) => `<figure><img src="${photo(`assets/resources/app/${f}.webp`)}" alt="${esc(alt)}"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>` : ""}</section>`).join("")],
  "social-media-packages": ["We plan, create and post for your real estate brand each week. You review and approve everything in a private client portal.", `
    <div class="cards">${S.packages.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)} <span>per month</span></p><p>${esc(p.best_for)}</p>${list(p.inclusions)}</section>`).join("")}</div>
    <p>Every package has a one-time ${esc(S.onboarding_fee)} onboarding fee. It covers your brand audit, account setup and portal setup.</p>
    <section class="keep"><h2>Compare every feature</h2>${table(S.packages.map((p) => p.name), S.comparison)}</section>
    <section class="keep"><h2>Extra video</h2><p>Add these to any social media package.</p>${prices(S.extra_video)}</section>
    <section class="keep"><h2>How it works</h2>${steps(S.steps)}</section>
    <section><h2>Questions</h2>${S.faqs.map(([q, a]) => `<div class="keep faq"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join("")}<p><a href="${esc(S.consult_url)}">Schedule a consultation</a></p></section>`],
  "video-credits": [`Pay monthly, then spend your credits on the videos below. Each credit is worth ${money(C.value)}.`, `
    <div class="cards cards--4">${C.plans.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)} <span>per month</span></p><p><strong>${total(p)} credits</strong>${p.bonus ? `<br>${p.base} plus ${p.bonus} bonus` : ""}</p><p>${money(Math.round(p.price / total(p)))} per credit</p></section>`).join("")}</div>
    <section class="keep"><h2>What each video costs</h2>${prices(C.services.map(([, n, d, c]) => [n, d, `${c} ${c === 1 ? "credit" : "credits"}`]))}</section>
    <section class="keep"><h2>How credits work</h2>${steps(C.rules).replace(/ol/g, "ul")}</section>`],
  "listing-concierge": ["For Coldwell Banker agents. See which package fits your listing and what you’ll pay in total.", `
    <p class="note"><strong>${esc(L.state)} only:</strong> DHM prices here are for ${esc(L.state)} listings. For other states, call 617-410-6689.</p>
    <section class="keep"><h2>What you’ll pay</h2><table><thead><tr><th scope="col">Package</th><th scope="col">Coldwell Banker</th><th scope="col">DHM</th><th scope="col">Total</th></tr></thead><tbody>${L.options.map((o) => `<tr><th scope="row">${esc(o.name)}<span>${esc(o.why)}</span></th><td>${money(o.cb)}</td><td>${money(o.dhm)}</td><td><strong>${money(o.cb + o.dhm)}</strong></td></tr>`).join("")}</tbody></table><p>Coldwell Banker is paid at booking. DHM is paid by invoice.</p></section>
    <section class="keep"><h2>Compare all five options</h2>${table(L.options.map((o) => o.name), L.comparison)}</section>`],
};

guides["working-with-dhm"] = ["What to expect, from booking to delivery.", `
    <section class="keep"><h2>How it works</h2>${steps(D.working.steps)}</section>
    ${[["How long a shoot takes", "shoot"], ["When your media arrives", "delivery"], ["Changes, cancellations and weather", "fees"]].map(([t, k]) => `<section class="keep"><h2>${t}</h2>${prices(D.working[k]).replace('"prices"', '"prices one"')}</section>`).join("")}`];
guides.faqs = ["Short answers about booking, shoots and your media.", D.faqs.map((f) => `<section><h2>${esc(f.title)}</h2>${f.items.map((x) => `<div class="keep faq"><h3>${esc(x.q)}</h3><p>${esc(x.a)}</p></div>`).join("")}</section>`).join("")];

const boxes = (a) => `<ul class="boxes">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const prepBody = D.prep.sections.map((s) => `<section class="keep prep-${s.id}"><h2>${esc(s.title)}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ""}<div class="g${s.groups.length}">${s.groups.map(([t, i]) => `<div>${t ? `<h3>${esc(t)}</h3>` : ""}${boxes(i)}</div>`).join("")}</div></section>`).join("");
const prepPhoto = `<img class="band" src="${photo("assets/photos/portfolio/living-room-leather-sofa-1024.webp")}" alt="">`;

const face = (f, w, n) => `@font-face{font-family:"${n}";font-weight:${w};src:url("${file(`fonts/${f}`)}")}`;
const css = `${face("libre-baskerville-latin-400-normal.woff2", 400, "Libre Baskerville")}${face("poppins-latin-400-normal.woff2", 400, "Poppins")}${face("poppins-latin-600-normal.woff2", 600, "Poppins")}
*{box-sizing:border-box}body{margin:0;font:400 9.5pt/1.5 Poppins,sans-serif;color:#42403A}
h1,h2{font-family:"Libre Baskerville",serif;font-weight:400;line-height:1.2;color:#151411;margin:0 0 6pt}h1{font-size:25pt}h2{font-size:15pt}
h3{font-size:10pt;font-weight:600;color:#151411;margin:0}p{margin:0 0 6pt}strong{font-weight:600;color:#151411}a{color:#151411}
header{padding-bottom:14pt;margin-bottom:16pt;border-bottom:1pt solid #C9C6BF}header img{height:27pt;display:block;margin-bottom:20pt}header p{font-size:11pt;margin:0;max-width:430pt}
section{margin-bottom:20pt}.keep,.item,.card,tr,.prices li{break-inside:avoid}h2,h3{break-after:avoid}
.price{font-size:15pt;font-weight:600;color:#151411;line-height:1.2}.price span{font-size:8.5pt;font-weight:400;color:#6B6860}
.eyebrow{font-size:8pt;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8A6A1F;margin-bottom:2pt}
.ticks{margin:0;padding-left:12pt;font-size:8.5pt}ol{padding-left:14pt;margin:0 0 6pt}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18pt 22pt;margin-bottom:22pt}.cols section{margin:0}
.style{display:grid;grid-template-columns:66pt 1fr;column-gap:12pt;align-items:center;align-content:start}.style img{width:66pt;height:66pt;object-fit:cover;border-radius:3pt;margin-bottom:8pt}.style h2{font-size:13pt;margin-bottom:3pt}.style .price{margin-bottom:8pt}.style>p,.style>ul{grid-column:1/-1}
.steps{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10pt 22pt}.steps li{border-top:1pt solid #C9C6BF;padding-top:6pt}.steps p{margin:0}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12pt;margin-bottom:12pt}.cards--4{grid-template-columns:repeat(4,1fr);margin-bottom:22pt}.card{border:1pt solid #C9C6BF;border-radius:3pt;padding:12pt;margin:0}.card h2{font-size:13pt}.cards--4 .price span{display:block}
.prices{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;column-gap:22pt}.prices li{display:flex;justify-content:space-between;gap:10pt;align-items:center;border-top:1pt solid #C9C6BF;padding:6pt 0}.prices p{margin:0;font-size:8.5pt}.prices strong{white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:8.5pt;margin-bottom:8pt}th,td{text-align:left;padding:5pt 6pt 5pt 0;border-bottom:1pt solid #C9C6BF;vertical-align:top}th{font-weight:600;color:#151411}th span{display:block;font-weight:400;color:#42403A}
.note{background:#F7F5F0;border-radius:3pt;padding:8pt 10pt}main>.note{margin-bottom:16pt}.faq{margin-bottom:10pt}
.app{display:grid;grid-template-columns:1fr 244pt;gap:22pt;align-items:center;border-bottom:1pt solid #C9C6BF;padding-bottom:16pt;margin-bottom:16pt}.app:last-of-type{border:0}.phones{display:flex;gap:12pt;justify-content:flex-end}figure{margin:0;width:116pt}figure img{width:100%;display:block}figcaption{font-size:8pt;color:#6B6860;text-align:center;margin-top:4pt}
.one{grid-template-columns:1fr}
.prep header{border:0;padding:0;margin-bottom:12pt}.prep header img{height:36pt;margin:0 0 20pt}.slot{height:54pt;margin-bottom:20pt}.prep header p{max-width:none}
.band{display:block;width:100%;height:168pt;object-fit:cover;object-position:50% 60%;border-radius:3pt;margin-bottom:16pt}
.boxes{list-style:none;margin:0;padding:0;font-size:9.5pt;line-height:1.4}.boxes li{position:relative;padding:0 0 7pt 17pt;break-inside:avoid}.boxes li::before{content:"";position:absolute;left:0;top:1.5pt;width:8.5pt;height:8.5pt;border:.8pt solid #151411;border-radius:1.5pt}
.g1 .boxes{columns:2;column-gap:22pt}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:18pt}.g3 h3{margin-bottom:6pt}.prep-interior{break-before:page}`;
// Page footers can't use the page's fonts, so they are embedded here
const b64 = readFileSync(join(root, "fonts/poppins-latin-400-normal.woff2")).toString("base64");
const footer = (who) => `<style>@font-face{font-family:P;src:url(data:font/woff2;base64,${b64})}</style><div style="font:7.5pt P,sans-serif;color:#6B6860;width:100%;padding:0 .6in;display:flex;justify-content:space-between"><span>${who}</span><span><span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

const out = join(root, "assets/resources/pdf"), tmp = mkdtempSync(join(tmpdir(), "dhm-pdf-"));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const DHM = "Drone Home Media · 617-410-6689 · dronehomemedia.com", LOGO = `<img src="${file("assets/logo/dhm-logo-wordmark-ink.svg")}" alt="Drone Home Media">`;
const prep = (name, mark, who) => ({ name, mark, who, h1: "Home prep guide", lead: D.prep.intro, body: prepPhoto + prepBody, cls: "prep", by: who ? " | Drone Home Media" : "" });
const jobs = [
  ...D.guides.filter((g) => guides[g.id]).map((g) => ({ name: `dhm-${g.id}`, mark: LOGO, who: DHM, h1: g.h1, lead: guides[g.id][0], body: guides[g.id][1], cls: "", by: " | Drone Home Media" })),
  prep("dhm-home-prep-guide", LOGO, DHM), prep("home-prep-guide", "", ""), prep("home-prep-template", '<div class="slot"></div>', ""),
];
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
