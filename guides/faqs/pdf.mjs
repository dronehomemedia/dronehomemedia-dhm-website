/* PDF version of this guide */
import { esc } from "../../design/components.mjs";

export default function (F) {
  return {
    lead: "Short answers about booking, shoots and your media.",
    body: F.groups.map((f) => `<section><h2>${esc(f.title)}</h2>${f.items.map((x) => `<div class="keep faq"><h3>${esc(x.q)}</h3><p>${esc(x.a)}</p></div>`).join("")}</section>`).join(""),
  };
}
