/* What a session looks like in use: one agent's session (three outfits, several places) on Instagram, a website, in print and in an email.
   DHM's own brand photos, with "Your name" in place of any real name. The posts are in content.json ("feed").
   The Instagram profile is clickable: each post opens in a window (js/resources.js) */
import { esc, PLAY } from "../../design/components.mjs";

const src = (id, size) => `/assets/photos/portfolio/${id}-${size}.webp`;
const pic = (id, at = "50% 50%", size = 640) => `<img src="${src(id, size)}" alt="" loading="lazy" decoding="async" style="object-position:${at}">`;
const frame = (cls, label, html) => `<div class="mock ${cls}" role="img" aria-label="${label}">${html}</div>`;
const face = `<span class="mock__face">${pic("session-kitchen", "50% 0%")}</span>`;
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const HEART = icon("M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2c0 3.2-2 6.7-9 11.7z");
const TALK = icon("M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zM17 18.5l4 2-1.5-4.5");
const SEND = icon("M21 3L10 14M21 3l-7 18-4-7-7-4z");
const SAVE = icon("M6 3h12v18l-6-4.5L6 21z");
const HANDLE = "yourname.realestate";

const tile = (p, i) => `<li><button class="mock-ig__tile" type="button" data-post="${i}" aria-label="Open example post ${i + 1}: ${esc(p.cover || p.caption.split(".")[0])}">${pic(p.photo, p.at)}${p.cover ? `<b>${esc(p.cover)}</b>` : ""}${p.reel ? `<i>${PLAY}</i>` : ""}</button></li>`;
const post = (p, i) => `
          <article class="post" data-post-view="${i}" aria-label="Example post ${i + 1}" hidden>
            <div class="post__head">${face}<div><strong>${HANDLE}</strong><span>${esc(p.place)}</span></div></div>
            <div class="post__photo">${pic(p.photo, p.at, 1024)}${p.cover ? `<b>${esc(p.cover)}</b>` : ""}</div>
            <div class="post__text">
              <div class="post__actions"><button type="button" data-like aria-pressed="false" aria-label="Like">${HEART}</button>${TALK}${SEND}${SAVE}</div>
              <p><strong>${HANDLE}</strong> ${esc(p.caption)} <span class="post__tags">${esc(p.tags)}</span></p>
              <p><strong>${esc(p.comment[0])}</strong> ${esc(p.comment[1])}</p>
              <small>${esc(p.ago)} · Example post</small>
            </div>
          </article>`;
const ARROW = (d) => icon(d);

const instagram = (feed) => `<div class="mock mock-ig" data-feed>
          <div class="mock-ig__head">${face}<div><strong>${HANDLE}</strong><span>Your name · Real estate agent</span><span>Buying, selling and Good Bones in [your town]</span></div></div>
          <ul class="mock-ig__grid">${feed.map(tile).join("")}</ul>
          <dialog class="viewer post-viewer" aria-label="Example Instagram post">${feed.map(post).join("")}
            <button class="viewer__btn viewer__close" type="button" data-close aria-label="Close">${ARROW("M6 6l12 12M18 6L6 18")}</button>
            <button class="viewer__btn viewer__prev" type="button" data-step="-1" aria-label="Previous post">${ARROW("M15 5l-7 7 7 7")}</button>
            <button class="viewer__btn viewer__next" type="button" data-step="1" aria-label="Next post">${ARROW("M9 5l7 7-7 7")}</button>
          </dialog>
        </div>`;

export const mockups = (W) => ({
  instagram: instagram(W.feed),
  website: frame("mock-web", "Example agent website: a lifestyle photo beside the headline, then three more photos from the same session", `
          <div class="mock-web__bar"><i></i><i></i><i></i><span>yourname.com</span></div>
          <div class="mock-web__nav"><b>Your name</b><span>Buy</span><span>Sell</span><span>About</span></div>
          <div class="mock-web__page"><div><strong>Your local guide to buying and selling in [your town]</strong><em>Work with me</em></div><span>${pic("session-dining", "50% 25%")}</span></div>
          <div class="mock-web__row"><div><span>${pic("session-stairs", "50% 18%")}</span><b>Meet [your name]</b></div><div><span>${pic("session-hardhat", "50% 38%")}</span><b>Good Bones, the series</b></div><div><span>${pic("session-car", "58% 40%")}</span><b>Living in [your town]</b></div></div>`),
  print: frame("mock-print", "Example postcard with a lifestyle photo, a headline and the agent’s contact details", `
          <span>${pic("session-kitchen", "50% 24%", 1024)}</span><div><strong>Thinking about selling this spring?</strong><p>Let’s talk about what your home is worth.</p><small><b>Your name</b> · Your brokerage<br>Your phone · yourname.com</small></div>`),
  email: frame("mock-mail", "Example email with a portrait in the signature", `
          <p>Hi Sam,</p><p>It was great to meet you at the open house. Here are the two homes we talked about.</p><p>Talk soon,</p>
          <div class="mock-mail__sign">${face}<div><strong>Your name</strong><span>Your brokerage · Your phone</span><u>Watch my latest episode</u></div></div>`),
});
