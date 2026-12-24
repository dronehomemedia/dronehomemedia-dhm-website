#!/usr/bin/env node
/*
 * Drone Home Media — in-place build.
 * Fills marker blocks in every page's .html so the shared header/footer stay
 * identical and package data comes from one file (data/packages.json).
 *
 *   <!-- @partial header -->   ... <!-- /@partial -->   ← partials/header.html
 *   <!-- @packages -->         ... <!-- /@packages -->  ← region toggle + cards
 *   <!-- @packages note -->    ... <!-- /@packages -->  ← same, with the note under the toggle
 *   <!-- @compare -->          ... <!-- /@compare -->   ← comparison table + book buttons
 *   <!-- @addons -->           ... <!-- /@addons -->    ← add-on cards with prices
 *   <!-- @offers-schema -->    ... <!-- /@offers-schema --> ← Offer JSON-LD
 *
 * Copy inside the rendered blocks follows docs/copy/home-and-packages.md.
 * Run: node scripts/build.mjs   (safe to run repeatedly)
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data/packages.json"), "utf8"));
const folio = JSON.parse(readFileSync(join(root, "data/portfolio.json"), "utf8"));
const clients = JSON.parse(readFileSync(join(root, "data/clients.json"), "utf8"));
const showcase = JSON.parse(readFileSync(join(root, "data/showcase.json"), "utf8"));
const photoById = Object.fromEntries(folio.items.map((p) => [p.id, p]));
const SKIP = new Set(["node_modules", "partials", "docs", "scripts", ".git", "assets", "fonts", "css", "js", "data", ".netlify"]);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const todo = (what) => `<span class="todo">[TODO${what ? ": " + esc(what) : ""}]</span>`;
const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
const defaultRegion = (data.regions.find((r) => r.default) || data.regions[0]).id;
const bookUrl = (p) => p.booking_url || data.booking_url;
const bookButton = (p, extra = "") =>
  `<a class="button ${p.recommended ? "button--gold" : "button--outline"}${extra}" data-book data-pkg="${esc(p.id)}" href="${esc(bookUrl(p))}" target="_blank" rel="noopener noreferrer">Book ${esc(p.name)}</a>`;

/* Responsive <picture> for a portfolio photo: WebP at 640/1024/1600 plus a 1024 JPG fallback.
   Widths in srcset are the real pixel widths (portrait photos are narrower than the size name). */
const PHOTO_DIR = "/assets/photos/portfolio/";
function realWidth(p, size) {
  const scale = Math.min(1, size / Math.max(p.w, p.h));
  return Math.round(p.w * scale);
}
function picture(p, sizes, { eager = false, high = eager, cls = "" } = {}) {
  const srcset = folio.sizes.map((s) => `${PHOTO_DIR}${p.id}-${s}.webp ${realWidth(p, s)}w`).join(", ");
  const w = realWidth(p, 1024), h = Math.round(w * p.h / p.w);
  return `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><img${cls ? ` class="${cls}"` : ""} src="${PHOTO_DIR}${p.id}-1024.jpg" width="${w}" height="${h}" alt="${esc(p.alt)}"${eager ? (high ? ' fetchpriority="high"' : "") : ' loading="lazy" decoding="async"'}></picture>`;
}
function photo(id) {
  const p = photoById[id];
  if (!p) throw new Error(`unknown portfolio photo "${id}"`);
  return p;
}

function renderPrice(pkg) {
  return data.regions.map((r) => {
    const v = pkg.price[r.id];
    const hidden = r.id === defaultRegion ? "" : " hidden";
    return `<span data-region="${r.id}"${hidden}>${v == null ? todo() : esc(money(v))}</span>`;
  }).join("");
}

