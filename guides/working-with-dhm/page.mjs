/* Working with DHM: the page new clients get after booking. A welcome letter, what to do now, what to expect,
   why DHM, and fees. Existing clients use it for times and policies. Words: content.json */
import { esc, gurl, guide, closing, callBtn, guidePage, facts, nextSteps, letter } from "../../design/components.mjs";

export default function (content) {
  const W = content;
  const rows = (a) => `      <ul class="price-list price-list--one">
${a.map(([t, d, v]) => `        <li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(v)}</strong></li>`).join("\n")}
      </ul>`;
  const proof = `      <div class="proof__press">
        <span class="eyebrow">As featured in</span>
        <ul class="press-list">${W.press.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
      <div class="proof__clients">
        <span class="eyebrow">Trusted by agents at</span>
        <!-- @clients -->
<!-- /@clients -->
      </div>`;
  return guidePage("working-with-dhm", {
    lead: esc(W.lead),
    media: "<!-- @photo estate-twilight-aerial ratio-3x2 eager -->\n<!-- /@photo -->",
    list: [
      { id: "welcome", title: "Thank you for choosing us", menu: false, body: letter([...W.letter, `Worked with us before? Go straight to <a href="#delivery">delivery times</a> or <a href="#changes">rescheduling and fees</a>.`], W.signature, W.stats) },
      { id: "next", title: "Next steps", intro: "Just booked? Do these three things.", body: nextSteps(W.next.map(([t, d, l]) => [t, d, l && [l[0], gurl(guide(l[1]))]])) },
      { id: "shoot-day", title: "Shoot day", intro: "What to expect at the property, and how long we'll be there.", body: `${facts(W.expect, 2)}\n${rows(W.shoot)}` },
      { id: "delivery", title: "Delivery", intro: "When your media arrives.", body: `${rows(W.delivery)}\n${facts(W.after)}` },
      { id: "why", title: "Why DHM", intro: `Our mission: “${esc(W.mission[0].toLowerCase() + W.mission.slice(1))}”`, body: `${facts(W.why)}\n${proof}` },
      { id: "changes", title: "Changes", menu: false, intro: "Rescheduling, cancellations and weather.", body: rows(W.fees) },
    ],
    close: closing("Questions before your shoot?", "Talk to our team.", callBtn, `<a class="button button--outline" href="mailto:dronehomemedia@gmail.com">Email us</a>`),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.next.forEach(([t, d]) => add(t, d, "#next", "new client first shoot welcome onboarding"));
  content.expect.forEach(([t, d]) => add(t, d, "#shoot-day", "shoot day arrive weather access"));
  content.why.forEach(([t, d]) => add(t, d, "#why", "why choose dhm different about"));
  content.fees.forEach(([t, , c]) => add(t, c, "#changes", "fee cancel cancellation reschedule weather rain policy"));
}
