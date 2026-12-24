/*
 * Drone Home Media — the building blocks every resource guide is made from.
 * Change a block here and it changes on every guide. How the blocks look is set in design/styles/.
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
export const hubContent = read("guides/hub/content.json");
const order = hubContent.groups.flatMap((g) => g.guides);   // guides appear in this order everywhere
export const contentOf = Object.fromEntries(order.map((id) => [id, read(`guides/${id}/content.json`)]));
export const allGuides = order.map((id) => contentOf[id].guide);
/* Link-only guides ("hidden": true) are left out of the hub, search and "Other guides". A guide with a "key" has it in its
   web address and PDF name, so neither can be guessed. The key stays when a guide is shown again, so sent links keep working. */
for (const g of allGuides) {
  if (g.hidden && !/^[a-z0-9]{10,}$/.test(g.key || "")) throw new Error(`${g.id} is hidden, so it needs a "key": 10 or more random letters and numbers (try: openssl rand -hex 6)`);
  if (g.key) { g.path = `/resources/${g.id}-${g.key}`; if (g.pdf) g.pdf = `/assets/resources/pdf/${pdfName(g)}.pdf`; }
}
export function pdfName(g) { return `dhm-${g.id}${g.key ? `-${g.key}` : ""}`; }
export const guides = allGuides.filter((g) => !g.hidden);   // what visitors can find
const booking = read("data/packages.json").booking_url;
const SITE = "https://www.dronehomemedia.com";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const money = (n) => "$" + Number(n).toLocaleString("en-US");
export const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
export const EXT = 'target="_blank" rel="noopener noreferrer"';
export const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
export const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
export const CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>';
export const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
export const gurl = (g) => g.path || `/resources/${g.id}/`;   // three guides keep the URLs they have on the current site
export const guide = (id) => allGuides.find((g) => g.id === id);
export const partial = (n) => `<!-- @partial ${n} -->\n<!-- /@partial -->`;

