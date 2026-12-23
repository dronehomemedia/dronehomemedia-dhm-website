/* Working with DHM: booking, shoot day, delivery and fees. Words and prices: content.json */
import { esc, gurl, guide, closing, bookBtn, callBtn, guidePage, steps } from "../../design/components.mjs";

export default function (content) {
  const W = content;
  const rows = (a) => `      <ul class="price-list price-list--one">
${a.map(([t, d, v]) => `        <li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(v)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage("working-with-dhm", {
    lead: "What to expect, from booking to delivery.",
    list: [
      { id: "how", title: "How it works", body: `${steps(W.steps)}
      <p class="guides__more"><a href="${gurl(guide("home-prep"))}">Open the home prep guide</a></p>` },
      { id: "shoot-day", title: "Shoot day", intro: "How long we'll be at the property.", body: rows(W.shoot) },
      { id: "delivery", title: "Delivery", intro: "When your media arrives.", body: rows(W.delivery) },
      { id: "changes", title: "Changes", intro: "Rescheduling, cancellations and weather.", body: rows(W.fees) },
    ],
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.fees.forEach(([t, , c]) => add(t, c, "#changes", "fee cancel cancellation reschedule weather rain policy"));
}
