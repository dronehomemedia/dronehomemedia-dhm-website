/* PDF versions of the home prep guide: DHM, no branding, and a template with a gap at the top and in the footer
   that js/brand-pdf.js fills with the agent's logo or name. The last two must stay free of any DHM mention. */
import { esc } from "../../design/components.mjs";
import { photo } from "../../design/pdf.mjs";

const boxes = (a) => `<ul class="boxes">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
export default function (P) {
  const body = `<img class="band" src="${photo("assets/photos/portfolio/living-room-leather-sofa-1024.webp")}" alt="">`
    + P.sections.map((s) => `<section class="keep prep-${s.id}"><h2>${esc(s.title)}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ""}<div class="g${s.groups.length}">${s.groups.map(([t, i]) => `<div>${t ? `<h3>${esc(t)}</h3>` : ""}${boxes(i)}</div>`).join("")}</div></section>`).join("");
  const version = (name, brand) => ({ name, brand, lead: P.intro, body, cls: "prep" });
  return [version("dhm-home-prep-guide", "dhm"), version("home-prep-guide", "none"), version("home-prep-template", "slot")];
}