/* ---------- Shared pieces ---------- */
export function page({ path, title, meta, crumbs, main, ld: more = [], js = [], hidden = false, bar = "booking-bar", big = false }) {
  const url = `${SITE}${path}`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
${partial("head")}
<script src="/js/resources.js" defer></script>${js.map((f) => `\n<script src="${f}" defer></script>`).join("")}
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
${hidden ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Drone Home Media">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/photos/og-home-2025-1200x630.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Aerial view of a harbor town and its waterfront on the New England coast">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>${more.map((x) => `\n<script type="application/ld+json">\n${JSON.stringify(x)}\n</script>`).join("")}
</head>
<body>
${partial("header")}
<main id="main"${big ? ' class="is-big"' : ""}>
${main}
</main>
${partial("footer")}
${partial(bar)}
</body>
</html>
`;
}
/* The one section header: a heading, then an optional line under it. Every section of every guide uses it. */
export const sectionHead = (id, title, intro = "") => `<div class="section-head">
        <h2 id="${id}-title">${esc(title)}</h2>${intro ? `\n        <p>${intro}</p>` : ""}
      </div>`;
export const section = ({ id, title, intro, body }, tone) => `
  <section class="section section--${tone} guide-section" id="${id}" aria-labelledby="${id}-title">
    <div class="container">
      ${sectionHead(id, title, intro)}
${body}
    </div>
  </section>`;
/* Sections in order, with White and Stone taking turns */
const flip = (tone) => (tone === "stone" ? "white" : "stone");
export const sections = (list, tone = "stone") => list.map((s, i) => section(s, i % 2 ? flip(tone) : tone) + (s.then || "")).join("");

/* The section menu builds itself from the section titles. menu: a shorter label (it must use the title's own words),
   or false to leave a section out. Four labels fit a phone without swiping. own: the owner set this page's labels, up to five,
   and they need not match the headings (the row then swipes on small phones). */
export function sectionMenu(list, own = false) {
  const items = list.filter((s) => s.menu !== false).map((s) => [s.id, s.menu || s.title, s.title]);
  const most = own ? 5 : 4;
  if (items.length > most) throw new Error(`section menu: ${items.length} labels, ${most} is the most (${items.map((x) => x[1]).join(", ")})`);
  if (!own) for (const [, label, title] of items) if (!title.toLowerCase().includes(label.toLowerCase())) throw new Error(`section menu: "${label}" is not part of the heading "${title}"`);
  return `
  <nav class="guide-nav" aria-label="On this page" data-guide-nav>
    <div class="container">
      <ul class="guide-nav__list">
${items.map(([id, label]) => `        <li><a href="#${id}">${esc(label)}</a></li>`).join("\n")}
      </ul>
    </div>
  </nav>`;
}

/* The last section. Returns a function, so a guide can add its links under the buttons */
export const closing = (eyebrow, heading, primary, secondary) => (links = "") => `
  <section class="closing" aria-labelledby="close-title">
    <div class="container">
      <div class="section__intro section__intro--center">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h2 id="close-title">${esc(heading)}</h2>
      </div>
      <div class="button-row">
        ${primary}
        ${secondary}
      </div>${links}
    </div>
  </section>`;
/* App store buttons, with each store's logo */
const APPLE = '<svg class="button__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
const GOOGLE_PLAY = '<svg class="button__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>';
export const storeButtons = (ios, android) => `<div class="button-row"><a class="button button--outline" data-app href="${ios}" ${EXT}>${APPLE}App Store</a><a class="button button--outline" data-app href="${android}" ${EXT}>${GOOGLE_PLAY}Google Play</a></div>`;
export const bookBtn = `<a class="button button--gold" data-book href="${booking}" ${EXT}>Book a shoot</a>`;
export const callBtn = `<a class="button button--outline" data-phone href="tel:+16174106689">Call 617-410-6689</a>`;

export const others = (id, tone) => section({ id: "other-guides", title: "Other guides", body: `      <ul class="areas">
${guides.filter((g) => g.id !== id).map((g) => `        <li><a href="${gurl(g)}">${esc(g.title)} ${ARROW}</a></li>`).join("\n")}
        <li><a href="/resources/">All resources ${ARROW}</a></li>
      </ul>` }, tone);

/* Download the PDF, or send the page to a client (js/resources.js: share sheet on phones, copies the link elsewhere).
   Quiet text links under the closing buttons, on every guide */
const guideLinks = (g) => `
      <p class="guide-links">${g.pdf ? `<a href="${esc(g.pdf)}" download>Download PDF</a><span aria-hidden="true">·</span>` : ""}<button type="button" data-copy-link>Share link</button><span class="small" role="status" data-copy-done></span></p>`;
/* The same two as outline buttons, for a hero that has them beside its gold button (Video styles) */
export const shareButtons = (id) => { const g = guide(id); return `<a class="button button--outline" href="${esc(g.pdf)}" download>Download PDF</a><button class="button button--outline" type="button" data-copy-link>Share link</button><span class="small" role="status" data-copy-done></span>`; };
/* One gold button in the hero, for a page with one thing to do first */
export const heroCta = (label, href) => `
        <div class="guide-hero__actions"><a class="button button--gold" href="${href}">${esc(label)}</a></div>`;
/* The 16:9 box beside a title. It holds a photo until there is a video, and keeps its size and place either way.
   video: { "src": "...", "title": "...", "poster": "..." }. An .mp4 plays in the page; any other address is an embed (Vimeo, YouTube, Wistia) */
export function heroMedia({ photo, video }) {
  if (!video) return `<!-- @photo ${photo} ratio-16x9 eager -->\n<!-- /@photo -->`;
  const inner = /\.mp4($|\?)/.test(video.src)
    ? `<video controls playsinline preload="none"${video.poster ? ` poster="${esc(video.poster)}"` : ""} src="${esc(video.src)}" aria-label="${esc(video.title)}"></video>`
    : `<iframe src="${esc(video.src)}" title="${esc(video.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  return `<div class="media ratio-16x9">${inner}</div>`;
}
/* A deck of photos (data/portfolio.json ids): one in front, the rest tucked behind it, going round without an end (js/resources.js).
   "id@x% y%" is a 4:5 card filled around that point; without the point the card keeps the photo's own wide shape (groups).
   Without JavaScript it is a plain row to scroll */
export const deck = (label, ids) => `      <div class="deck" data-deck>
        <ul class="deck__cards" tabindex="0" aria-label="${esc(label)}">${ids.map((x) => x.split("@")).map(([id, at]) => `<li class="deck__card${at ? "" : " deck__card--wide"}"${at ? ` style="--at:${at}"` : ""}><!-- @photo ${id} tile -->\n<!-- /@photo --></li>`).join("\n")}</ul>
      </div>`;
/* Choices that swap what is shown below them. Without JavaScript every panel shows: [{ id, label, body }] */
export const tabs = (label, items) => `      <div data-tabs>
        <ul class="chips goals" aria-label="${esc(label)}" hidden>${items.map((t, i) => `<li><button class="chip" type="button" data-tab="use-${t.id}" aria-pressed="${!i}">${esc(t.label)}</button></li>`).join("")}</ul>
${items.map((t) => `        <div class="tab" id="use-${t.id}">${t.body}</div>`).join("\n")}
      </div>`;
/* A vertical (9:16) video with the content it illustrates beside it. Nothing loads until it is played */
export const videoBeside = (v, body) => `      <div class="video-beside">
        <div class="media video-beside__video"><video controls playsinline preload="none" poster="${esc(v.poster)}" src="${esc(v.src)}" aria-label="${esc(v.title)}"></video></div>
${body}
      </div>`;
/* A whole guide: hero, section menu, sections, other guides, closing.
   list: [{ id, title, intro, menu, body }]   tone: background of the first section   media: picture or video beside the title
   back: false hides the link to Resources   actions: a button under the title (heroCta)   ownMenu: see sectionMenu   bar: the phone bar (partials/)
   top: a strip between the menu and the first section   under: a strip between the hero and the menu   big: larger type, for pages shown on a screen in a room
   othersLast: other guides after the closing   a section's "then": a band right after it   after: anything that isn't a section (dialogs) */
export function guidePage(id, { lead, media, top = "", list, tone = "stone", after = "", close, ld, js, back = true, actions = "", ownMenu = false, bar, under = "", big = false, othersLast = false }) {
  const g = guide(id), path = g.path || `/resources/${id}`;
  const main = `
  <div class="guide-hero${media ? " guide-hero--media" : ""}">
    <div class="container">
      <div>
${back ? `        <a class="guide-hero__back" href="/resources/">Resources</a>\n` : ""}        <h1>${esc(g.h1)}</h1>
        <p class="lead">${lead}</p>${actions}
      </div>${media ? `\n${media}` : ""}
    </div>
  </div>${under}${sectionMenu(list, ownMenu)}${top}${sections(list, tone)}
${after}${othersLast ? `${close(guideLinks(g))}${others(id, "stone")}` : `${others(id, list.length % 2 ? flip(tone) : tone)}
${close(guideLinks(g))}`}
`;
  return page({ path, title: `${g.page_title || g.h1} | Drone Home Media`, meta: g.meta, crumbs: [["Home", "/"], ["Resources", "/resources"], [g.title, path]], main, ld, js, hidden: g.hidden, bar, big });
}

export const cell = (v, attrs = "") => v === null ? `<td${attrs}><span aria-hidden="true">—</span><span class="visually-hidden">Not included</span></td>`
  : v === true ? `<td${attrs}><span class="compare__check">${CHECK}<span class="visually-hidden">Included</span></span></td>` : `<td${attrs}>${esc(v)}</td>`;
/* Table roles, because the phone layout uses CSS flex and some screen readers then lose the table */
export const tableRoles = (html) => html.replace("<table>", '<table role="table">').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="col"/g, '<th role="columnheader" scope="col"').replace(/<th scope="row"/g, '<th role="rowheader" scope="row"').replace(/<td/g, '<td role="cell"');
export function compare(id, cols, rows, selected, first = "What you get") {
  const a = (i) => ` data-pkg="${cols[i].id}"${cols[i].id === selected ? ' class="is-selected"' : ""}`;
  return tableRoles(`      <div class="compare${cols.length > 3 ? " compare--wide" : ""}" role="region" aria-labelledby="${id}-title">
        <table>
          <thead><tr><th scope="col">${first}</th>${cols.map((c, i) => `<th scope="col"${a(i)}>${c.short && cols.length > 3 ? `<span class="compare__long">${esc(c.name)}</span><span class="compare__short">${esc(c.short)}</span>` : esc(c.name)}</th>`).join("")}</tr></thead>
          <tbody>
${rows.map(([h, ...v]) => `            <tr><th scope="row">${esc(h)}</th>${v.map((x, i) => cell(x, a(i))).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>`);
}
/* DHM's number inside a sentence becomes a link that calls */
const withPhone = (t) => esc(t).replace("617-410-6689", '<a data-phone href="tel:+16174106689"><strong>617-410-6689</strong></a>');
/* Missing content. [TODO] lines and wanted() blocks show in the project and are left out of the published copy (scripts/export-resources.mjs) */
const todoLine = (t) => `\n          <p><span class="todo">[TODO: ${esc(t)}]</span></p>\n        `;
const wanted = (html) => `<!-- wanted -->${html}<!-- /wanted -->`;
/* Short facts side by side: a title, a line or two, and optionally what is still missing */
export const facts = (items, cols = 3) => `      <ul class="grid grid--${cols} plain-list facts">
${items.map(([t, d, missing]) => `        <li class="rule"><h3>${esc(t)}</h3><p>${withPhone(d)}</p>${missing ? todoLine(missing) : ""}</li>`).join("\n")}
      </ul>`;
/* Numbered next steps, each with an optional link: [title, text, [label, href]] */
export const nextSteps = (items) => `      <ol class="steps steps--next">
${items.map(([t, d, link]) => `        <li><h3>${esc(t)}</h3><p>${esc(d)}</p>${link ? `<a class="arrow-link" href="${link[1]}">${esc(link[0])} ${ARROW}</a>` : ""}</li>`).join("\n")}
      </ol>`;
/* A letter to the reader, with a team photo (a data/portfolio.json id) and DHM's numbers beside it */
export const letter = (paragraphs, signature, stats, photo) => `      <div class="letter">
        <div>${paragraphs.map((p) => `<p>${withPhone(p)}</p>`).join("")}<p class="letter__sign">${esc(signature)}</p></div>
        <div class="letter__side">${photo ? `<!-- @photo ${photo} ratio-3x2 -->\n<!-- /@photo -->` : wanted(`<div class="media media--placeholder ratio-3x2"><span class="todo">[TODO: DHM team photo]</span></div>`)}
        <ul class="proof__stats">${stats.map(([n, l]) => `<li class="proof__stat"><span class="proof__number">${esc(n)}</span><span class="proof__label">${esc(l)}</span></li>`).join("")}</ul></div>
      </div>`;
/* Brokerage logos, then press names */
export const proofStrip = (press) => `      <div class="proof__clients">
        <span class="eyebrow">Trusted by agents at</span>
        <!-- @clients -->
<!-- /@clients -->
      </div>
      <div class="proof__press">
        <span class="eyebrow">As featured in</span>
        <ul class="press-list">${press.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`;
/* Client quotes, three across: { quote, name, brokerage }. Real ones only; until then the row lists what is wanted */
export const quotes = (items, missing = []) => {
  const row = (cards) => `<ul class="grid grid--3 review-cards">${cards.map((c) => `<li><figure class="review-card">${c}</figure></li>`).join("")}</ul>`;
  return items.length ? row(items.map((q) => `<blockquote>“${esc(q.quote)}”</blockquote><figcaption>${esc(q.name)}, ${esc(q.brokerage)}</figcaption>`)) : wanted(row(missing.map((m) => `<span class="todo">[TODO: ${esc(m)}]</span>`)));
};
export const steps = (items) => `      <ol class="steps steps--4">
${items.map(([t, d]) => `        <li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n")}
      </ol>`;
export const faq = (items) => `      <ul class="faq">
${items.map((f) => `        <li><details><summary><h3>${esc(f.q)}</h3>${CHEV}</summary><p>${esc(f.a)}${f.link ? ` <a href="${f.link[1]}">${esc(f.link[0])}</a>` : ""}</p></details></li>`).join("\n")}
      </ul>`;
export const pickCard = (p, name, body) => `        <li class="package${p.popular ? " is-selected" : ""}" data-pkg="${p.id}">
          <input class="package__select visually-hidden" type="radio" name="${name}" id="pick-${p.id}" value="${p.id}" aria-labelledby="pkg-name-${p.id}"${p.popular ? " checked" : ""}>
          <div class="package__body">
            <div class="package__marker">${p.popular ? `<span class="eyebrow">${esc(p.label || "Most popular")}</span>` : ""}</div>
            <h3 id="pkg-name-${p.id}">${esc(p.name)}</h3>
${body}
          </div>
        </li>`;
export const inclusions = (list, strong) => `<ul class="package__list">${list.map((i) => `<li>${CHECK}<span>${i === strong ? `<strong>${esc(i)}</strong>` : esc(i)}</span></li>`).join("")}</ul>`;
