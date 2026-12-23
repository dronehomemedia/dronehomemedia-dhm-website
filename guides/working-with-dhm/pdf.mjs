/* PDF version of this guide */
import { steps, prices } from "../../design/pdf.mjs";

export default function (W) {
  return {
    lead: "What to expect, from booking to delivery.",
    body: `
    <section class="keep"><h2>How it works</h2>${steps(W.steps)}</section>
    ${[["Shoot day", "How long we’ll be at the property.", "shoot"], ["Delivery", "When your media arrives.", "delivery"], ["Changes", "Rescheduling, cancellations and weather.", "fees"]].map(([t, d, k]) => `<section class="keep"><h2>${t}</h2><p>${d}</p>${prices(W[k]).replace('"prices"', '"prices one"')}</section>`).join("")}`,
  };
}
