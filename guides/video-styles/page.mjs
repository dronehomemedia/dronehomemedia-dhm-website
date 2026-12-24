/* Video styles: a gallery of tiles filtered by goal. Each tile opens that style's <dialog>: video, price and details together. Words and prices: content.json */
import { shareButtons, esc, PLAY, ARROW, closing, bookBtn, callBtn, guidePage, steps, inclusions } from "../../design/components.mjs";

const GRIP = { prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>', close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' };

const SAMPLES = "/assets/resources/video/";

export default function (content) {
  const V = content;
  const poster = (p) => `${SAMPLES}${p}.webp`;
  const card = (id, w) => `${SAMPLES}cards/${id}-${w}.webp`;
  const open = (id) => `href="#${id}" data-open="${id}" aria-haspopup="dialog"`;
  const tile = (s) => `        <li class="reel" data-goals="${s.goals.join(" ")}">
          <a class="reel__link" ${open(s.id)}>
            <span class="reel__frame" data-preview="${SAMPLES}cards/${s.id}.mp4"><img src="${card(s.id, 480)}" srcset="${card(s.id, 480)} 480w, ${card(s.id, 800)} 800w" sizes="(min-width: 1024px) 380px, (min-width: 640px) 30vw, 45vw" width="480" height="600" alt="" loading="lazy" decoding="async"><span class="clip__play">${PLAY}</span>${s.badge ? `<span class="reel__badge">${esc(s.badge)}</span>` : ""}<span class="reel__format">${esc(s.format)}</span></span>
            <span class="reel__text">
              <span class="reel__name">${esc(s.name)}</span>
              <span class="reel__line">${esc(s.line)}</span>
              <span class="reel__best"><strong>Best for:</strong> ${esc(s.best_for.join(", "))}</span>
              <span class="reel__price">${esc(s.price)} <span>${esc(s.unit)}</span></span>${s.value ? `
              <span class="reel__value">${esc(s.value)}</span>` : ""}
            </span>
          </a>
        </li>`;
  const sheet = (s, i) => {
    const n = V.styles.length, prev = V.styles[(i + n - 1) % n], next = V.styles[(i + 1) % n];
    const vids = s.videos, v = vids[0];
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
        ${s.modal_badge ? `<span class="eyebrow">${esc(s.modal_badge)}</span>\n        ` : ""}<h2 id="${s.id}-name" tabindex="-1">${esc(s.name)}</h2>
        <p class="guide-price">${esc(s.price)} <span>${esc(s.unit)}</span></p>
        <p class="sheet__benefit"><strong>What it does for you:</strong> ${esc(s.benefit)}</p>
        <p>${esc(s.description)}</p>
        ${inclusions(s.inclusions, s.highlight)}
        <div class="button-row">${bookBtn}</div>
        <div class="sheet__nav">
          <button type="button" data-go="${prev.id}" aria-label="Previous style: ${esc(prev.name)}">${GRIP.prev}<span>${esc(prev.name)}</span></button>
          <button type="button" data-go="${next.id}" aria-label="Next style: ${esc(next.name)}"><span>${esc(next.name)}</span>${GRIP.next}</button>
        </div>
      </div>
    </div>
  </dialog>`;
  };
  const media = `      <figure class="hero-film">
        <div class="media ratio-16x9">
          <img src="${V.hero.poster}-1280.webp" srcset="${V.hero.poster}-640.webp 640w, ${V.hero.poster}-1280.webp 1280w" sizes="(min-width: 1024px) 58vw, calc(100vw - 48px)" width="1280" height="720" fetchpriority="high" alt="An agent presenting a kitchen on camera during a Drone Home Media video shoot">
          <video id="hero-video" class="hero__video hero__video--split" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src-desktop="${V.hero.video}" data-src-mobile="${V.hero.video}"></video>
          <button class="hero__pause" type="button" data-video-toggle aria-controls="hero-video" aria-label="Pause background video" aria-pressed="false" hidden>
            <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
            <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <figcaption>${esc(V.hero.caption)}</figcaption>
      </figure>`;
  const stats = `
  <section class="stat-strip" aria-label="Why video works">
    <div class="container">
      <ul class="proof__stats">${V.stats.map(([n, t, from]) => `<li class="proof__stat"><span class="proof__number">${esc(n)}</span><span class="proof__label">${esc(t)} <span>(${esc(from)})</span></span></li>`).join("")}</ul>
    </div>
  </section>`;
  const picker = `      <h3 class="picker__title">${esc(V.picker.title)}</h3>
      <ul class="picker">
${V.picker.items.map(([id, q, name, why]) => `        <li><a ${open(id)}><span class="picker__q">${esc(q)}</span><strong>${esc(name)}</strong><span>${esc(why)}</span>${ARROW}</a></li>`).join("\n")}
      </ul>`;
  const callout = `
  <section class="on-camera" aria-labelledby="camera-title">
    <div class="container"><div class="on-camera__card"><h2 id="camera-title">${esc(V.callout.title)}</h2><p>${esc(V.callout.text)}</p></div></div>
  </section>`;
  const gallery = `${picker}
      <ul class="chips goals" aria-label="Filter video styles by goal">
${V.goals.map(([id, t]) => `        <li><button class="chip" type="button" data-goal="${id}" aria-pressed="${id === "all"}">${esc(t)}</button></li>`).join("\n")}
      </ul>
      <p class="visually-hidden" data-goal-count aria-live="polite"></p>
      <ul class="reels" data-reels>
${V.styles.map((s) => tile(s)).join("\n")}
      </ul>`;
  return guidePage("video-styles", {
    lead: esc(V.lead),
    media,
    actions: `
        <div class="guide-hero__actions">${bookBtn}${shareButtons("video-styles")}</div>`,
    under: stats,
    big: true,
    tone: "white",
    list: [
      { id: "styles", title: "Choose your video style", menu: "Video style", intro: "Pick a goal, then tap a style to watch it.", body: gallery, then: callout },
      { id: "how", title: "From booking to ready-to-post in 4 steps", menu: "4 steps", body: steps(V.steps) },
    ],
    othersLast: true,
    after: `${V.styles.map(sheet).join("\n")}
  <noscript><style>.sheet { display: block; position: static; }</style></noscript>`,
    close: closing("Ready when your listing is", "Book your next shoot.", bookBtn, callBtn),
  });
}

/* What the search on the resources page finds in this guide */
export function search(content, add) {
  content.styles.forEach((s) => add(s.name, `${s.price} ${s.unit}. ${s.line}.`, `#${s.id}`, `video price cost ${s.best_for.join(" ")} ${s.inclusions.join(" ")}`));
}
