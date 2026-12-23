/* Social media packages. Words and prices: content.json */
import { esc, money, EXT, CHEV, closing, guidePage, compare, steps, faq, pickCard, inclusions } from "../../design/components.mjs";

export default function (content) {
  const S = content;
  const consultBtn = `<a class="button button--gold" href="${S.consult_url}" ${EXT}>Schedule a consultation</a>`;
  const cards = `      <ul class="packages" data-package-picker>
${S.packages.map((p) => pickCard(p, "social-pick", `            <p class="package__best">${esc(p.best_for)}</p>
            <p class="package__price">${money(p.price)}</p>
            <p class="package__savings">per month</p>
            ${inclusions(p.inclusions)}
            <a class="button ${p.popular ? "button--gold" : "button--outline"} package__cta" data-pkg="${p.id}" href="${S.consult_url}" ${EXT} aria-label="Get started with ${esc(p.name)}">Get started</a>`)).join("\n")}
      </ul>
      <p class="guide-note">Every package has a one-time ${S.onboarding_fee} onboarding fee. It covers your brand audit, account setup and portal setup.</p>
      <details class="more-detail"><summary><span id="compare-title">Compare every feature</span>${CHEV}</summary>
${compare("compare", S.packages, S.comparison, "accelerate")}
      </details>`;
  const extra = `      <ul class="price-list">
${S.extra_video.map(([n, d, p]) => `        <li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("\n")}
      </ul>`;
  return guidePage("social-media-packages", {
    lead: "We plan, create and post for your real estate brand each week. You review and approve everything in a private client portal.",
    list: [
      { id: "packages", title: "Packages", intro: "Pick the one that fits. Each is billed monthly.", body: cards },
      { id: "extra-video", title: "Add-ons", intro: "Add extra video to any package.", body: extra },
      { id: "how", title: "How it works", body: steps(S.steps) },
      { id: "questions", title: "FAQs", body: faq(S.faqs.map(([q, a]) => ({ q, a }))) },
    ],
    close: closing("Not sure which one fits?", "Talk it through with us.", consultBtn, `<a class="button button--outline" href="${S.onboarding_url}" ${EXT}>Start onboarding</a>`),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.packages.forEach((s) => add(s.name, `${money(s.price)} per month. ${s.best_for}`, "#packages", `price cost instagram facebook linkedin ${s.inclusions.join(" ")}`));
  content.extra_video.forEach(([t, d, c]) => add(`${t} add-on`, `${c}. ${d}.`, "#extra-video", "extra video price cost"));
  content.faqs.forEach(([q, a]) => add(q, a, "#questions"));
}