function renderPackages(args) {
  const note = args.includes("note") ? `\n  <p class="region-toggle__note small">Prices change with the region of the property.</p>` : "";
  const toggle = `<div class="region-toggle-wrap">
<fieldset class="region-toggle" data-region-toggle>
  <legend>Pricing for</legend>
  <div class="region-toggle__options">
${data.regions.map((r) => `    <input type="radio" name="region" id="region-${r.id}" value="${r.id}"${r.id === defaultRegion ? " checked" : ""}><label for="region-${r.id}">${esc(r.label)}</label>`).join("\n")}
  </div>
</fieldset>${note}
</div>`;

  const cards = data.packages.map((p) => {
    const rec = p.recommended;
    const savings = p.savings
      ? `Save ${esc(money(p.savings))} vs. booking separately${p.savings_confirmed ? "" : " " + todo("confirm")}`
      : "";
    return `
  <li class="package${rec ? " package--recommended is-selected" : ""}" data-pkg="${esc(p.id)}">
    <input class="package__select visually-hidden" type="radio" name="package-pick" id="pick-${esc(p.id)}" value="${esc(p.id)}" aria-labelledby="pkg-name-${esc(p.id)}"${rec ? " checked" : ""}>
    ${p.photo ? `<div class="media ratio-3x2 package__photo">${picture(photo(p.photo), "(min-width: 1024px) 400px, 85vw")}</div>` : `<div class="media media--placeholder ratio-3x2 package__photo">${todo("photo")}</div>`}
    <div class="package__body">
      <div class="package__marker">${rec ? '<span class="eyebrow">Most popular</span>' : ""}</div>
      <h3 id="pkg-name-${esc(p.id)}">${esc(p.name)}</h3>
      <p class="package__best">${esc(p.best_for)}</p>
      <p class="package__price" aria-live="polite">${renderPrice(p)}</p>
      <p class="package__savings">${savings}</p>
      <ul class="package__list">
${p.inclusions.map((i) => `        <li>${CHECK}<span>${esc(i)}</span></li>`).join("\n")}
      </ul>
      <p class="package__delivery">${esc(p.delivery)}</p>
      ${bookButton(p)}
    </div>
  </li>`;
  }).join("");

  return `${toggle}\n<ul class="packages" data-package-picker>${cards}\n</ul>`;
}

function renderCompare() {
  const sel = (i) => (data.packages[i].recommended ? ' class="is-selected"' : "");
  const pk = (i) => ` data-pkg="${esc(data.packages[i].id)}"`;
  const cell = (v, i) => {
    if (v == null) return `<td${pk(i)}${sel(i)}><span aria-hidden="true">—</span><span class="visually-hidden">Not included</span></td>`;
    if (v === "Included") return `<td${pk(i)}${sel(i)}><span class="compare__check">${CHECK}Included</span></td>`;
    return `<td${pk(i)}${sel(i)}>${esc(v)}</td>`;
  };
  const head = data.packages.map((p, i) => `<th scope="col"${pk(i)}${sel(i)}>${esc(p.name)}</th>`).join("");
  const rows = data.comparison.map((r) =>
    `      <tr><th scope="row">${esc(r.feature)}</th>${r.values.map(cell).join("")}</tr>`
  ).join("\n");
  return `<div class="compare" tabindex="0" role="region" aria-labelledby="compare-title">
  <table>
    <thead><tr><th scope="col">Feature</th>${head}</tr></thead>
    <tbody>
${rows}
    </tbody>
  </table>
</div>
<div class="button-row compare__buttons">
  ${data.packages.map((p) => bookButton(p)).join("\n  ")}
</div>`;
}

function renderAddons() {
  const items = data.addons.map((a) => `  <li class="addon">
    <h3>${esc(a.name)}</h3>
    <p>${esc(a.description)}</p>
    <p class="addon__price">${a.price == null ? todo() : esc(money(a.price))}</p>
  </li>`).join("\n");
  return `<ul class="addons grid grid--3">\n${items}\n</ul>`;
}

function renderOffers() {
  const offers = [];
  for (const p of data.packages) {
    const v = p.price[defaultRegion];
    if (v == null) continue; // never publish a price we don't have
    offers.push({
      "@type": "Offer",
      name: `${p.name} listing media package`,
      price: String(v),
      priceCurrency: "USD",
      url: bookUrl(p),
    });
  }
  const json = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Listing media packages",
    itemListElement: offers,
  };
  return `<script type="application/ld+json">\n${JSON.stringify(json, null, 2)}\n</script>`;
}

