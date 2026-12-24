/* PDF version of this guide */
import { esc, money } from "../../design/components.mjs";
import { list, steps } from "../../design/pdf.mjs";
import { seriesFacts } from "./page.mjs";

export default function (W) {
  return {
    lead: W.lead,
    body: `
    <div class="cards">${W.packages.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)}</p><p>Normally ${money(p.was)} · <strong>Save ${money(p.was - p.price)}</strong></p><p>${esc(p.best_for)}</p>${list(p.inclusions)}</section>`).join("")}</div>
    <p><strong>To book${W.ends ? ` by ${esc(W.ends)}` : ""},</strong> email dronehomemedia@gmail.com or call 617-410-6689. ${esc(W.photos_intro.replace("Use them", "Use your photos"))}</p>
    <section class="keep"><h2>Video series</h2><p>${esc(W.series_intro)}</p>${steps(seriesFacts(W)).replace(/ol/g, "ul").replace('"steps"', '"steps steps--3"')}</section>`,
  };
}
