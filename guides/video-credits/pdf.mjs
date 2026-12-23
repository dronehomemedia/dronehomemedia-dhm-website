/* PDF version of this guide */
import { esc, money } from "../../design/components.mjs";
import { steps, prices } from "../../design/pdf.mjs";

export default function (C) {
  const total = (p) => p.base + p.bonus;
  return {
    lead: `Pay monthly, then spend your credits on the videos below. Each credit is worth ${money(C.value)}.`,
    body: `
    <div class="cards cards--4">${C.plans.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)} <span>per month</span></p><p><strong>${total(p)} credits</strong>${p.bonus ? `<br>${p.base} plus ${p.bonus} bonus` : ""}</p><p>${money(Math.round(p.price / total(p)))} per credit</p></section>`).join("")}</div>
    <section class="keep"><h2>What each video costs</h2>${prices(C.services.map(([, n, d, c]) => [n, d, `${c} ${c === 1 ? "credit" : "credits"}`]))}</section>
    <section class="keep"><h2>How it works</h2>${steps(C.rules).replace(/ol/g, "ul")}</section>`,
  };
}
