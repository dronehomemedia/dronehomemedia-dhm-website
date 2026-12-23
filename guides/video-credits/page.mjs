/* Video credit plans, with a calculator (js/resources.js). Words and prices: content.json */
import { esc, money, plural, closing, bookBtn, callBtn, guidePage, pickCard } from "../../design/components.mjs";

export default function (content) {
  const C = content;
  const total = (p) => p.base + p.bonus;
  const cards = `      <ul class="packages packages--4" data-package-picker data-credit-plans>
${C.plans.map((p) => pickCard(p, "credit-pick", `            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">per month</p>
            <p class="package__best"><strong>${total(p)} credits</strong>${p.bonus ? `<br>${p.base} plus ${p.bonus} bonus` : ""}</p>
            <p class="package__delivery">${money(Math.round(p.price / total(p)))} per credit</p>`)).join("\n")}
      </ul>`;
  const calc = `      <div class="calc" data-calc data-value="${C.value}" data-plans='${JSON.stringify(C.plans.map((p) => ({ id: p.id, name: p.name, price: p.price, credits: total(p) })))}'>
        <ul class="price-list calc__list">
${C.services.map(([id, n, d, c]) => `          <li data-cost="${c}"><div><h3>${esc(n)}</h3><p>${esc(d)} · <strong>${plural(c, "credit")}</strong></p></div>
            <div class="stepper"><button type="button" data-step="-1" aria-label="Remove one: ${esc(n)}" disabled>−</button><output aria-label="${esc(n)} count">0</output><button type="button" data-step="1" aria-label="Add one: ${esc(n)}">+</button></div></li>`).join("\n")}
        </ul>
        <div class="summary">
          <h3>Your month</h3>
          <div class="summary__plans" role="group" aria-label="Plan">${C.plans.map((p) => `<button class="chip" type="button" data-plan="${p.id}" aria-pressed="${!!p.popular}">${esc(p.name)}</button>`).join("")}</div>
          <dl>
            <div><dt>Plan</dt><dd data-out="plan"></dd></div>
            <div><dt>Credits included</dt><dd data-out="included"></dd></div>
            <div><dt>Credits used</dt><dd data-out="used"></dd></div>
            <div class="summary__total"><dt data-out="left-label">Credits left</dt><dd data-out="left"></dd></div>
          </dl>
          <p class="summary__note" data-out="note" aria-live="polite"></p>
          <button class="summary__clear" type="button" data-clear>Clear</button>
        </div>
      </div>`;
  const rules = `      <ul class="grid grid--3 plain-list">
${C.rules.map(([t, d]) => `        <li class="rule"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n")}
      </ul>`;
  return guidePage("video-credits", {
    lead: `Pay monthly, then spend your credits on the videos below. Each credit is worth ${money(C.value)}.`,
    list: [
      { id: "plans", title: "Plans", intro: "Bigger plans come with bonus credits.", body: cards },
      { id: "calculator", title: "Calculator", intro: `Add the videos you'd like this month. We'll show which plan covers them. <a href="/resources/video-styles/">See video samples</a>`, body: calc },
      { id: "rules", title: "How it works", body: rules },
    ],
    close: closing("Want a plan?", "Talk to our team.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.plans.forEach((c) => add(`${c.name} credit plan`, `${money(c.price)} per month for ${c.base + c.bonus} credits.`, "#plans", "price cost monthly"));
  content.rules.forEach(([t, d]) => add(t, d, "#rules", "credits share transfer expire overage"));
}
