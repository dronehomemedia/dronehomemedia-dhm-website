/* PDF version of this guide */
import { esc, money } from "../../design/components.mjs";
import { list, steps, photo } from "../../design/pdf.mjs";
import { seriesFacts } from "./page.mjs";

export default function (W) {
  return {
    lead: W.lead,
    body: `
    <div class="cards">${W.packages.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)}</p><p>Normally ${money(p.was)} · <strong>Save ${money(p.was - p.price)}</strong></p><p>${esc(p.best_for)}</p>${list(p.inclusions)}</section>`).join("")}</div>
    <p><strong>To book, email dronehomemedia@gmail.com. Offers end ${esc(W.ends)}.</strong> ${esc(W.after)}</p>
    <section class="keep"><h2>Video series</h2><p>${esc(W.series_intro)}</p>${steps(seriesFacts(W)).replace(/ol/g, "ul").replace('"steps"', '"steps steps--3"')}</section>
    <section class="keep"><h2>How it works</h2>${steps(W.steps)}</section>
    <section class="keep"><h2>Put them to work</h2><p>One session gives you content for everywhere clients see you.</p><div class="strip">${["lifestyle-loft-shirt", "lifestyle-porch-dog", "lifestyle-city-walk", "lifestyle-living-room"].map((id) => `<img src="${photo(`assets/photos/portfolio/${id}-1024.webp`)}" alt="">`).join("")}</div><div class="cols">${W.uses.map((u) => `<section><h3>${esc(u.label)}</h3>${list(u.tips)}</section>`).join("")}</div></section>`,
  };
}
