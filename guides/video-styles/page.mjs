/* Video styles: a gallery of tiles filtered by goal. Each tile opens that style's <dialog>: video, price and details together. Words and prices: content.json */
import { esc, PLAY, closing, bookBtn, callBtn, guidePage, steps, inclusions } from "../../design/components.mjs";

const GRIP = { prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>', close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' };

export default function (content) {
  const V = content;
  const poster = (p) => `/assets/resources/video/${p}.webp`;
  const HP = "/assets/photos/hero-home-2025-";
  const set = (ext) => [640, 1024].map((w) => `${HP}poster-${w}.${ext} ${w}w`).join(", ");
  const tile = (s) => {
    const v = s.videos.find((x) => x.poster === s.cover);
    return `        <li class="reel" data-goals="${s.goals.join(" ")}">
          <a class="reel__link" href="#${s.id}" data-open="${s.id}" aria-haspopup="dialog">
            <span class="reel__frame" data-preview="${esc(v.src)}"><img src="${poster(s.cover)}" alt="" loading="lazy" decoding="async"><span class="clip__play">${PLAY}</span></span>
            <span class="reel__name">${esc(s.name)}</span>
            <span class="reel__line">${esc(s.line)}</span>
            <span class="reel__price">${esc(s.price)} <span>${esc(s.unit)}</span></span>
          </a>
        </li>`;
  };
  const sheet = (s, i) => {
    const n = V.styles.length, prev = V.styles[(i + n - 1) % n], next = V.styles[(i + 1) % n];
    const vids = [...s.videos].sort((a, b) => (b.poster === s.cover) - (a.poster === s.cover)), v = vids[0];
    return `  <dialog class="sheet" id="${s.id}" aria-labelledby="${s.id}-name">
    <div class="sheet__inner">
      <button class="viewer__btn sheet__close" type="button" data-close aria-label="Close ${esc(s.name)}">${GRIP.close}</button>
      <div class="sheet__media">
        <div class="stage stage--${v.shape}" data-stage></div>
        <div class="stage__picks" role="group" aria-label="${esc(s.name)} samples">
${vids.map((x, j) => `          <button class="stage__pick" type="button" data-src="${esc(x.src)}" data-poster="${poster(x.poster)}" data-shape="${x.shape}" aria-pressed="${j === 0}"><img src="${poster(x.poster)}" alt="" loading="lazy" decoding="async"><span>${esc(x.title)}</span></button>`).join("\n")}
        </div>
      </div>
      <div class="sheet__text">
        <h2 id="${s.id}-name" tabindex="-1">${esc(s.name)}</h2>
        <p class="guide-price">${esc(s.price)} <span>${esc(s.unit)}</span></p>
        <p>${esc(s.description)}</p>
        ${inclusions(s.inclusions)}
        <div class="button-row">${bookBtn}</div>
        <div class="sheet__nav">
          <button type="button" data-go="${prev.id}" aria-label="Previous style: ${esc(prev.name)}">${GRIP.prev}<span>${esc(prev.name)}</span></button>
          <button type="button" data-go="${next.id}" aria-label="Next style: ${esc(next.name)}"><span>${esc(next.name)}</span>${GRIP.next}</button>
        </div>
      </div>
    </div>
  </dialog>`;
  };
  const media = `      <div class="media ratio-16x9">
        <picture>
          <source type="image/avif" sizes="(min-width: 1024px) 58vw, calc(100vw - 48px)" srcset="${set("avif")}">
          <source type="image/webp" sizes="(min-width: 1024px) 58vw, calc(100vw - 48px)" srcset="${set("webp")}">
          <img src="${HP}poster-1024.jpg" width="1024" height="576" fetchpriority="high" alt="Aerial view of a harbor town and its waterfront on the New England coast">
        </picture>
        <video id="hero-video" class="hero__video hero__video--split" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src-desktop="${HP}720.mp4" data-src-mobile="${HP}720.mp4"></video>
        <button class="hero__pause" type="button" data-video-toggle aria-controls="hero-video" aria-label="Pause background video" aria-pressed="false" hidden>
          <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
          <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>`;
  const gallery = `      <ul class="chips goals" aria-label="Filter video styles by goal">
${V.goals.map(([id, t]) => `        <li><button class="chip" type="button" data-goal="${id}" aria-pressed="${id === "all"}">${esc(t)}</button></li>`).join("\n")}
      </ul>
      <p class="visually-hidden" data-goal-count aria-live="polite"></p>
      <ul class="reels" data-reels>
${V.styles.map((s) => tile(s)).join("\n")}
      </ul>`;
  return guidePage("video-styles", {
    lead: "Nine ways to put a listing, or yourself, on film.",
    media,
    list: [
      { id: "styles", title: "Styles", intro: "Pick a goal, then tap a style to watch it.", body: gallery },
      { id: "how", title: "How it works", body: steps(V.steps) },
    ],
    after: `${V.styles.map(sheet).join("\n")}
  <noscript><style>.sheet { display: block; position: static; }</style></noscript>`,
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.styles.forEach((s) => add(s.name, `${s.price} ${s.unit}. ${s.line}.`, `#${s.id}`, `video price cost ${s.best_for.join(" ")} ${s.inclusions.join(" ")}`));
}
