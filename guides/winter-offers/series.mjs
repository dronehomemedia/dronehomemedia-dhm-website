/* Video series: the promo with what a series does for the agent, and a flip book of ideas. Sell the result, not how it is made.
   Words: content.json ("player", "ideas"). Behavior: js/resources.js */
import { esc, PLAY } from "../../design/components.mjs";

const poster = (v) => v.src.replace(".mp4", ".webp");
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

/* The promo in front, the examples fanned out behind it. data-pos: 0 front, 1 right, 2 hidden behind, 3 left */
export const player = (P) => `      <div class="reel-stage" data-stage role="group" aria-label="Video series examples">
        <div class="reel-stage__cards">${P.videos.map((v, i) => `
          <div class="reel-card" data-pos="${i}" data-label="${esc(v.label)}" data-title="${esc(v.title)}">
            <video controls playsinline preload="none" poster="${poster(v)}" src="${v.src}" aria-label="${esc(v.label)}"></video>
            <button class="reel-card__pick" type="button" data-pick aria-label="Play ${esc(v.label)}" hidden><i>${PLAY}</i></button>
          </div>`).join("")}
          <div class="reel-stage__over" hidden><button class="button button--outline" type="button" data-sound>Play with sound</button><button class="reel-stage__pause" type="button" data-pause aria-label="Pause">${icon("M9 6v12M15 6v12")}</button></div>
        </div>
        <div class="reel-stage__nav" hidden><button type="button" data-move="-1" aria-label="Previous video">${icon("M15 5l-7 7 7 7")}</button><p role="status"></p><button type="button" data-move="1" aria-label="Next video">${icon("M9 5l7 7-7 7")}</button></div>
      </div>
      <ul class="series__uses">${P.uses.map(([t, d]) => `<li><h3>${esc(t)}</h3>${esc(d)}</li>`).join("")}</ul>`;

/* One page per idea, set like a script. Without JavaScript the pages are a plain list */
export const book = (ideas, mail) => `      <div class="flipbook" data-flipbook role="group" aria-label="Series ideas">
        <div class="flipbook__pages">${ideas.map((s, i) => `
          <article class="flipbook__page" data-page>
            <small>${i + 1}.</small>
            <h3>${esc(s.title || "Your title here")}</h3>
            <p class="flipbook__topic">${esc(s.topic)}</p>
            <p>${esc(s.about)}</p>
            <a href="${mail(`Series idea, ${s.title || "my own"}`)}">Email us this idea</a>
          </article>`).join("")}
        </div>
        <div class="flipbook__nav" hidden><button type="button" data-flip="-1" aria-label="Previous idea">${icon("M15 5l-7 7 7 7")}</button><span role="status"></span><button type="button" data-flip="1" aria-label="Next idea">${icon("M9 5l7 7-7 7")}</button></div>
      </div>`;
