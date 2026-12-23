/* PDF version of the pricing guides */
import { esc, money } from "../../design/components.mjs";
import { list, prices } from "../../design/pdf.mjs";
import { servicesFor } from "./page.mjs";

export default function (content) {
  const S = servicesFor(content.region), c = content.contact;
  const part = (title, rows) => `<section><h2>${title}</h2>${prices(rows)}</section>`;
  return {
    lead: content.lead,
    body: `
    <section class="keep"><h2>Packages</h2><div class="cards">${S.packages.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)}</p><p>${esc(p.best_for)}</p>${list(p.inclusions)}</section>`).join("")}</div></section>
    ${part("Photos and 3D", S.photos)}${part("Video", S.video)}${part("Editing", S.editing)}
    ${c ? `<p>Questions? Email ${esc(c.email)}</p>` : ""}`,
  };
}
