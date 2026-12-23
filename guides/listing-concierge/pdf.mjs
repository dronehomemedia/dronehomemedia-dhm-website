/* PDF version of this guide */
import { esc, money } from "../../design/components.mjs";
import { table } from "../../design/pdf.mjs";

export default function (L) {
  return {
    lead: "For Coldwell Banker agents. See which package fits your listing and what you’ll pay in total.",
    body: `
    <p class="note"><strong>${esc(L.state)} only:</strong> DHM prices here are for ${esc(L.state)} listings. For other states, call 617-410-6689.</p>
    <section class="keep"><h2>What you’ll pay</h2><table><thead><tr><th scope="col">Package</th><th scope="col">Coldwell Banker</th><th scope="col">DHM</th><th scope="col">Total</th></tr></thead><tbody>${L.options.map((o) => `<tr><th scope="row">${esc(o.name)}<span>${esc(o.why)}</span></th><td>${money(o.cb)}</td><td>${money(o.dhm)}</td><td><strong>${money(o.cb + o.dhm)}</strong></td></tr>`).join("")}</tbody></table><p>Coldwell Banker is paid at booking. DHM is paid by invoice.</p></section>
    <section class="keep"><h2>Compare all five</h2>${table(L.options.map((o) => o.name), L.comparison)}</section>`,
  };
}