const partials = {};
for (const f of readdirSync(join(root, "partials"))) {
  partials[f.replace(/\.html$/, "")] = readFileSync(join(root, "partials", f), "utf8").trim();
}

/* Home: Featured work mosaic, from the items marked "featured" (1 = large) */
function renderFeatured() {
  const f = folio.items.filter((p) => p.featured).sort((a, b) => a.featured - b.featured).slice(0, 3);
  return `<div class="mosaic">\n` + f.map((p, i) => `        <figure${i === 0 ? ' class="mosaic__large"' : ""}>
          <a class="mosaic__link media ${i === 0 ? "ratio-4x5" : "ratio-3x2"}" href="/portfolio#${p.id}">${picture(p, i === 0 ? "(min-width: 640px) 58vw, 100vw" : "(min-width: 640px) 42vw, 100vw")}</a>
          <figcaption>${esc(p.caption)}</figcaption>
        </figure>`).join("\n") + `\n      </div>`;
}

/* Portfolio: filter chips + grid. Each tile links to the large file, so it works without JS;
   js/site.js turns the links into a full-screen viewer and the chips into live filters. */
function renderPortfolio() {
  const chips = folio.categories
    .filter((c) => c.id === "all" || folio.items.some((p) => p.tags.includes(c.id)))
    .map((c) => `    <li><button class="chip" type="button" data-filter="${c.id}" aria-pressed="${c.id === "all"}">${esc(c.label)}</button></li>`).join("\n");
  const tiles = folio.items.map((p, i) => `    <li class="folio__item" id="${p.id}" data-tags="${p.tags.join(" ")}">
      <a class="folio__link" href="${PHOTO_DIR}${p.id}-1600.webp" data-viewer data-caption="${esc(p.caption)}" data-w="${realWidth(p, 1600)}" data-h="${Math.round(realWidth(p, 1600) * p.h / p.w)}">
        ${picture(p, "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 100vw", { eager: i < 3, high: i === 0 })}
        <span class="folio__caption">${esc(p.caption)}</span>
      </a>
    </li>`).join("\n");
  return `<ul class="chips" aria-label="Filter the portfolio">
${chips}
</ul>
<p class="folio__count small" aria-live="polite"><span data-folio-count>${folio.items.length}</span> photos</p>
<ul class="folio" data-folio>
${tiles}
</ul>`;
}

/* Proof strip: "Trusted by agents at" logo row. Logos are sized to equal visual area, not equal height. */
function renderClients(args = "") {
  const AREA = 3400, MAX_H = 44, MAX_W = 150;
  /* <!-- @clients id id ... --> picks and orders logos; no ids = all, in file order */
  const ids = args.split(/\s+/).filter(Boolean);
  const list = ids.length ? ids.map((id) => {
    const l = clients.logos.find((x) => x.id === id);
    if (!l) throw new Error(`unknown client logo "${id}"`);
    return l;
  }) : clients.logos;
  return `<ul class="client-logos">\n` + list.map((l) => {
    const ratio = l.w / l.h;
    let h = Math.sqrt(AREA / ratio); h = Math.min(h, MAX_H);
    let w = h * ratio; if (w > MAX_W) { w = MAX_W; h = w / ratio; }
    return `  <li><img src="/assets/logos/clients/${l.id}.png" alt="${esc(l.name)}" width="${Math.round(w)}" height="${Math.round(h)}" loading="lazy" decoding="async"></li>`;
  }).join("\n") + `\n</ul>`;
}

/* Home showcase (Aker preview): filter pills + fixed 4:3 tiles of photos, video loops and floor plans.
   Tiles link to the large file, so they work without JS; js/site.js adds the sliding filter
   indicator, hover previews and the lightbox. Filler is flagged "mock" and gets a MOCK-UP badge. */
