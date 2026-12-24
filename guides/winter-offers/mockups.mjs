/* What a session looks like in use: the same agent on Instagram, a website, in print and in an email. Pick a face and all four change.
   DHM's own brand photos, with placeholder names in place of real ones. Words and photos: examples.json.
   The Instagram profiles are clickable: each post opens in a window (js/resources.js) */
import { readFileSync } from "node:fs";
import { esc, PLAY } from "../../design/components.mjs";

export const { examples } = JSON.parse(readFileSync(new URL("./examples.json", import.meta.url), "utf8"));

const src = (id, size) => `/assets/photos/${id.includes("/") ? "" : "portfolio/"}${id}-${size}.webp`;
const pic = (id, at = "50% 50%", size = 640) => `<img src="${src(id, size)}" alt="" loading="lazy" decoding="async" style="object-position:${at}">`;
const frame = (cls, label, html) => `<div class="mock ${cls}" role="img" aria-label="${label}">${html}</div>`;
const face = (x) => `<span class="mock__face"><img src="/assets/photos/examples/${x.id}-face.webp" alt="" width="192" height="192" loading="lazy" decoding="async"></span>`;
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const HEART = icon("M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2c0 3.2-2 6.7-9 11.7z");
const TALK = icon("M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zM17 18.5l4 2-1.5-4.5");
const SEND = icon("M21 3L10 14M21 3l-7 18-4-7-7-4z");
const SAVE = icon("M6 3h12v18l-6-4.5L6 21z");

const tile = (p, i) => `<li><button class="mock-ig__tile" type="button" data-post="${i}" aria-label="Open example post ${i + 1}: ${esc(p.cover || p.caption.split(".")[0])}">${pic(p.photo, p.at)}${p.cover ? `<b>${esc(p.cover)}</b>` : ""}${p.reel ? `<i>${PLAY}</i>` : ""}</button></li>`;
const post = (x) => (p, i) => `
          <article class="post" data-post-view="${i}" aria-label="Example post ${i + 1}" hidden>
            <div class="post__head">${face(x)}<div><strong>${x.handle}</strong><span>${esc(p.place)}</span></div></div>
            <div class="post__photo">${pic(p.photo, p.at, 1024)}${p.cover ? `<b>${esc(p.cover)}</b>` : ""}</div>
            <div class="post__text">
              <div class="post__actions"><button type="button" data-like aria-pressed="false" aria-label="Like">${HEART}</button>${TALK}${SEND}${SAVE}</div>
              <p><strong>${x.handle}</strong> ${esc(p.caption)} <span class="post__tags">${esc(p.tags)}</span></p>
              <p><strong>${esc(p.comment[0])}</strong> ${esc(p.comment[1])}</p>
              <small>${esc(p.ago)} · Example post</small>
            </div>
          </article>`;
const ARROW = (d) => icon(d);

const ig = (x) => `<div class="mock mock-ig" data-feed>
          <div class="mock-ig__head">${face(x)}<div><strong>${x.handle}</strong><span>${esc(x.name)} · Real estate</span><span>${esc(x.bio)}</span></div></div>
          <ul class="mock-ig__grid">${x.feed.map(tile).join("")}</ul>
          <dialog class="viewer post-viewer" aria-label="Example Instagram post">${x.feed.map(post(x)).join("")}
            <button class="viewer__btn viewer__close" type="button" data-close aria-label="Close">${ARROW("M6 6l12 12M18 6L6 18")}</button>
            <button class="viewer__btn viewer__prev" type="button" data-step="-1" aria-label="Previous post">${ARROW("M15 5l-7 7 7 7")}</button>
            <button class="viewer__btn viewer__next" type="button" data-step="1" aria-label="Next post">${ARROW("M9 5l7 7-7 7")}</button>
          </dialog>
        </div>`;
const web = (x) => frame("mock-web", "Example agent website: a lifestyle photo beside the headline, then three more photos from the same session", `
          <div class="mock-web__bar"><i></i><i></i><i></i><span>${x.id === "team" ? "yourteam.com" : "yourname.com"}</span></div>
          <div class="mock-web__nav"><b>${esc(x.name)}</b><span>Buy</span><span>Sell</span><span>About</span></div>
          <div class="mock-web__page"><div><strong>${esc(x.site.headline)}</strong><em>Work with ${x.id === "team" ? "us" : "me"}</em></div><span>${pic(...x.site.hero, 1024)}</span></div>
          <div class="mock-web__row">${x.site.row.map(([id, at, t]) => `<div><span>${pic(id, at)}</span><b>${esc(t)}</b></div>`).join("")}</div>`);
const card = (x) => frame("mock-print", "Example postcard with a lifestyle photo, a headline and contact details", `
          <span>${pic(x.print.photo, x.print.at, 1024)}</span><div><strong>${esc(x.print.headline)}</strong><p>${esc(x.print.line)}</p><small><b>${esc(x.name)}</b> · Your brokerage<br>Your phone · ${x.id === "team" ? "yourteam.com" : "yourname.com"}</small></div>`);
const mail = (x) => frame("mock-mail", "Example email with a portrait in the signature", `
          ${x.email.map((t) => `<p>${esc(t)}</p>`).join("")}<p>Talk soon,</p>
          <div class="mock-mail__sign">${face(x)}<div><strong>${esc(x.name)}</strong><span>Your brokerage · Your phone</span><u>Watch ${esc(x.series)}, episode 1</u></div></div>`);

/* Every example is in the page; js/resources.js shows the one that is picked. Hidden photos don't load */
const each = (draw) => examples.map((x, i) => `<div data-example="${x.id}"${i ? " hidden" : ""}>${draw(x)}</div>`).join("\n");
export const mockups = { instagram: each(ig), website: each(web), print: each(card), email: each(mail) };

/* The row of faces above the mockups */
export const picker = (label) => `      <div class="who" data-who hidden>
        <p id="who-label">${esc(label)}</p>
        <ul aria-labelledby="who-label">${examples.map((x, i) => `<li><button type="button" data-pick="${x.id}" data-name="${esc(x.label)} · ${esc(x.series)}" aria-pressed="${!i}" aria-label="${esc(x.label)}">${face(x)}</button></li>`).join("")}</ul>
        <p class="who__name" role="status"></p>
      </div>
`;
