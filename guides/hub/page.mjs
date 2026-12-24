/* The /resources page: search, a card for every guide, and quick answers. Groups and order: content.json */
import { hubContent, contentOf, guides, esc, gurl, guide, page, section, sections, sectionMenu, closing, bookBtn, callBtn, faq } from "../../design/components.mjs";

/* What the search finds: every guide, the quick answers, then what each guide lists itself (its search function) */
const pages = Object.fromEntries(await Promise.all(guides.map(async (g) => [g.id, await import(`../${g.id}/page.mjs`)])));
const index = [];
const add = (g, t, d, h, k = "") => index.push({ g, t, d, h, k });
guides.forEach((g) => add("Guide", g.title, g.summary, gurl(g), g.id === "home-prep" ? "seller checklist staging clean white label logo branded home preparation" : g.h1));
hubContent.answers.forEach((a, i) => add("Quick answer", a.q, a.a, a.link ? a.link[1] : `#answer-${i + 1}`, "delivery turnaround how long"));
guides.forEach((g) => pages[g.id].search(contentOf[g.id], (t, d, h, k) => add(g.title, t, d, gurl(g) + h, k)));

export default function () {
  const thumb = (g) => g.photo ? `<!-- @photo ${g.photo} ratio-3x2 -->\n<!-- /@photo -->` : `<div class="media ratio-3x2"><img src="${g.photo_src}" width="1200" height="652" alt="${esc(g.photo_alt)}" loading="lazy" decoding="async"></div>`;
  const card = (g) => `        <li class="guide-card">
          <div class="guide-card__media">${thumb(g)}</div>
          <h3><a href="${gurl(g)}">${esc(g.title)}</a></h3>
          <p>${esc(g.summary)}</p>
        </li>`;
  const cards = (ids) => `      <ul class="guides">\n${ids.map((id) => card(guide(id))).join("\n")}\n      </ul>`;
  let n = 0;
  const list = [
    ...hubContent.groups.map((g) => ({ id: g.id, title: g.title, intro: g.intro, body: cards(g.guides.filter((id) => !guide(id).hidden)) })),
    { id: "answers", title: "Quick answers", body: `${faq(hubContent.answers).replace(/<li><details>/g, () => `<li id="answer-${++n}"><details>`)}
      <p class="guides__more"><a href="${gurl(guide("faqs"))}">See all FAQs</a></p>` },
  ];
  const main = `
  <div class="guide-hero">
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
${index.map((r) => `        <li hidden data-t="${esc(r.t.toLowerCase())}" data-k="${esc(`${r.t} ${r.g} ${r.d} ${r.k}`.toLowerCase())}"><a href="${r.h}"><span class="results__group">${esc(r.g)}</span><strong>${esc(r.t)}</strong>${r.d ? `<span class="results__detail">${esc(r.d)}</span>` : ""}</a></li>`).join("\n")}
      </ul>
      <p data-results-none hidden>Nothing matches that. Try another word, or call us at <a data-phone href="tel:+16174106689">617-410-6689</a>.</p>
    </div>
  </section>
  <div data-hub>${sectionMenu(list)}${sections(list)}
  </div>
${closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn)()}
`;
  return page({ path: "/resources", title: "Resources for Agents | Drone Home Media", meta: "Guides for agents working with Drone Home Media: video styles and prices, the home prep guide, the DHM app, social media packages, booking and FAQs.", crumbs: [["Home", "/"], ["Resources", "/resources"]], main });
}
