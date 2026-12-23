/* PDF version of this guide */
import { esc } from "../../design/components.mjs";
import { steps, prices } from "../../design/pdf.mjs";

export default function (W) {
  const one = (rows) => prices(rows).replace('"prices"', '"prices one"');
  const facts = (a) => steps(a).replace(/ol/g, "ul");
  const part = (title, intro, body) => `<section class="keep"><h2>${esc(title)}</h2><p>${esc(intro)}</p>${body}</section>`;
  return {
    lead: W.lead,
    body: `
    <section class="keep"><h2>${esc(W.letter.title)}</h2>${W.letter.body.map((p) => `<p>${esc(p)}</p>`).join("")}<p><strong>${esc(W.letter.signature)}</strong></p><p><strong>As featured in</strong> ${W.press.map(esc).join(", ")}</p></section>
    ${part(W.next.title, W.next.intro, steps(W.next.steps))}
    ${part("Shoot day", "What to expect at the property, and how long we'll be there.", facts(W.expect) + one(W.shoot))}
    ${part("Delivery", "When your media arrives.", one(W.delivery) + facts(W.after))}
    ${part(W.why.title, W.why.intro, facts(W.why.reasons))}
    ${part(W.policies.title, W.policies.promise, one(W.fees))}`,
  };
}
