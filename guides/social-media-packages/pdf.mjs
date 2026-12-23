/* PDF version of this guide */
import { esc, money } from "../../design/components.mjs";
import { list, steps, table, prices } from "../../design/pdf.mjs";

export default function (S) {
  return {
    lead: "We plan, create and post for your real estate brand each week. You review and approve everything in a private client portal.",
    body: `
    <div class="cards">${S.packages.map((p) => `<section class="card"><h2>${esc(p.name)}</h2><p class="price">${money(p.price)} <span>per month</span></p><p>${esc(p.best_for)}</p>${list(p.inclusions)}</section>`).join("")}</div>
    <p>Every package has a one-time ${esc(S.onboarding_fee)} onboarding fee. It covers your brand audit, account setup and portal setup.</p>
    <section class="keep"><h2>Compare every feature</h2>${table(S.packages.map((p) => p.name), S.comparison)}</section>
    <section class="keep"><h2>Add-ons</h2><p>Add extra video to any package.</p>${prices(S.extra_video)}</section>
    <section class="keep"><h2>How it works</h2>${steps(S.steps)}</section>
    <section><h2>FAQs</h2>${S.faqs.map(([q, a]) => `<div class="keep faq"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join("")}<p><a href="${esc(S.consult_url)}">Schedule a consultation</a></p></section>`,
  };
}
