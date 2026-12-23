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
const guide = (id) => D.guides.find((g) => g.id === id);
const partial = (n) => `<!-- @partial ${n} -->\n<!-- /@partial -->`;

/* ---------- Shared pieces ---------- */
function page({ path, title, meta, crumbs, main }) {
  const url = `${SITE}${path}`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
${partial("head")}
<script src="/js/resources.js" defer></script>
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
</script>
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
${D.guides.filter((g) => g.id !== id).map((g) => `        <li><a href="/resources/${g.id}/">${esc(g.title)} ${ARROW}</a></li>`).join("\n")}
        <li><a href="/resources/">All resources ${ARROW}</a></li>
      </ul>`);

function guidePage(id, { lead, nav, body, close, lastTone }) {
  const g = guide(id);
  const main = `
  <div class="guide-hero">
    <div class="container">
      <a class="guide-hero__back" href="/resources/">Resources</a>
      <h1>${esc(g.h1)}</h1>
      <p class="lead">${lead}</p>${g.pdf ? `\n      <a class="button button--outline" href="${esc(g.pdf)}" ${EXT}>Download PDF</a>` : ""}
    </div>
  </div>
  <nav class="guide-nav" aria-label="On this page" data-guide-nav>
    <div class="container">
      <ul class="chips">
${nav.map(([t, h]) => `        <li><a class="chip" href="${h}">${esc(t)}</a></li>`).join("\n")}
      </ul>
    </div>
  </nav>
${body}
${others(id, lastTone === "stone" ? "white" : "stone")}
${close}
`;
  return page({ path: `/resources/${id}`, title: `${g.h1} | Drone Home Media`, meta: g.meta, crumbs: [["Home", "/"], ["Resources", "/resources"], [g.title, `/resources/${id}`]], main });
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

/* ---------- Video styles ---------- */
function videoStyles() {
  const V = D.video_styles;
  const table = `      <div class="compare compare--fit" tabindex="0" role="region" aria-labelledby="compare-title">
        <table>
          <thead><tr><th scope="col">Style</th><th scope="col">Price</th><th scope="col">Best for</th></tr></thead>
          <tbody>
${V.styles.map((s) => `            <tr><th scope="row"><a href="#${s.id}">${esc(s.name)}</a></th><td><strong>${esc(s.price)}</strong> <span class="compare__unit">${esc(s.unit)}</span></td><td>${esc(s.best_for_short)}</td></tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;
  const video = (s, v) => `<li class="clip clip--${v.shape}"><a class="clip__link" href="${esc(v.src)}" ${EXT} data-clip><img src="/assets/resources/video/${v.poster}.webp" alt="" loading="lazy" decoding="async"><span class="clip__play">${PLAY}</span><span class="visually-hidden">Play ${esc(s.name)} sample: ${esc(v.title)}</span></a><span class="clip__title">${esc(v.title)}</span></li>`;
  const style = (s) => {
    const vids = [...s.videos].sort((a, b) => a.shape.localeCompare(b.shape));
    const p = vids.filter((v) => v.shape === "portrait").length;
    return `      <article class="style" id="${s.id}" aria-labelledby="${s.id}-name">
        <div class="style__head">
          <h3 id="${s.id}-name">${esc(s.name)}</h3>
          <p class="guide-price">${esc(s.price)} <span>${esc(s.unit)}</span></p>
        </div>
        <ul class="clips clips--${Math.max(p, 2)}">${vids.map((v) => video(s, v)).join("")}</ul>
        <div class="style__text">
          <p>${esc(s.description)}</p>
          ${inclusions(s.inclusions)}
          <p class="style__best"><strong>Best for:</strong> ${esc(s.best_for.join(", "))}</p>
        </div>
      </article>`;
  };
  const cats = V.categories.map(([c, label], i) => section(c, i % 2 ? "stone" : "white", label, V.styles.filter((s) => s.category === c).map(style).join("\n"))).join("");
  return guidePage("video-styles", {
    lead: "Nine styles, from a quick reel to a full property tour. Press play on any sample to watch it here.",
    nav: [["Compare prices", "#compare"], ["Listing videos", "#listing"], ["Agent and brand", "#agent"], ["Community", "#community"], ["How it works", "#how"]],
    body: section("compare", "stone", "Compare prices", table, "Tap a style to see samples and what's included.") + cats + section("how", "stone", "How it works", steps(V.steps)),
    lastTone: "stone",
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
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
    nav: A.steps.map((s) => [s.short, `#${s.id}`]),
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
      <p class="guide-note">Every package has a one-time ${S.onboarding_fee} onboarding fee. It covers your brand audit, account setup and portal setup.</p>`;
  const extra = `      <ul class="price-list">
${S.extra_video.map(([n, d, p]) => `        <li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage("social-media-packages", {
    lead: "We plan, create and post for your real estate brand each week. You review and approve everything in a private client portal.",
    nav: [["Packages", "#packages"], ["Compare", "#compare"], ["Extra video", "#extra-video"], ["How it works", "#how"], ["Questions", "#questions"]],
    body: section("packages", "stone", "Choose a package", cards)
      + section("compare", "white", "Compare packages", compare("compare", S.packages, S.comparison, "accelerate"))
      + section("extra-video", "stone", "Extra video", extra, "Add these to any social media package.")
      + section("how", "white", "How it works", steps(S.steps))
      + section("questions", "stone", "Common questions", faq(S.faqs.map(([q, a]) => ({ q, a })))),
    close: closing("Not sure which one fits?", "Talk it through with us.", consultBtn, `<a class="button button--outline" href="${S.onboarding_url}" ${EXT}>Start onboarding</a>`),
    lastTone: "stone",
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
    nav: [["Plans", "#plans"], ["Calculator", "#calculator"], ["How credits work", "#rules"], ["Samples", "/resources/video-styles/"]],
    body: section("plans", "stone", "Choose a plan", cards)
      + section("calculator", "white", "What do you need this month?", calc, "Add the videos you'd like. We'll show which plan covers them.")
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
    body: section("match", "stone", "What does this listing need?", match, `DHM prices here are for ${L.state} listings.`)
      + section("compare", "white", "Compare all five options", compare("compare", L.options, [...costRows, ...L.comparison], null), "Coldwell Banker is paid at booking. DHM is paid by invoice."),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* ---------- Hub ---------- */
function searchIndex() {
  const out = [];
  const add = (g, t, d, h, k = "") => out.push({ g, t, d, h, k });
  const G = (id) => [guide(id).title, `/resources/${id}/`];
  let [n, p] = G("video-styles");
  D.guides.forEach((g) => add("Guide", g.title, g.summary, `/resources/${g.id}/`, g.h1));
  D.answers.forEach((a, i) => add("Quick answer", a.q, a.a, a.link ? a.link[1] : `#answer-${i + 1}`, "delivery turnaround how long"));
  D.video_styles.styles.forEach((s) => add(n, s.name, `${s.price} ${s.unit}. ${s.best_for_short}.`, `${p}#${s.id}`, `video price cost ${s.best_for.join(" ")} ${s.inclusions.join(" ")}`));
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
  D.more.forEach(([t, h]) => add("More from DHM", t, "", h, "prepare home staging checklist"));
  return out;
}
function hub() {
  const thumb = (g) => g.photo ? `<!-- @photo ${g.photo} ratio-3x2 -->\n<!-- /@photo -->` : `<div class="media ratio-3x2"><img src="${g.photo_src}" width="1200" height="652" alt="${esc(g.photo_alt)}" loading="lazy" decoding="async"></div>`;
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
      <h2 id="guides-title">Guides</h2>
      <ul class="guides">
${D.guides.map((g) => `        <li class="guide-row">
          <div class="guide-row__media">${thumb(g)}</div>
          <div class="guide-row__text">
            <h3><a href="/resources/${g.id}/">${esc(g.title)}</a></h3>
            <p>${esc(g.summary)}</p>
          </div>
          <ul class="guide-row__links" aria-label="Go straight to a part of ${esc(g.title)}">
${g.links.map(([t, h]) => `            <li><a href="/resources/${g.id}/${h}">${esc(t)}</a></li>`).join("\n")}
          </ul>
        </li>`).join("\n")}
      </ul>
    </div>
  </section>
  <section class="section section--white" id="answers" aria-labelledby="answers-title">
    <div class="container">
      <h2 id="answers-title">Quick answers</h2>
${faq(D.answers).replace(/<li><details>/g, (() => { let i = 0; return () => `<li id="answer-${++i}"><details>`; })())}
    </div>
  </section>
  <section class="section section--stone" aria-labelledby="more-title">
    <div class="container">
      <h2 id="more-title">More from DHM</h2>
      <ul class="areas">
${D.more.map(([t, h]) => `        <li><a href="${h}">${esc(t)} ${ARROW}</a></li>`).join("\n")}
      </ul>
    </div>
  </section>
  </div>
${closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn)}
`;
  return page({ path: "/resources", title: "Resources for Agents | Drone Home Media", meta: "Guides for agents working with Drone Home Media: video styles and prices, the DHM app, social media packages and video credit plans.", crumbs: [["Home", "/"], ["Resources", "/resources"]], main });
}

const pages = { "": hub(), "video-styles": videoStyles(), app: app(), "social-media-packages": social(), "video-credits": credits(), "listing-concierge": concierge() };
for (const [id, html] of Object.entries(pages)) {
  const dir = join(root, "resources", id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}
console.log(`wrote ${Object.keys(pages).length} resource pages`);
