/* Video series: the promo with what a series does for the agent, and a flip book of ideas. Sell the result, not how it is made.
   Words: content.json ("player", "ideas"). Behavior: js/resources.js */
import { esc, PLAY } from "../../design/components.mjs";

const poster = (v) => v.src.replace(".mp4", ".webp");
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

export const player = (P) => `      <div class="video-beside series" data-series>
        <div class="media video-beside__video"><video controls playsinline preload="none" poster="${poster(P.videos[0])}" src="${P.videos[0].src}" aria-label="${esc(P.videos[0].label)}"></video></div>
        <div>
          <h3>${esc(P.headline)}</h3>
          <p>${esc(P.text)}</p>
          <h4>${esc(P.uses_title)}</h4>
          <ul class="series__uses">${P.uses.map(([t, d]) => `<li><strong>${esc(t)}</strong>${esc(d)}</li>`).join("")}</ul>
          <h4>${esc(P.examples_title)}</h4>
          <ul class="episodes">${P.videos.map((v, i) => `<li><button type="button" data-src="${v.src}" data-poster="${poster(v)}" aria-pressed="${i === 0}"><span class="episodes__img"><img src="${poster(v)}" alt="" loading="lazy" decoding="async"><i>${PLAY}</i></span><span><strong>${esc(v.label)}</strong><span>${esc(v.title)}</span><small>${v.time}</small></span></button></li>`).join("")}</ul>
        </div>
      </div>`;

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
