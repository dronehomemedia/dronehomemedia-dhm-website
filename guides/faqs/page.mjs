/* Frequently asked questions, grouped by topic. Words and prices: content.json */
import { hubContent, closing, bookBtn, callBtn, guidePage, faq } from "../../design/components.mjs";

export default function (content) {
  const all = content.groups.flatMap((f) => f.items);
  return guidePage("faqs", {
    lead: "Short answers about booking, shoots and your media.",
    list: content.groups.map((f) => ({ id: f.id, title: f.title, body: faq(f.items) })),
    close: closing("Still have a question?", "Talk to our team.", bookBtn, callBtn),
    ld: [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: all.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }],
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  const known = new Set(hubContent.answers.map((a) => a.q));   // already on the hub as quick answers
  content.groups.forEach((f) => f.items.filter((x) => !known.has(x.q)).forEach((x) => add(x.q, x.a, `#${f.id}`)));
}
