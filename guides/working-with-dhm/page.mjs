/* Working with DHM: a welcome letter for first-time clients, sent the day after their booking is confirmed.
   Words, hero photo or video, team photo and quotes: content.json */
import { esc, gurl, guide, closing, callBtn, guidePage, heroCta, heroMedia, facts, nextSteps, letter, proofStrip, quotes } from "../../design/components.mjs";

export default function (W) {
  const prep = gurl(guide("home-prep"));
  const rows = (a) => `      <ul class="price-list price-list--one">
${a.map(([t, d, v]) => `        <li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(v)}</strong></li>`).join("\n")}
      </ul>`;
  const L = W.letter;
  return guidePage("working-with-dhm", {
    back: false, ownMenu: true, bar: "prep-bar",
    lead: esc(W.lead),
    actions: heroCta(W.guide, "Open the home prep guide", prep),
    media: heroMedia(W.hero),
    list: [
      { id: "welcome", title: L.title, menu: false, body: `${letter(L.body, L.signature, W.stats, L.team_photo)}\n${proofStrip(W.press)}\n${quotes(W.quotes, W.quotes_wanted)}` },
      { id: "next-steps", title: W.next.title, menu: "Next steps", intro: esc(W.next.intro), body: nextSteps(W.next.steps.map(([t, d, l]) => [t, d, l && [l[0], gurl(guide(l[1]))]])) },
      { id: "shoot-day", title: "Shoot day", intro: "What to expect at the property, and how long we'll be there.", body: `${facts(W.expect, 2)}\n${rows(W.shoot)}` },
      { id: "delivery", title: "Delivery", intro: "When your media arrives.", body: `${rows(W.delivery)}\n${facts(W.after)}` },
      { id: "why-dhm", title: W.why.title, menu: "Why DHM", intro: esc(W.why.intro), body: facts(W.why.reasons) },
      { id: "policies", title: W.policies.title, menu: "Policies", intro: esc(W.policies.promise), body: rows(W.fees) },
    ],
    close: closing("Questions before your shoot?", "Talk to our team.", callBtn, `<a class="button button--outline" href="mailto:dronehomemedia@gmail.com">Email us</a>`),
  });
}

/* What the search on the resources page finds in this guide */
export function search(W, add) {
  W.next.steps.forEach(([t, d]) => add(t, d, "#next-steps", "new client first shoot welcome onboarding"));
  W.expect.forEach(([t, d]) => add(t, d, "#shoot-day", "shoot day arrive weather access"));
  W.why.reasons.forEach(([t, d]) => add(t, d, "#why-dhm", "why choose dhm different about"));
  W.fees.forEach(([t, , c]) => add(t, c, "#policies", "fee cancel cancellation reschedule weather rain policy"));
}
