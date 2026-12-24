/* Where a photo can go: a simple sketch of an Instagram grid, a website, print and an email, with real photos from DHM sessions.
   Each photo is a button that opens a short explanation (js/resources.js). Words: content.json, "uses" > "spots".
   These are real people: never add a name, an account, a caption or a quote as if it were theirs */
import { esc, PLAY, inclusions } from "../../design/components.mjs";

const pic = (s, size, at = s.at) => `<img src="/assets/photos/${s.photo.includes("/") ? "" : "portfolio/"}${s.photo}-${size}.webp" alt="" loading="lazy" decoding="async" style="object-position:${at}">`;
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const spot = (s, i, size = 640) => `<button class="spot" type="button" data-spot="${i}">${pic(s, size, s.wide_at)}<b>${esc(s.label || s.title)}</b>${s.reel ? `<i>${PLAY}</i>` : ""}</button>`;
/* Grey lines where text would go */
const lines = `<div class="sketch__lines" aria-hidden="true"><i></i><i></i><i></i></div>`;
const row = (spots, from) => `<div class="sketch__row">${spots.slice(from).map((s, i) => spot(s, i + from)).join("")}</div>`;

const layout = {
  instagram: (s) => `<div class="sketch__grid">${s.map((x, i) => spot(x, i)).join("")}</div>`,
  website: (s) => `<div class="sketch__bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="sketch__split">${lines}${spot(s[0], 0, 1024)}</div>${row(s, 1)}`,
  print: (s) => `<div class="sketch__wide">${spot(s[0], 0, 1024)}${lines}</div>${row(s, 1)}`,
  email: (s) => `<div class="sketch__wide">${spot(s[0], 0, 1024)}${lines}</div>${row(s, 1)}`,
};

export const sketch = (u) => `<div class="sketch sketch--${u.id}" data-spots>
          ${layout[u.id](u.spots)}
          <dialog class="viewer" aria-label="How to use this photo">${u.spots.map((s, i) => `
            <article class="howto" data-spot-view hidden>
              <div class="howto__photo">${pic(s, 1024)}</div>
              <div class="howto__text">
                <p class="eyebrow">${esc(u.label)}, ${i + 1} of ${u.spots.length}</p>
                <h3>${esc(s.title)}</h3>
                <p>${esc(s.text)}</p>
                ${inclusions(s.ideas)}
              </div>
            </article>`).join("")}
            <button class="viewer__btn viewer__close" type="button" data-close aria-label="Close">${icon("M6 6l12 12M18 6L6 18")}</button>
            <button class="viewer__btn viewer__prev" type="button" data-step="-1" aria-label="Previous">${icon("M15 5l-7 7 7 7")}</button>
            <button class="viewer__btn viewer__next" type="button" data-step="1" aria-label="Next">${icon("M9 5l7 7-7 7")}</button>
          </dialog>
        </div>`;
