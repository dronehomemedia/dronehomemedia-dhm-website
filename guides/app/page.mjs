/* DHM app: numbered steps with screenshots. Words and prices: content.json */
import { esc, EXT, closing, bookBtn, callBtn, guidePage } from "../../design/components.mjs";

export default function (content) {
  const A = content;
  const stores = `<div class="button-row"><a class="button button--outline" data-app href="${A.ios}" ${EXT}>App Store</a><a class="button button--outline" data-app href="${A.android}" ${EXT}>Google Play</a></div>`;
  const step = (s) => `      <div class="app-step${s.images.length ? "" : " app-step--text"}">
        <div>
          ${(s.body || []).map((b) => `<p>${b}</p>`).join("")}${s.list ? `<ol class="app-step__list">${s.list.map((l) => `<li>${l}</li>`).join("")}</ol>` : ""}${s.after ? `<p>${esc(s.after)}</p>` : ""}${s.stores ? stores : ""}
          ${s.note ? `<p class="callout"><strong>${esc(s.note[0])}:</strong> ${esc(s.note[1])}</p>` : ""}
        </div>
${s.images.length ? `        <div class="phones">${s.images.map(([f, alt, cap]) => `<figure><img src="/assets/resources/app/${f}.webp" width="484" height="960" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>\n` : ""}      </div>`;
  return guidePage("app", {
    lead: "Review and download your listing media, and place new orders, from your iPhone or Android phone.",
    tone: "white",
    list: A.steps.map((s, i) => ({ id: s.id, title: s.title, menu: s.menu, intro: `Step ${i + 1} of ${A.steps.length}`, body: step(s) })),
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.steps.forEach((s) => add(s.title, [...(s.body || []), ...(s.list || [])].join(" ").replace(/<[^>]+>/g, ""), `#${s.id}`, `app phone iphone android mobile ${s.id === "sign-in" ? "login log in" : ""} ${s.search}`));
}
