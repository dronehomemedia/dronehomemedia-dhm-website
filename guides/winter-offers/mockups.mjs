/* Where a photo can go, drawn like the real thing: an Instagram profile, a website, a postcard and an email, with photos from DHM sessions.
   The words in every example explain how to use the photo. Each photo opens in a window (js/resources.js). Words: content.json, "uses".
   These are real people: the profile picture is a plain outline, and no name, account or quote is ever given to them */
import { esc, PLAY, inclusions } from "../../design/components.mjs";

const pic = (s, size, at = s.at) => `<img src="/assets/photos/${s.photo.includes("/") ? "" : "portfolio/"}${s.photo}-${size}.webp" alt="" loading="lazy" decoding="async" style="object-position:${at}">`;
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const HEART = icon("M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2c0 3.2-2 6.7-9 11.7z");
const TALK = icon("M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zM17 18.5l4 2-1.5-4.5");
const SEND = icon("M21 3L10 14M21 3l-7 18-4-7-7-4z");
const SAVE = icon("M6 3h12v18l-6-4.5L6 21z");
const avatar = `<span class="avatar">${icon("M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21c.6-4 3.6-6 7.5-6s6.9 2 7.5 6")}</span>`;

/* A photo with its name on it, and a photo with its words beside or below it */
const tile = (s, i, size = 640) => `<button class="spot" type="button" data-spot="${i}">${pic(s, size, s.wide_at)}<b>${esc(s.label || s.title)}</b>${s.reel ? `<i>${PLAY}</i>` : ""}</button>`;
const plain = (s, i, size = 640) => `<button class="spot" type="button" data-spot="${i}" aria-label="${esc(s.title)}">${pic(s, size, s.wide_at)}</button>`;
const lead = (s, u, extra = "") => `<div class="sketch__text"><strong>${esc(u.page.headline)}</strong><p>${esc(s.text)}</p>${extra}</div>`;
const sign = "<small><b>Your name</b> · Your brokerage<br>Your phone · yourwebsite.com</small>";

const layout = {
  instagram: (s, u) => `<div class="sketch__profile">${avatar}<div><strong>${esc(u.profile.handle)}</strong><span>${esc(u.profile.name)}</span><span>${esc(u.profile.bio)}</span></div></div><div class="sketch__grid">${s.map((x, i) => tile(x, i)).join("")}</div>`,
  website: (s, u) => `<div class="sketch__bar"><i></i><i></i><i></i><span>yourwebsite.com</span></div><div class="sketch__nav"><b>Your name</b><span>Buy</span><span>Sell</span><span>About</span></div>
          <div class="sketch__split">${lead(s[0], u, `<em>${esc(u.page.button)}</em>`)}${plain(s[0], 0, 1024)}</div>
          <div class="sketch__row">${s.slice(1).map((x, i) => `<div>${plain(x, i + 1)}<b>${esc(x.title)}</b><p>${esc(x.short)}</p></div>`).join("")}</div>`,
  print: (s, u) => `<div class="sketch__wide">${plain(s[0], 0, 1024)}${lead(s[0], u, sign)}</div><div class="sketch__row">${s.slice(1).map((x, i) => tile(x, i + 1)).join("")}</div>`,
  email: (s, u) => `<div class="sketch__mail"><span>From: Your name</span><span>Subject: <b>${esc(u.page.subject)}</b></span></div><div class="sketch__wide">${plain(s[0], 0, 1024)}${lead(s[0], u)}</div>
          ${s.slice(1).map((x, i) => `<div class="sketch__beside">${plain(x, i + 1)}<div><b>${esc(x.title)}</b><p>${esc(x.short)}</p></div></div>`).join("")}`,
};

const post = (s, i, u) => `
            <article class="post" data-spot-view aria-label="${esc(s.title)}" hidden>
              <div class="post__head">${avatar}<strong>${esc(u.profile.handle)}</strong></div>
              <div class="post__photo">${pic(s, 1024)}<b>${esc(s.title)}</b></div>
              <div class="post__text">
                <div class="post__actions"><button type="button" data-like aria-pressed="false" aria-label="Like">${HEART}</button>${TALK}${SEND}${SAVE}</div>
                <p><strong><span data-likes>${s.likes}</span> likes</strong></p>
                <p><strong>${esc(u.profile.handle)}</strong> ${esc(s.text)}</p>
                ${inclusions(s.ideas)}
                <p><strong>${esc(s.comment[0])}</strong> ${esc(s.comment[1])}</p>
                <small>Example post</small>
              </div>
            </article>`;
const howto = (s, i, u) => `
            <article class="howto" data-spot-view hidden>
              <div class="howto__photo">${pic(s, 1024)}</div>
              <div class="howto__text">
                <p class="eyebrow">${esc(u.label)}, ${i + 1} of ${u.spots.length}</p>
                <h3>${esc(s.title)}</h3>
                <p>${esc(s.text)}</p>
                ${inclusions(s.ideas)}
              </div>
            </article>`;

export const sketch = (u) => `<div class="sketch sketch--${u.id}" data-spots>
          ${layout[u.id](u.spots, u)}
          <dialog class="viewer" aria-label="${u.profile ? "Example Instagram post" : "How to use this photo"}">${u.spots.map((s, i) => (u.profile ? post : howto)(s, i, u)).join("")}
            <button class="viewer__btn viewer__close" type="button" data-close aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button>
            <button class="viewer__btn viewer__prev" type="button" data-step="-1" aria-label="Previous">${icon("M15 5l-7 7 7 7")}</button>
            <button class="viewer__btn viewer__next" type="button" data-step="1" aria-label="Next">${icon("M9 5l7 7-7 7")}</button>
          </dialog>
        </div>`;
