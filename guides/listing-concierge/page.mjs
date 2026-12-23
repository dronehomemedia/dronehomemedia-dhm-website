/* Listing Concierge, with a package matcher (js/resources.js). Words and prices: content.json */
import { esc, money, closing, bookBtn, callBtn, guidePage, compare } from "../../design/components.mjs";

export default function (content) {
  const L = content;
  const costRows = [["You pay Coldwell Banker", ...L.options.map((o) => money(o.cb))], [`You pay DHM (${L.state} pricing)`, ...L.options.map((o) => money(o.dhm))], ["Total", ...L.options.map((o) => money(o.cb + o.dhm))]];
  const match = `      <div class="calc" data-match='${esc(JSON.stringify({ options: L.options, covers: L.covers, needs: Object.fromEntries(L.needs) }))}'>
        <fieldset class="needs"><legend>Check everything this listing needs</legend>
${L.needs.map(([id, t]) => `          <label><input type="checkbox" value="${id}"><span>${esc(t)}</span></label>`).join("\n")}
          <button class="summary__clear" type="button" data-clear>Clear</button>
        </fieldset>
        <div class="summary">
          <p class="eyebrow" data-out="label">Your package</p>
          <div aria-live="polite"><h3 data-out="name">Check what you need</h3>
          <p data-out="why">Or pick a package below to see its cost.</p></div>
          <div class="summary__plans" role="group" aria-label="Package">${L.options.map((o) => `<button class="chip" type="button" data-option="${o.id}" aria-pressed="false">${esc(o.short || o.name)}</button>`).join("")}</div>
          <dl>
            <div><dt>You pay Coldwell Banker</dt><dd data-out="cb">—</dd></div>
            <div><dt>You pay DHM<br><span class="small">${esc(L.state)} pricing</span></dt><dd data-out="dhm">—</dd></div>
            <div class="summary__total"><dt>Total</dt><dd data-out="total">—</dd></div>
          </dl>
          <p class="summary__note" data-out="note"></p>
        </div>
      </div>`;
  return guidePage("listing-concierge", {
    lead: "For Coldwell Banker agents. See which package fits your listing and what you'll pay in total.",
    list: [
      { id: "match", title: "Find your package", intro: `DHM prices here are for ${L.state} listings only. For other states, call <a data-phone href="tel:+16174106689">617-410-6689</a>.`, body: match },
      { id: "compare", title: "Compare all five", intro: "Coldwell Banker is paid at booking. DHM is paid by invoice.", body: compare("compare", L.options, [...costRows, ...L.comparison], null) },
    ],
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.options.forEach((o) => add(o.name, `${money(o.cb + o.dhm)} total. ${o.why}`, "#compare", "coldwell banker cb lc price cost invoice"));
}
