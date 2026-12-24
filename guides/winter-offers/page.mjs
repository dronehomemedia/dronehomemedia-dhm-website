/* Winter offers: lifestyle photography and social series promotion. Words, prices, end date: content.json.
   When the offers end: set "hidden": true (with a "key") in content.json, or remove it from guides/hub/content.json */
import { sketch } from "./mockups.mjs";
import { player, month, scripts, plainTitle } from "./series.mjs";
import { esc, money, closing, callBtn, guidePage, pickCard, inclusions, heroMedia, heroCta, deck, tabs, steps } from "../../design/components.mjs";

const EMAIL = "dronehomemedia@gmail.com";
const mail = (offer) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Winter offer: ${offer}`)}&amp;body=${encodeURIComponent("Name:\r\nBrokerage:\r\nPhone:\r\nDates that work:\r\nLocation or series ideas:\r\n")}`;
export const seriesFacts = (W) => W.scripts.map((s) => [s.topic, plainTitle(s) ? `Like “${plainTitle(s).replace(/\?$/, "")}.” ${s.about}` : s.about]);

export default function (W) {
  const cards = `      <ul class="packages" data-package-picker>
${W.packages.map((p) => pickCard(p, "offer-pick", `            <p class="package__best">${esc(p.best_for)}</p>
            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">Normally ${money(p.was)} · Save ${money(p.was - p.price)}</p>
            ${inclusions(p.inclusions)}
            <a class="button ${p.popular ? "button--gold" : "button--outline"} package__cta" data-pkg="${p.id}" href="${mail(p.short)}" aria-label="Email us to book ${esc(p.short)}">Email us to book</a>`)).join("\n")}
      </ul>
${W.ends ? `      <p class="guide-note"><strong>Offers end ${esc(W.ends)}.</strong> ${esc(W.after)}</p>` : '      <p><span class="todo">[TODO: date the offers end]</span></p>'}
`;
  const uses = tabs("Where to use your photos and videos", W.uses.map((u) => ({ id: u.id, label: u.label, body: `<div class="use">${sketch(u)}
          <div><h3>${esc(u.title)}</h3>${u.hint ? `<p>${esc(u.hint)}</p>` : ""}${inclusions(u.tips)}</div></div>` })));
  return guidePage("winter-offers", {
    bar: "offer-bar",
    lead: esc(W.lead),
    actions: heroCta("Email us to book", mail("booking")),
    media: heroMedia(W.hero),
    list: [
      { id: "packages", title: "Packages", intro: "Photos, video, or both.", body: cards },
      { id: "photos", title: "Lifestyle photos", menu: "Photos", intro: esc(W.photos_intro), body: deck("Lifestyle photo examples", W.photos) },
      { id: "uses", title: "Put them to work", menu: false, intro: "One session gives you content for everywhere clients see you.", body: uses },
      { id: "series", title: "Video series", menu: "Video", intro: esc(W.series_intro), body: player(W.player) },
      { id: "month", title: "One shoot, a month of posts", menu: false, intro: esc(W.month.intro), body: month(W.month) },
      { id: "scripts", title: "Pick a script", menu: false, intro: esc(W.scripts_intro), body: scripts(W.scripts, EMAIL) },
      { id: "how", title: "How it works", body: steps(W.steps) },
    ],
    close: closing("Ready to refresh your brand this winter?", "Book your session.", `<a class="button button--gold" href="${mail("booking")}">Email us to book</a>`, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(W, add) {
  W.packages.forEach((p) => add(p.short, `${money(p.price)}, normally ${money(p.was)}. ${p.best_for}`, "#packages", `winter offer promotion sale price cost headshot portrait personal brand ${p.inclusions.join(" ")}`));
  W.uses.forEach((u) => add(`Lifestyle photos on ${u.label.toLowerCase()}`, u.title, "#uses", u.tips.join(" ")));
  W.scripts.forEach((s) => add(`Video script: ${s.topic}`, s.about, "#scripts", `video series reels social ideas ${plainTitle(s)}`));
}
