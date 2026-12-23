#!/usr/bin/env node
/*
 * Drone Home Media — resource guides.
 * Writes /resources/index.html and /resources/<guide>/index.html from data/resources.json.
 * Do not edit those pages by hand. The shared header, footer and photos are then filled in
 * by scripts/build.mjs, so run both:
 *   node scripts/build-resources.mjs && node scripts/build.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = JSON.parse(readFileSync(join(root, "data/resources.json"), "utf8"));
const booking = JSON.parse(readFileSync(join(root, "data/packages.json"), "utf8")).booking_url;
const SITE = "https://www.dronehomemedia.com";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const EXT = 'target="_blank" rel="noopener noreferrer"';
const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
const gurl = (g) => g.path || `/resources/${g.id}/`;   // three guides keep the URLs they have on the current site
const guide = (id) => D.guides.find((g) => g.id === id);
const partial = (n) => `<!-- @partial ${n} -->\n<!-- /@partial -->`;

/* ---------- Shared pieces ---------- */
function page({ path, title, meta, crumbs, main, ld: more = [], js = [] }) {
  const url = `${SITE}${path}`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
${partial("head")}
<script src="/js/resources.js" defer></script>${js.map((f) => `\n<script src="${f}" defer></script>`).join("")}
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
<link rel="canonical" href="${url}">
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
<main id="main">
${main}
</main>
${partial("footer")}
${partial("booking-bar")}
</body>
</html>
`;
}
const section = (id, tone, heading, body, intro = "") => `
  <section class="section section--${tone} guide-section" id="${id}" aria-labelledby="${id}-title">
    <div class="container">
      <h2 id="${id}-title">${esc(heading)}</h2>
${intro ? `      <p class="guide-section__intro">${intro}</p>\n` : ""}${body}
    </div>
  </section>`;

const closing = (eyebrow, heading, primary, secondary) => `
  <section class="closing" aria-labelledby="close-title">
    <div class="container">
      <div class="section__intro section__intro--center">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h2 id="close-title">${esc(heading)}</h2>
      </div>
      <div class="button-row">
        ${primary}
        ${secondary}
      </div>
    </div>
  </section>`;
const bookBtn = `<a class="button button--gold" data-book href="${booking}" ${EXT}>Book a shoot</a>`;
const callBtn = `<a class="button button--outline" data-phone href="tel:+16174106689">Call 617-410-6689</a>`;
const consultBtn = `<a class="button button--gold" href="${D.social.consult_url}" ${EXT}>Schedule a consultation</a>`;

const others = (id, tone) => section("other-guides", tone, "Other guides", `      <ul class="areas">
${D.guides.filter((g) => g.id !== id).map((g) => `        <li><a href="${gurl(g)}">${esc(g.title)} ${ARROW}</a></li>`).join("\n")}
        <li><a href="/resources/">All resources ${ARROW}</a></li>
      </ul>`);

const pdfBtn = (g) => g.pdf ? `\n      <a class="button button--outline guide-hero__pdf" href="${esc(g.pdf)}" download>Download PDF</a>` : "";
function guidePage(id, { lead, nav, body, close, lastTone, ld, js }) {
  const g = guide(id), path = g.path || `/resources/${id}`;
  const main = `
  <div class="guide-hero">
    <div class="container">
      <a class="guide-hero__back" href="/resources/">Resources</a>
      <h1>${esc(g.h1)}</h1>
      <p class="lead">${lead}</p>${pdfBtn(g)}
    </div>
  </div>
  <nav class="guide-nav" aria-label="On this page" data-guide-nav>
    <div class="container">
      <ul class="guide-nav__list">
${nav.map(([t, h]) => `        <li><a href="${h}">${esc(t)}</a></li>`).join("\n")}
      </ul>
    </div>
  </nav>
${body}
${others(id, lastTone === "stone" ? "white" : "stone")}
${close}
`;
  return page({ path, title: `${g.h1} | Drone Home Media`, meta: g.meta, crumbs: [["Home", "/"], ["Resources", "/resources"], [g.title, path]], main, ld, js });
}

const cell = (v, attrs = "") => v === null ? `<td${attrs}><span aria-hidden="true">—</span><span class="visually-hidden">Not included</span></td>`
  : v === true ? `<td${attrs}><span class="compare__check">${CHECK}<span class="visually-hidden">Included</span></span></td>` : `<td${attrs}>${esc(v)}</td>`;
function compare(id, cols, rows, selected, first = "What you get") {
  const a = (i) => ` data-pkg="${cols[i].id}"${cols[i].id === selected ? ' class="is-selected"' : ""}`;
  return `      <div class="compare${cols.length > 3 ? " compare--wide" : ""}" tabindex="0" role="region" aria-labelledby="${id}-title">
        <table>
          <thead><tr><th scope="col">${first}</th>${cols.map((c, i) => `<th scope="col"${a(i)}>${esc(c.name)}</th>`).join("")}</tr></thead>
          <tbody>
${rows.map(([h, ...v]) => `            <tr><th scope="row">${esc(h)}</th>${v.map((x, i) => cell(x, a(i))).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;
}
const steps = (items) => `      <ol class="steps steps--4">
${items.map(([t, d]) => `        <li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n")}
      </ol>`;
const faq = (items) => `      <ul class="faq">
${items.map((f) => `        <li><details><summary><h3>${esc(f.q)}</h3>${CHEV}</summary><p>${esc(f.a)}${f.link ? ` <a href="${f.link[1]}">${esc(f.link[0])}</a>` : ""}</p></details></li>`).join("\n")}
      </ul>`;
const pickCard = (p, name, body) => `        <li class="package${p.popular ? " is-selected" : ""}" data-pkg="${p.id}">
          <input class="package__select visually-hidden" type="radio" name="${name}" id="pick-${p.id}" value="${p.id}" aria-labelledby="pkg-name-${p.id}"${p.popular ? " checked" : ""}>
          <div class="package__body">
            <div class="package__marker">${p.popular ? '<span class="eyebrow">Most popular</span>' : ""}</div>
            <h3 id="pkg-name-${p.id}">${esc(p.name)}</h3>
${body}
          </div>
        </li>`;
const inclusions = (list) => `<ul class="package__list">${list.map((i) => `<li>${CHECK}<span>${esc(i)}</span></li>`).join("")}</ul>`;

/* ---------- Video styles ----------
   A gallery of tiles filtered by goal. Each tile opens that style's <dialog>: video, price and details together. */
const GRIP = { prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>', close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' };
function videoStyles() {
  const V = D.video_styles, g = guide("video-styles");
  const poster = (p) => `/assets/resources/video/${p}.webp`;
  const HP = "/assets/photos/hero-home-2025-";
  const set = (ext) => [640, 1024].map((w) => `${HP}poster-${w}.${ext} ${w}w`).join(", ");
  const tile = (s) => {
    const v = s.videos.find((x) => x.poster === s.cover);
    return `        <li class="reel" data-goals="${s.goals.join(" ")}">
          <a class="reel__link" href="#${s.id}" data-open="${s.id}" aria-haspopup="dialog">
            <span class="reel__frame" data-preview="${esc(v.src)}"><img src="${poster(s.cover)}" alt="" loading="lazy" decoding="async"><span class="clip__play">${PLAY}</span></span>
            <span class="reel__name">${esc(s.name)}</span>
            <span class="reel__line">${esc(s.line)}</span>
            <span class="reel__price">${esc(s.price)} <span>${esc(s.unit)}</span></span>
          </a>
        </li>`;
  };
  const sheet = (s, i) => {
    const n = V.styles.length, prev = V.styles[(i + n - 1) % n], next = V.styles[(i + 1) % n];
    const vids = [...s.videos].sort((a, b) => (b.poster === s.cover) - (a.poster === s.cover)), v = vids[0];
    return `  <dialog class="sheet" id="${s.id}" aria-labelledby="${s.id}-name">
    <div class="sheet__inner">
      <button class="viewer__btn sheet__close" type="button" data-close aria-label="Close ${esc(s.name)}">${GRIP.close}</button>
      <div class="sheet__media">
        <div class="stage stage--${v.shape}" data-stage></div>
        <div class="stage__picks" role="group" aria-label="${esc(s.name)} samples">
${vids.map((x, j) => `          <button class="stage__pick" type="button" data-src="${esc(x.src)}" data-poster="${poster(x.poster)}" data-shape="${x.shape}" aria-pressed="${j === 0}"><img src="${poster(x.poster)}" alt="" loading="lazy" decoding="async"><span>${esc(x.title)}</span></button>`).join("\n")}
        </div>
      </div>
      <div class="sheet__text">
        <h2 id="${s.id}-name" tabindex="-1">${esc(s.name)}</h2>
        <p class="guide-price">${esc(s.price)} <span>${esc(s.unit)}</span></p>
        <p>${esc(s.description)}</p>
        ${inclusions(s.inclusions)}
        <div class="button-row">${bookBtn}</div>
        <div class="sheet__nav">
          <button type="button" data-go="${prev.id}" aria-label="Previous style: ${esc(prev.name)}">${GRIP.prev}<span>${esc(prev.name)}</span></button>
          <button type="button" data-go="${next.id}" aria-label="Next style: ${esc(next.name)}"><span>${esc(next.name)}</span>${GRIP.next}</button>
        </div>
      </div>
    </div>
  </dialog>`;
  };
  const main = `
  <section class="hero-split hero-split--guide section--white" aria-labelledby="hero-title">
    <div class="container hero-split__grid">
      <div>
        <a class="guide-hero__back" href="/resources/">Resources</a>
        <h1 id="hero-title">${esc(g.h1)}</h1>
        <p class="lead">Nine ways to put a listing, or yourself, on film. Pick a goal, then tap a style to watch it.</p>${pdfBtn(g)}
      </div>
      <div class="media ratio-16x9">
        <picture>
          <source type="image/avif" sizes="(min-width: 1024px) 58vw, calc(100vw - 48px)" srcset="${set("avif")}">
          <source type="image/webp" sizes="(min-width: 1024px) 58vw, calc(100vw - 48px)" srcset="${set("webp")}">
          <img src="${HP}poster-1024.jpg" width="1024" height="576" fetchpriority="high" alt="Aerial view of a harbor town and its waterfront on the New England coast">
        </picture>
        <video id="hero-video" class="hero__video hero__video--split" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src-desktop="${HP}720.mp4" data-src-mobile="${HP}720.mp4"></video>
        <button class="hero__pause" type="button" data-video-toggle aria-controls="hero-video" aria-label="Pause background video" aria-pressed="false" hidden>
          <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
          <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    </div>
  </section>
  <section class="section section--stone" id="styles" aria-labelledby="styles-title">
    <div class="container">
      <h2 id="styles-title">I want to…</h2>
      <ul class="chips goals" aria-label="Filter video styles by goal">
${V.goals.map(([id, t]) => `        <li><button class="chip" type="button" data-goal="${id}" aria-pressed="${id === "all"}">${esc(t)}</button></li>`).join("\n")}
      </ul>
      <p class="visually-hidden" data-goal-count aria-live="polite"></p>
      <ul class="reels" data-reels>
${V.styles.map((s) => tile(s)).join("\n")}
      </ul>
    </div>
  </section>
  ${section("how", "white", "How it works", steps(V.steps)).trim()}
${V.styles.map(sheet).join("\n")}
  <noscript><style>.sheet { display: block; position: static; }</style></noscript>
${others("video-styles", "stone")}
${closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn)}
`;
  return page({ path: "/resources/video-styles", title: `${g.h1} | Drone Home Media`, meta: g.meta, crumbs: [["Home", "/"], ["Resources", "/resources"], [g.title, "/resources/video-styles"]], main });
}

/* ---------- App ---------- */
function app() {
  const A = D.app;
  const stores = `<div class="button-row"><a class="button button--outline" data-app href="${A.ios}" ${EXT}>App Store</a><a class="button button--outline" data-app href="${A.android}" ${EXT}>Google Play</a></div>`;
  const step = (s, i) => `
  <section class="app-step section--${i % 2 ? "stone" : "white"} guide-section" id="${s.id}" aria-labelledby="${s.id}-title">
    <div class="container app-step__grid${s.images.length ? "" : " app-step__grid--text"}">
      <div>
        <span class="eyebrow">Step ${i + 1}</span>
        <h2 id="${s.id}-title">${esc(s.title)}</h2>
        ${(s.body || []).map((b) => `<p>${b}</p>`).join("")}${s.list ? `<ol class="app-step__list">${s.list.map((l) => `<li>${l}</li>`).join("")}</ol>` : ""}${s.after ? `<p>${esc(s.after)}</p>` : ""}${s.stores ? stores : ""}
        ${s.note ? `<p class="callout"><strong>${esc(s.note[0])}:</strong> ${esc(s.note[1])}</p>` : ""}
      </div>
${s.images.length ? `      <div class="phones">${s.images.map(([f, alt, cap]) => `<figure><img src="/assets/resources/app/${f}.webp" width="484" height="960" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>\n` : ""}    </div>
  </section>`;
  return guidePage("app", {
    lead: "Review and download your listing media, and place new orders, from your iPhone or Android phone.",
    nav: [["Sign in", "#sign-in"], ["Orders", "#find-orders"], ["Download", "#download-all"], ["Place an order", "#place-order"]],
    body: A.steps.map(step).join(""),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
    lastTone: "stone",
  });
}

/* ---------- Social media packages ---------- */
function social() {
  const S = D.social;
  const cards = `      <ul class="packages" data-package-picker>
${S.packages.map((p) => pickCard(p, "social-pick", `            <p class="package__best">${esc(p.best_for)}</p>
            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">per month</p>
            ${inclusions(p.inclusions)}
            <a class="button ${p.popular ? "button--gold" : "button--outline"} package__cta" data-pkg="${p.id}" href="${S.consult_url}" ${EXT} aria-label="Get started with ${esc(p.name)}">Get started</a>`)).join("\n")}
      </ul>
      <p class="guide-note">Every package has a one-time ${S.onboarding_fee} onboarding fee. It covers your brand audit, account setup and portal setup.</p>
      <details class="more-detail"><summary><span id="compare-title">Compare every feature</span>${CHEV}</summary>
${compare("compare", S.packages, S.comparison, "accelerate")}
      </details>`;
  const extra = `      <ul class="price-list">
${S.extra_video.map(([n, d, p]) => `        <li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage("social-media-packages", {
    lead: "We plan, create and post for your real estate brand each week. You review and approve everything in a private client portal.",
    nav: [["Packages", "#packages"], ["Add-ons", "#extra-video"], ["How it works", "#how"], ["FAQs", "#questions"]],
    body: section("packages", "stone", "Choose a package", cards)
      + section("extra-video", "white", "Extra video", extra, "Add these to any social media package.")
      + section("how", "stone", "How it works", steps(S.steps))
      + section("questions", "white", "Common questions", faq(S.faqs.map(([q, a]) => ({ q, a })))),
    close: closing("Not sure which one fits?", "Talk it through with us.", consultBtn, `<a class="button button--outline" href="${S.onboarding_url}" ${EXT}>Start onboarding</a>`),
    lastTone: "white",
  });
}

/* ---------- Video credits ---------- */
function credits() {
  const C = D.credits;
  const total = (p) => p.base + p.bonus;
  const cards = `      <ul class="packages packages--4" data-package-picker data-credit-plans>
${C.plans.map((p) => pickCard(p, "credit-pick", `            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">per month</p>
            <p class="package__best"><strong>${total(p)} credits</strong>${p.bonus ? `<br>${p.base} plus ${p.bonus} bonus` : ""}</p>
            <p class="package__delivery">${money(Math.round(p.price / total(p)))} per credit</p>`)).join("\n")}
      </ul>`;
  const calc = `      <div class="calc" data-calc data-value="${C.value}" data-plans='${JSON.stringify(C.plans.map((p) => ({ id: p.id, name: p.name, price: p.price, credits: total(p) })))}'>
        <ul class="price-list calc__list">
${C.services.map(([id, n, d, c]) => `          <li data-cost="${c}"><div><h3>${esc(n)}</h3><p>${esc(d)} · <strong>${plural(c, "credit")}</strong></p></div>
            <div class="stepper"><button type="button" data-step="-1" aria-label="Remove one: ${esc(n)}" disabled>−</button><output aria-label="${esc(n)} count">0</output><button type="button" data-step="1" aria-label="Add one: ${esc(n)}">+</button></div></li>`).join("\n")}
        </ul>
        <div class="summary">
          <h3>Your month</h3>
          <div class="summary__plans" role="group" aria-label="Plan">${C.plans.map((p) => `<button class="chip" type="button" data-plan="${p.id}" aria-pressed="${!!p.popular}">${esc(p.name)}</button>`).join("")}</div>
          <dl>
            <div><dt>Plan</dt><dd data-out="plan"></dd></div>
            <div><dt>Credits included</dt><dd data-out="included"></dd></div>
            <div><dt>Credits used</dt><dd data-out="used"></dd></div>
            <div class="summary__total"><dt data-out="left-label">Credits left</dt><dd data-out="left"></dd></div>
          </dl>
          <p class="summary__note" data-out="note" aria-live="polite"></p>
          <button class="summary__clear" type="button" data-clear>Clear</button>
        </div>
      </div>`;
  const rules = `      <ul class="grid grid--3 plain-list">
${C.rules.map(([t, d]) => `        <li class="rule"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n")}
      </ul>`;
  return guidePage("video-credits", {
    lead: `Pay monthly, then spend your credits on the videos below. Each credit is worth ${money(C.value)}.`,
    nav: [["Plans", "#plans"], ["Calculator", "#calculator"], ["How it works", "#rules"]],
    body: section("plans", "stone", "Choose a plan", cards)
      + section("calculator", "white", "What do you need this month?", calc, `Add the videos you'd like. We'll show which plan covers them. <a href="/resources/video-styles/">See video samples</a>`)
      + section("rules", "stone", "How credits work", rules),
    close: closing("Want a plan?", "Talk to our team.", bookBtn, callBtn),
    lastTone: "stone",
  });
}

/* ---------- Listing Concierge ---------- */
function concierge() {
  const L = D.concierge;
  const costRows = [["You pay Coldwell Banker", ...L.options.map((o) => money(o.cb))], [`You pay DHM (${L.state} pricing)`, ...L.options.map((o) => money(o.dhm))], ["Total", ...L.options.map((o) => money(o.cb + o.dhm))]];
  const match = `      <div class="calc" data-match='${esc(JSON.stringify({ options: L.options, covers: L.covers, needs: Object.fromEntries(L.needs) }))}'>
        <fieldset class="needs"><legend>Check everything this listing needs</legend>
${L.needs.map(([id, t]) => `          <label><input type="checkbox" value="${id}"><span>${esc(t)}</span></label>`).join("\n")}
          <button class="summary__clear" type="button" data-clear>Clear</button>
        </fieldset>
        <div class="summary">
          <p class="eyebrow" data-out="label">Your package</p>
          <div aria-live="polite"><h3 data-out="name">Check what you need</h3>
          <p data-out="why">Or pick a package below to see its cost.</p></div>
          <div class="summary__plans" role="group" aria-label="Package">${L.options.map((o) => `<button class="chip" type="button" data-option="${o.id}" aria-pressed="false">${esc(o.short || o.name)}</button>`).join("")}</div>
          <dl>
            <div><dt>You pay Coldwell Banker</dt><dd data-out="cb">—</dd></div>
            <div><dt>You pay DHM<br><span class="small">${esc(L.state)} pricing</span></dt><dd data-out="dhm">—</dd></div>
            <div class="summary__total"><dt>Total</dt><dd data-out="total">—</dd></div>
          </dl>
          <p class="summary__note" data-out="note"></p>
        </div>
      </div>`;
  return guidePage("listing-concierge", {
    lead: "For Coldwell Banker agents. See which package fits your listing and what you'll pay in total.",
    nav: [["Find your package", "#match"], ["Compare all five", "#compare"]],
    body: section("match", "stone", "What does this listing need?", match, `DHM prices here are for ${L.state} listings only. For other states, call <a data-phone href="tel:+16174106689">617-410-6689</a>.`)
      + section("compare", "white", "Compare all five options", compare("compare", L.options, [...costRows, ...L.comparison], null), "Coldwell Banker is paid at booking. DHM is paid by invoice."),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* ---------- Home prep guide ----------
   A short strip at the top jumps to the branding tool (js/brand-pdf.js), which sits after the checklist. */
function homePrep() {
  const P = D.prep, T = "/assets/resources/pdf/";
  const tool = `      <div class="brander" data-brander data-template="${T}home-prep-template.pdf" data-title="Home prep guide">
        <form class="brander__form" novalidate>
          <div class="field">
            <span class="label" id="logo-label">Your logo</span>
            <label class="drop" data-drop><input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" data-logo aria-labelledby="logo-label"><span><strong>Choose a file</strong><span class="drop__or"> or drop it here</span></span><span class="small">PNG, JPG or SVG</span></label>
            <p class="brander__file small" aria-live="polite"><span data-logo-name></span> <button class="summary__clear" type="button" data-logo-clear hidden>Remove logo</button></p>
          </div>
          <div class="field"><label for="brand-name">Your name or team</label><input id="brand-name" type="text" autocomplete="name" maxlength="80" data-name></div>
          <div class="field"><label for="brand-contact">Phone or email (optional)</label><input id="brand-contact" type="text" maxlength="80" data-contact></div>
          <p class="field__error" role="alert" data-brand-error hidden></p>
          <div class="button-row"><button class="button button--gold" type="submit">Download your guide</button><button class="button button--outline" type="button" data-share hidden>Share</button></div>
          <p class="brander__done" role="status" data-brand-done hidden></p>
          <p class="small brander__privacy">Your logo stays on your device. We don't upload or keep it.</p>
        </form>
        <div class="brander__paper" aria-hidden="true">
          <img src="/assets/resources/home-prep-page.webp" width="1020" height="1320" alt="" decoding="async">
          <span class="brander__empty">Your logo or name</span>
          <canvas class="brander__head" data-brand-head></canvas>
          <canvas class="brander__foot" data-brand-foot></canvas>
        </div>
      </div>
      <p class="brander__other">Other versions: <a href="${T}home-prep-guide.pdf" download data-prep-download="plain">No branding (PDF)</a> <a href="${T}dhm-home-prep-guide.pdf" download data-prep-download="dhm">DHM branding (PDF)</a></p>`;
  const strip = `
  <section class="strip section--stone" aria-labelledby="strip-title">
    <div class="container">
      <div><h2 id="strip-title">Make it yours</h2><p>Add your logo or name and share this guide with your sellers.</p></div>
      <a class="button button--outline" href="#brand">Add your logo</a>
    </div>
  </section>`;
  const list = (s) => `      <div class="prep">
        <div class="prep__groups prep__groups--${s.groups.length}">
${s.groups.map(([t, items]) => `          <div>${t ? `<h3>${esc(t)}</h3>` : ""}${inclusions(items)}</div>`).join("\n")}
        </div>
        <div class="prep__photo"><!-- @photo ${s.photo} ratio-3x2 -->\n<!-- /@photo --></div>
      </div>`;
  return guidePage("home-prep", {
    lead: "A checklist your seller can follow before the shoot.",
    nav: [...P.sections.map((s) => [s.title, `#${s.id}`]), ["Your brand", "#brand"]],
    body: strip + P.sections.map((s, i) => section(s.id, i % 2 ? "stone" : "white", `${s.title} checklist`, list(s), s.intro ? esc(s.intro) : "")).join("")
      + section("brand", "stone", "Add your logo or name", tool, "Download the guide with your branding and send it to your sellers."),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
    lastTone: "stone", js: ["/js/brand-pdf.js"],
  });
}

/* ---------- Working with DHM ---------- */
function working() {
  const W = D.working;
  const rows = (a) => `      <ul class="price-list price-list--one">
${a.map(([t, d, v]) => `        <li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(v)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage("working-with-dhm", {
    lead: "What to expect, from booking to delivery.",
    nav: [["How it works", "#how"], ["Shoot day", "#shoot-day"], ["Delivery", "#delivery"], ["Changes", "#changes"]],
    body: section("how", "stone", "How it works", `${steps(W.steps)}
      <p class="guides__more"><a href="${gurl(guide("home-prep"))}">Open the home prep guide</a></p>`)
      + section("shoot-day", "white", "How long a shoot takes", rows(W.shoot))
      + section("delivery", "stone", "When your media arrives", rows(W.delivery))
      + section("changes", "white", "Changes, cancellations and weather", rows(W.fees)),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
    lastTone: "white",
  });
}

/* ---------- FAQs ---------- */
function faqs() {
  const all = D.faqs.flatMap((f) => f.items);
  return guidePage("faqs", {
    lead: "Short answers about booking, shoots and your media.",
    nav: D.faqs.map((f) => [f.nav || f.title, `#${f.id}`]),
    body: D.faqs.map((f, i) => section(f.id, i % 2 ? "white" : "stone", f.title, faq(f.items))).join(""),
    close: closing("Still have a question?", "Talk to our team.", bookBtn, callBtn),
    lastTone: "white",
    ld: [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: all.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }],
  });
}

/* ---------- Hub ---------- */
function searchIndex() {
  const out = [];
  const add = (g, t, d, h, k = "") => out.push({ g, t, d, h, k });
  const G = (id) => [guide(id).title, gurl(guide(id))];
  let [n, p] = G("video-styles");
  D.guides.forEach((g) => add("Guide", g.title, g.summary, gurl(g), g.id === "home-prep" ? "seller checklist staging clean white label logo branded home preparation" : g.h1));
  D.answers.forEach((a, i) => add("Quick answer", a.q, a.a, a.link ? a.link[1] : `#answer-${i + 1}`, "delivery turnaround how long"));
  D.video_styles.styles.forEach((s) => add(n, s.name, `${s.price} ${s.unit}. ${s.line}.`, `${p}#${s.id}`, `video price cost ${s.best_for.join(" ")} ${s.inclusions.join(" ")}`));
  [n, p] = G("app");
  D.app.steps.forEach((s) => add(n, s.title, [...(s.body || []), ...(s.list || [])].join(" ").replace(/<[^>]+>/g, ""), `${p}#${s.id}`, `app phone iphone android mobile ${s.id === "sign-in" ? "login log in" : ""} ${s.short}`));
  [n, p] = G("social-media-packages");
  D.social.packages.forEach((s) => add(n, s.name, `${money(s.price)} per month. ${s.best_for}`, `${p}#packages`, `price cost instagram facebook linkedin ${s.inclusions.join(" ")}`));
  D.social.extra_video.forEach(([t, d, c]) => add(n, `${t} add-on`, `${c}. ${d}.`, `${p}#extra-video`, "extra video price cost"));
  D.social.faqs.forEach(([q, a]) => add(n, q, a, `${p}#questions`));
  [n, p] = G("video-credits");
  D.credits.plans.forEach((c) => add(n, `${c.name} credit plan`, `${money(c.price)} per month for ${c.base + c.bonus} credits.`, `${p}#plans`, "price cost monthly"));
  D.credits.rules.forEach(([t, d]) => add(n, t, d, `${p}#rules`, "credits share transfer expire overage"));
  [n, p] = G("listing-concierge");
  D.concierge.options.forEach((o) => add(n, o.name, `${money(o.cb + o.dhm)} total. ${o.why}`, `${p}#compare`, "coldwell banker cb lc price cost invoice"));
  [n, p] = G("home-prep");
  D.prep.sections.forEach((s) => add(n, `${s.title} checklist`, s.groups.flatMap((x) => x[1]).slice(0, 2).join(". ") + ".", `${p}#${s.id}`, s.groups.flat(2).join(" ")));
  [n, p] = G("working-with-dhm");
  D.working.fees.forEach(([t, , c]) => add(n, t, c, `${p}#changes`, "fee cancel cancellation reschedule weather rain policy"));
  [n, p] = G("faqs");
  const known = new Set(D.answers.map((a) => a.q));
  D.faqs.forEach((f) => f.items.filter((x) => !known.has(x.q)).forEach((x) => add(n, x.q, x.a, `${p}#${f.id}`)));
  return out;
}
function hub() {
  const thumb = (g) => g.photo ? `<!-- @photo ${g.photo} ratio-3x2 -->\n<!-- /@photo -->` : `<div class="media ratio-3x2"><img src="${g.photo_src}" width="1200" height="652" alt="${esc(g.photo_alt)}" loading="lazy" decoding="async"></div>`;
  const WORK = ["home-prep", "app", "working-with-dhm", "faqs"];
  const card = (g) => `        <li class="guide-card">
          <div class="guide-card__media">${thumb(g)}</div>
          <h3><a href="${gurl(g)}">${esc(g.title)}</a></h3>
          <p>${esc(g.summary)}</p>
        </li>`;
  const main = `
  <div class="guide-hero guide-hero--hub">
    <div class="container">
      <h1>Resources for agents</h1>
      <p class="lead">Prices, samples and how-tos for working with Drone Home Media, all in one place.</p>
      <form class="finder" role="search" data-finder>
        <label for="finder">What are you looking for?</label>
        <input id="finder" type="search" autocomplete="off" placeholder="Try “reels” or “download photos”">
      </form>
    </div>
  </div>
  <section class="results" aria-labelledby="results-title" data-results hidden>
    <div class="container">
      <h2 class="visually-hidden" id="results-title">Search results</h2>
      <p class="small results__count" data-results-count aria-live="polite"></p>
      <ul class="results__list">
${searchIndex().map((r) => `        <li hidden data-t="${esc(r.t.toLowerCase())}" data-k="${esc(`${r.t} ${r.g} ${r.d} ${r.k}`.toLowerCase())}"><a href="${r.h}"><span class="results__group">${esc(r.g)}</span><strong>${esc(r.t)}</strong>${r.d ? `<span class="results__detail">${esc(r.d)}</span>` : ""}</a></li>`).join("\n")}
      </ul>
      <p data-results-none hidden>Nothing matches that. Try another word, or call us at <a data-phone href="tel:+16174106689">617-410-6689</a>.</p>
    </div>
  </section>
  <div data-hub>
  <section class="section section--stone" id="guides" aria-labelledby="guides-title">
    <div class="container">
      <h2 id="guides-title">Services and prices</h2>
      <ul class="guides">
${D.guides.filter((g) => !WORK.includes(g.id)).map(card).join("\n")}
      </ul>
    </div>
  </section>
  <section class="section section--white" id="working" aria-labelledby="working-title">
    <div class="container">
      <h2 id="working-title">Working with us</h2>
      <ul class="guides">
${WORK.map((id) => card(guide(id))).join("\n")}
      </ul>
    </div>
  </section>
  <section class="section section--stone" id="answers" aria-labelledby="answers-title">
    <div class="container">
      <h2 id="answers-title">Quick answers</h2>
${faq(D.answers).replace(/<li><details>/g, (() => { let i = 0; return () => `<li id="answer-${++i}"><details>`; })())}
      <p class="guides__more"><a href="${gurl(guide("faqs"))}">See all FAQs</a></p>
    </div>
  </section>
  </div>
${closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn)}
`;
  return page({ path: "/resources", title: "Resources for Agents | Drone Home Media", meta: "Guides for agents working with Drone Home Media: video styles and prices, the home prep guide, the DHM app, social media packages, booking and FAQs.", crumbs: [["Home", "/"], ["Resources", "/resources"]], main });
}

const pages = { "": hub(), "video-styles": videoStyles(), app: app(), "social-media-packages": social(), "video-credits": credits(), "listing-concierge": concierge(), "/home-preparation": homePrep(), "/working-with-drone-home-media": working(), "/frequently-asked-questions": faqs() };
for (const [id, html] of Object.entries(pages)) {
  const dir = id[0] === "/" ? join(root, id) : join(root, "resources", id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}
console.log(`wrote ${Object.keys(pages).length} resource pages`);
