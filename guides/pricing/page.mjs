/* Pricing guides, one per region. Shared words and prices: services.json. Region, title and link settings: content.json */
import { esc, money, read, closing, bookBtn, callBtn, guidePage, pickCard, inclusions } from "../../design/components.mjs";

const priceList = read("guides/pricing/services.json");
/* The price list with one region's prices filled in */
export const servicesFor = (region) => {
  const pick = (p) => (p && typeof p === "object" ? p[region] : p);
  const rows = (a) => a.map(([n, d, p]) => [n, d, pick(p)]);
  return { packages: priceList.packages.map((p) => ({ ...p, price: pick(p.price) })), photos: rows(priceList.photos), video: rows(priceList.video), editing: rows(priceList.editing) };
};

export default function (content) {
  const S = servicesFor(content.region), c = content.contact;
  const cards = `      <ul class="packages" data-package-picker>
${S.packages.map((p) => pickCard(p, "price-pick", `            <p class="package__best">${esc(p.best_for)}</p>
            <p class="package__price">${money(p.price)}</p>
            ${inclusions(p.inclusions)}`)).join("\n")}
      </ul>`;
  const rows = (a) => `      <ul class="price-list">
${a.map(([n, d, p]) => `        <li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage(content.guide.id, {
    lead: esc(content.lead),
    list: [
      { id: "packages", title: "Packages", intro: "Photos, drone, floor plans and a property website together.", body: cards },
      { id: "photos", title: "Photos and 3D", intro: "Book one on its own or combine a few.", body: rows(S.photos) },
      { id: "video", title: "Video", intro: `For the listing and for social media. <a href="/resources/video-styles/">See video samples</a>`, body: rows(S.video) },
      { id: "editing", title: "Editing", intro: "Add these after the shoot.", body: rows(S.editing) },
    ],
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, c ? `<a class="button button--outline" href="mailto:${c.email}">${esc(c.label)}</a>` : callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  const S = servicesFor(content.region);
  S.packages.forEach((p) => add(`${p.name} package`, `${money(p.price)}. ${p.best_for}`, "#packages", "price cost listing bundle"));
  for (const id of ["photos", "video", "editing"]) S[id].forEach(([n, d, p]) => add(n, `${p}. ${d}`, `#${id}`, "price cost"));
}