const MOCK = '<span class="mock-badge">Mock-up</span>';
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
function renderShowcase() {
  const tabs = showcase.tabs.map((t, i) =>
    `    <button class="show-tabs__btn" type="button" data-show-filter="${t.id}" aria-pressed="${i === 0}">${esc(t.label)}</button>`).join("\n");
  const tiles = showcase.items.map((it) => {
    const tags = (it.all ? ["all"] : []).concat(it.tags).join(" ");
    const caption = `${it.town} · ${it.label}${it.mock ? " · Mock-up" : ""}`;
    let href, media, w = 1600, h = 1200;
    if (it.kind === "photo") {
      const p = photo(it.id);
      w = realWidth(p, 1600); h = Math.round(w * p.h / p.w);
      href = `${PHOTO_DIR}${p.id}-1600.webp`;
      media = picture(p, "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 80vw");
    } else if (it.kind === "video") {
      w = 960; h = 540;
      href = `/assets/video/showcase/${it.id}-540.mp4`;
      media = `<picture><source type="image/webp" srcset="/assets/video/showcase/${it.id}-poster.webp"><img src="/assets/video/showcase/${it.id}-poster.jpg" width="800" height="450" alt="${esc(it.alt)}" loading="lazy" decoding="async"></picture>
        <video class="show__video" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="${href}"></video>
        <span class="show__play" aria-hidden="true">${PLAY}</span>`;
    } else {
      w = 1200; h = 900;
      href = `/assets/photos/mockup/${it.id}.svg`;
      media = `<img class="show__plan" src="${href}" width="1200" height="900" alt="${esc(it.alt)}" loading="lazy" decoding="async">`;
    }
    return `    <li class="show__item" data-tags="${tags}"${it.all ? "" : " hidden"}>
      <a class="show__link media" href="${href}" data-show-open data-kind="${it.kind}" data-w="${w}" data-h="${h}" data-caption="${esc(caption)}">
        ${media}
      </a>
      <p class="show__cap"><span class="show__town">${esc(it.town)}</span> · ${esc(it.label)}${it.mock ? " " + MOCK : ""}</p>
    </li>`;
  }).join("\n");
  return `<div class="show-tabs" aria-label="Filter recent work">
  <div class="show-tabs__track">
${tabs}
    <span class="show-tabs__ind" aria-hidden="true"></span>
  </div>
</div>
<ul class="show" data-show>
${tiles}
</ul>`;
}

/* One photo in a fixed-ratio box: <!-- @photo id class class... [eager] --> */
function renderPhoto(args) {
  const [id, ...rest] = args.split(/\s+/);
  const eager = rest.includes("eager");
  const cls = rest.filter((c) => c !== "eager").join(" ");
  const sizes = cls.split(" ").includes("band") ? "100vw" : "(min-width: 1024px) 58vw, 100vw";  // full-bleed band (Aker preview)
  return `<div class="media ${cls}">${picture(photo(id), sizes, { eager })}</div>`;
}

const renderers = {
  photo: renderPhoto,
  "featured-work": renderFeatured,
  portfolio: renderPortfolio,
  clients: renderClients,
  showcase: renderShowcase,
  partial: (args) => {
    if (!(args in partials)) throw new Error(`unknown partial "${args}"`);
    return partials[args];
  },
  packages: renderPackages,
  compare: renderCompare,
  addons: renderAddons,
  "offers-schema": renderOffers,
};

// <!-- @name args --> ... <!-- /@name -->  (a function replacer, so "$151" is never read as a backreference)
const MARKER = /<!-- @([\w-]+)((?: [^>]*?)?) -->[\s\S]*?<!-- \/@\1(?: [^>]*?)? -->/g;

function processFile(file) {
  const before = readFileSync(file, "utf8");
  const html = before.replace(MARKER, (_, name, rawArgs) => {
    const args = rawArgs.trim();
    const render = renderers[name];
    if (!render) throw new Error(`${relative(root, file)}: unknown marker @${name}`);
    return `<!-- @${name}${args ? " " + args : ""} -->\n${render(args)}\n<!-- /@${name} -->`;
  });
  if (html !== before) {
    writeFileSync(file, html);
    console.log("built", relative(root, file));
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (!SKIP.has(name)) walk(p); }
    else if (name.endsWith(".html")) processFile(p);
  }
}
walk(root);
