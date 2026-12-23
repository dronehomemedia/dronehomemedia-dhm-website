/* Home prep guide: the checklist, then the branding tool (js/brand-pdf.js). A strip at the top jumps to the tool. Words and prices: content.json */
import { esc, guide, closing, bookBtn, callBtn, guidePage, inclusions } from "../../design/components.mjs";

export default function (content) {
  const P = content, T = "/assets/resources/pdf/";
  const tool = `      <div class="brander" data-brander data-template="${T}home-prep-template.pdf" data-title="Home prep guide">
        <form class="brander__form" novalidate>
          <div class="field">
            <span class="label" id="logo-label">Your logo</span>
            <label class="drop" data-drop><input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" data-logo aria-labelledby="logo-label"><span><strong>Choose a file</strong><span class="drop__or"> or drop it here</span></span><span class="small">PNG, JPG or SVG</span></label>
            <p class="brander__file small" aria-live="polite"><span data-logo-name></span> <button class="summary__clear" type="button" data-logo-clear hidden>Remove logo</button></p>
          </div>
          <div class="field"><label for="brand-name">Your name or team</label><input id="brand-name" type="text" autocomplete="name" maxlength="80" data-name></div>
          <div class="field"><label for="brand-contact">Phone or email (optional)</label><input id="brand-contact" type="text" maxlength="80" data-contact></div>
          <p class="field__error" role="alert" data-brand-error hidden></p>
          <div class="button-row"><button class="button button--gold" type="submit">Download your guide</button><button class="button button--outline" type="button" data-share hidden>Share</button></div>
          <p class="brander__done" role="status" data-brand-done hidden></p>
          <p class="small brander__privacy">Your logo stays on your device. We don't upload or keep it.</p>
        </form>
        <div class="brander__paper" aria-hidden="true">
          <img src="/assets/resources/home-prep-page.webp" width="1020" height="1320" alt="" decoding="async">
          <span class="brander__empty">Your logo or name</span>
          <canvas class="brander__head" data-brand-head></canvas>
          <canvas class="brander__foot" data-brand-foot></canvas>
        </div>
      </div>
      <p class="brander__other">Other versions: <a href="${T}home-prep-guide.pdf" download data-prep-download="plain">No branding (PDF)</a> <a href="${T}dhm-home-prep-guide.pdf" download data-prep-download="dhm">DHM branding (PDF)</a></p>`;
  const strip = `
  <div class="strip section--stone">
    <div class="container">
      <p><strong>Make this guide yours.</strong> Add your logo or name and share it with your sellers.</p>
      <a class="button button--outline" href="#brand">Add your logo</a>
    </div>
  </div>`;
  const list = (s) => `      <div class="prep">
        <div class="prep__groups prep__groups--${s.groups.length}">
${s.groups.map(([t, items]) => `          <div>${t ? `<h3>${esc(t)}</h3>` : ""}${inclusions(items)}</div>`).join("\n")}
        </div>
        <div class="prep__photo"><!-- @photo ${s.photo} ratio-3x2 -->\n<!-- /@photo --></div>
      </div>`;
  return guidePage("home-prep", {
    lead: "A checklist your seller can follow before the shoot.",
    top: strip,
    tone: "white",
    list: [
      ...P.sections.map((s) => ({ id: s.id, title: s.title, intro: s.intro && esc(s.intro), body: list(s) })),
      { id: "brand", title: "Make it yours", intro: "Add your logo or name, then download the guide and send it to your sellers.", body: tool },
    ],
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
    js: ["/js/brand-pdf.js"],
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.sections.forEach((s) => add(`${s.title} checklist`, s.groups.flatMap((x) => x[1]).slice(0, 2).join(". ") + ".", `#${s.id}`, s.groups.flat(2).join(" ")));
}
