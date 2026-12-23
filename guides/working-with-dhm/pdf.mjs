/* PDF version of this guide */
import { esc } from "../../design/components.mjs";
import { steps, prices } from "../../design/pdf.mjs";

export default function (W) {
  const one = (rows) => prices(rows).replace('"prices"', '"prices one"');
  const facts = (a) => steps(a).replace(/ol/g, "ul");
  const part = (title, intro, body) => `<section class="keep"><h2>${title}</h2><p>${intro}</p>${body}</section>`;
  return {
    lead: W.lead,
    body: `
    <section class="keep"><h2>Thank you for choosing us</h2>${W.letter.map((p) => `<p>${p}</p>`).join("")}<p><strong>${esc(W.signature)}</strong></p></section>
    ${part("Next steps", "Just booked? Do these three things.", steps(W.next))}
    ${part("Shoot day", "What to expect at the property, and how long we’ll be there.", facts(W.expect) + one(W.shoot))}
    ${part("Delivery", "When your media arrives.", one(W.delivery))}
    ${part("Why DHM", `Our mission: “${esc(W.mission[0].toLowerCase() + W.mission.slice(1))}”`, facts(W.why) + `<p><strong>As featured in</strong> ${W.press.map(esc).join(", ")}</p>`)}
    ${part("Changes", "Rescheduling, cancellations and weather.", one(W.fees))}`,
  };
}
