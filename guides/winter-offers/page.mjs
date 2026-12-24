/* Winter offers: lifestyle photography and social series promotion. Words, prices, end date: content.json.
   When the offers end: set "hidden": true (with a "key") in content.json, or remove it from guides/hub/content.json */
import { esc, money, closing, callBtn, guidePage, pickCard, inclusions, facts, heroMedia, videoBeside } from "../../design/components.mjs";

const EMAIL = "dronehomemedia@gmail.com";
const mail = (offer) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Winter offer: ${offer}`)}`;
export const seriesFacts = (W) => W.series.map(([t, name, d]) => [t, name ? `Like “${name}.” ${d}` : d]);

export default function (W) {
  const cards = `      <ul class="packages" data-package-picker>
${W.packages.map((p) => pickCard(p, "offer-pick", `            <p class="package__best">${esc(p.best_for)}</p>
            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">Normally ${money(p.was)} · Save ${money(p.was - p.price)}</p>
            ${inclusions(p.inclusions)}
            <a class="button ${p.popular ? "button--gold" : "button--outline"} package__cta" data-pkg="${p.id}" href="${mail(p.short)}" aria-label="Email us to book ${esc(p.short)}">Email us to book</a>`)).join("\n")}
      </ul>
${W.ends ? `      <p class="guide-note">Book by ${esc(W.ends)}.</p>` : '      <p><span class="todo">[TODO: date the offers end]</span></p>'}
`;
  const photos = `      <div class="grid grid--3">${W.photos.map((id) => `<!-- @photo ${id} ratio-3x2 -->\n<!-- /@photo -->`).join("\n")}</div>`;
  return guidePage("winter-offers", {
    bar: "offer-bar",
    lead: esc(W.lead),
    media: heroMedia(W.hero),
    list: [
      { id: "packages", title: "Packages", intro: "Photos, video, or both.", body: cards },
      { id: "photos", title: "Lifestyle photos", menu: "Photos", intro: esc(W.photos_intro), body: photos },
      { id: "series", title: "Video series", intro: esc(W.series_intro), body: videoBeside(W.video, facts(seriesFacts(W), 2)) },
    ],
    close: closing("Ready to refresh your brand this winter?", "Book your session.", `<a class="button button--gold" href="${mail("booking")}">Email us to book</a>`, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(W, add) {
  W.packages.forEach((p) => add(p.short, `${money(p.price)}, normally ${money(p.was)}. ${p.best_for}`, "#packages", `winter offer promotion sale price cost headshot portrait personal brand ${p.inclusions.join(" ")}`));
  W.series.forEach(([t, name, d]) => add(`Video series: ${t}`, d, "#series", `reels social ${name || ""}`));
}
