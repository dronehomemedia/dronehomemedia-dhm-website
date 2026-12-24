/* Video series: the player, the posting plan and the scripts to pick from. Words: content.json ("player", "month", "scripts"). Behavior: js/resources.js */
import { esc, PLAY } from "../../design/components.mjs";

/* {name} and {town} change when the visitor types in the boxes; [square brackets] are blanks for the agent to fill in */
const fill = (t, s) => esc(t)
  .replace(/\{name\}/g, `<span data-fill="name" data-default="${esc(s.name || "")}">${esc(s.name || "")}</span>`)
  .replace(/\{town\}/g, '<span data-fill="town" data-default="your town">your town</span>')
  .replace(/\[[^\]]+\]/g, (m) => `<span class="blank">${m}</span>`);
export const plainTitle = (s) => s.title.replace("{name}", s.name || "").replace(/^\[.*\]$/, "");

const poster = (v) => v.src.replace(".mp4", ".webp");
const pick = (v, on) => `<li><button type="button" data-src="${v.src}" data-poster="${poster(v)}" aria-pressed="${on}"><span class="episodes__img"><img src="${poster(v)}" alt="" loading="lazy" decoding="async"><i>${PLAY}</i></span><span><strong>${esc(v.label)}</strong><span>${esc(v.title)}</span><small>${v.time}${v.note ? ` · ${esc(v.note)}` : ""}</small></span></button></li>`;

export const player = (P) => `      <div class="video-beside series" data-series>
        <div class="media video-beside__video"><video controls playsinline preload="none" poster="${poster(P.parts[0])}" src="${P.parts[0].src}" aria-label="${esc(P.title)}, ${esc(P.parts[0].label)}"></video></div>
        <div>
          <h3>${esc(P.title)}</h3>
          <p>${esc(P.intro)}</p>
          <ol class="episodes episodes--parts">${P.parts.map((v, i) => pick(v, i === 0)).join("")}</ol>
          <h4>How part 1 is built</h4>
          <ol class="beats">${P.beats.map(([s, t, n, d]) => `<li><button type="button" data-seek="${s}"><b>${t}</b><strong>${esc(n)}</strong><span>${esc(d)}</span></button></li>`).join("")}</ol>
          <h4>More examples</h4>
          <ul class="episodes">${P.more.map((v) => pick(v, false)).join("")}</ul>
        </div>
      </div>`;

export const month = (M) => `      <ol class="month">
${M.weeks.map(([post, share, reuse], i) => `        <li><h3>Week ${i + 1}</h3><p class="month__post"><i>${PLAY}</i><strong>${esc(post)}</strong></p><p>${esc(share)}</p><p>${esc(reuse)}</p></li>`).join("\n")}
      </ol>`;

const line = (s) => ([who, text]) => who === "action" ? `<p class="script__action">${fill(text, s)}</p>` : `<p class="script__line"><b>${who === "you" ? `<span data-fill="name" data-default="You">You</span>` : esc(who)}</b>${fill(text, s)}</p>`;
const beat = (time, name, html) => `<div class="script__beat"><small><b>${time}</b> ${name}</small><div>${html}</div></div>`;

export const scripts = (list, email) => `      <div class="scripts" data-spots data-scripts>
        <div class="scripts__names">
          <div class="field"><label for="script-name">Your first name</label><input type="text" id="script-name" data-fills="name" maxlength="24" autocomplete="given-name"></div>
          <div class="field"><label for="script-town">Your town</label><input type="text" id="script-town" data-fills="town" maxlength="32" autocomplete="address-level2"></div>
        </div>
        <ul class="scripts__pages">${list.map((s, i) => `
          <li><button class="script-page" type="button" data-spot="${i}"><small>${esc(s.topic)}</small><strong>${fill(s.title, s)}</strong><span class="script-page__peek" aria-hidden="true"><b>${fill(s.setting, s)}</b>${s.hook.map(line(s)).join("")}</span><em>Read the script</em></button></li>`).join("")}
        </ul>
        <dialog class="viewer" aria-label="Script">${list.map((s) => `
          <article class="script" data-spot-view hidden>
            <div class="script__sheet" data-script="${esc(plainTitle(s) || s.topic)}">
              <header><h3>${fill(s.title, s)}</h3><p>Episode 1: ${fill(s.episode, s)}</p></header>
              ${beat("0:00", "The hook", `<p class="script__scene">${fill(s.setting, s)}</p>${s.hook.map(line(s)).join("")}`)}
              ${beat("0:05", "The title", `<p class="script__action">${fill(s.title_shot, s)}:</p><p class="script__title">${fill(s.title, s)}</p>`)}
              ${beat("0:08", "The story", s.story.map(line(s)).join(""))}
              ${beat("0:24", "The next part", s.next.map(line(s)).join(""))}
              <div class="script__more"><h4>Next in the series</h4><ol start="2">${s.more.map(([t, l]) => `<li><strong>${fill(t, s)}</strong> ${fill(l, s)}</li>`).join("")}</ol></div>
            </div>
            <div class="script__foot"><p>${esc(s.about)}</p><div><a class="button button--gold" data-script-mail href="mailto:${email}">Email us this idea</a><button class="button button--outline" type="button" data-script-copy>Copy script</button></div></div>
          </article>`).join("")}
          <button class="viewer__btn viewer__close" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          <button class="viewer__btn viewer__prev" type="button" data-step="-1" aria-label="Previous script"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="viewer__btn viewer__next" type="button" data-step="1" aria-label="Next script"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </dialog>
      </div>`;
