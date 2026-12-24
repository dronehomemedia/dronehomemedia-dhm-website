/* PDF version of this guide */
import { esc } from "../../design/components.mjs";
import { photo, list } from "../../design/pdf.mjs";

export default function (V) {
  return {
    lead: V.lead,
    body: `
    <div class="cols">${V.styles.map((s) => `<section class="item style"><img src="${photo(`assets/resources/video/cards/${s.id}-480.webp`)}" alt=""><div><h2>${esc(s.name)}</h2><p class="price">${esc(s.price)} <span>${esc(s.unit)}</span></p></div><p>${esc(s.benefit)}</p>${list(s.inclusions)}</section>`).join("")}</div>`,
  };
}
