/* PDF version of this guide */
import { esc } from "../../design/components.mjs";
import { photo } from "../../design/pdf.mjs";

export default function (A) {
  return {
    lead: "Review and download your listing media, and place new orders, from your iPhone or Android phone.",
    body: A.steps.map((s, i) => `
    <section class="keep app"><div><p class="eyebrow">Step ${i + 1}</p><h2>${esc(s.title)}</h2>${(s.body || []).map((b) => `<p>${b}</p>`).join("")}${s.list ? `<ol>${s.list.map((l) => `<li>${l}</li>`).join("")}</ol>` : ""}${s.after ? `<p>${esc(s.after)}</p>` : ""}${s.stores ? `<p><a href="${A.ios}">App Store</a> &nbsp; <a href="${A.android}">Google Play</a></p>` : ""}${s.note ? `<p class="note"><strong>${esc(s.note[0])}:</strong> ${esc(s.note[1])}</p>` : ""}</div>
    ${s.images.length ? `<div class="phones">${s.images.map(([f, alt, cap]) => `<figure><img src="${photo(`assets/resources/app/${f}.webp`)}" alt="${esc(alt)}"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>` : ""}</section>`).join(""),
  };
}
