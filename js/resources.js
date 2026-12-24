/* Drone Home Media — resource guides (vanilla, no dependencies). Pages read fine without it. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toLocaleString("en-US"); };
  var credits = function (n) { return n + (n === 1 ? " credit" : " credits"); };
  var track = function (name, data) { if (typeof window.gtag === "function") window.gtag("event", name, data); };

  /* ---------- Hub search ---------- */
  var finder = $("[data-finder]");
  if (finder) {
    var input = $("input", finder), results = $("[data-results]"), hub = $("[data-hub]");
    var rows = $$("li", results), count = $("[data-results-count]"), none = $("[data-results-none]"), timer;
    var search = function () {
      var words = input.value.toLowerCase().split(/[^a-z0-9$+]+/).filter(function (w) { return w && !/^(a|an|the|to|do|i|my|is|of|for|how|what|much|can)$/.test(w); });
      var on = words.length > 0, n = 0;
      rows.forEach(function (li) {
        var k = li.getAttribute("data-k");
        var hit = on && words.every(function (w) { return k.indexOf(w.length > 3 ? w.replace(/s$/, "") : w) !== -1; });
        li.hidden = !hit;
        if (hit) n++;
      });
      /* Title matches first, otherwise in the page's own order */
      var score = function (li) { var t = li.getAttribute("data-t"); return words.filter(function (w) { return t.indexOf(w.length > 3 ? w.replace(/s$/, "") : w) !== -1; }).length; };
      rows.map(function (li, i) { return { li: li, s: on ? score(li) : 0, i: i }; })
        .sort(function (a, b) { return b.s - a.s || a.i - b.i; })
        .forEach(function (r) { r.li.parentNode.appendChild(r.li); });
      results.hidden = !on; hub.hidden = on; none.hidden = !on || n > 0;
      count.textContent = on ? n + (n === 1 ? " result" : " results") : "";
      clearTimeout(timer);
      if (on) timer = setTimeout(function () { track("resource_search", { search_term: input.value.trim(), results: n }); }, 1200);
    };
    input.addEventListener("input", search);
    finder.addEventListener("submit", function (e) { e.preventDefault(); search(); });
    results.addEventListener("click", function (e) {   /* a result on this same page: leave search first */
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      input.value = ""; search();
      var d = $(a.getAttribute("href") + " details");
      if (d) d.open = true;
    });
    if (input.value) search();   /* browser restored the field on Back */
  }

  /* ---------- Share link: share sheet on phones, copied to the clipboard elsewhere ---------- */
  var share = $("[data-copy-link]");
  if (share) share.addEventListener("click", function () {
    var url = location.origin + location.pathname, done = $("[data-copy-done]");
    var say = function (t) { done.textContent = t; setTimeout(function () { done.textContent = ""; }, 4000); };
    track("guide_share", { page: location.pathname });
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) { navigator.share({ title: $("h1").textContent, url: url }).catch(function () {}); return; }
    var fail = function () { window.prompt("Copy this link", url); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say("Link copied"); }, fail); else fail();
  });

  /* ---------- Section menu: mark the section on screen ---------- */
  var nav = $("[data-guide-nav]");
  if (nav && "IntersectionObserver" in window) {
    var links = $$('a[href^="#"]', nav), active = -1;
    var parts = links.map(function (a) { return $(a.getAttribute("href")); });
    var mark = function () {
      var i = -1;
      parts.forEach(function (p, j) { if (p.getBoundingClientRect().top < window.innerHeight * 0.4) i = j; });   /* the last one reached */
      if (i === active) return;
      active = i;
      links.forEach(function (a, j) { if (j === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    };
    var obs = new IntersectionObserver(mark, { rootMargin: "0px 0px -60% 0px" });
    $$(".guide-section").forEach(function (p) { obs.observe(p); });
    window.addEventListener("scrollend", mark);   /* a jump can skip past sections */
  }

  /* ---------- Tabs: chips that swap the panel below ---------- */
  $$("[data-tabs]").forEach(function (box) {
    var chips = $$("[data-tab]", box), show = function (b, moved) {
      chips.forEach(function (x) {
        var on = x === b, panel = document.getElementById(x.getAttribute("data-tab"));
        x.setAttribute("aria-pressed", String(on)); panel.hidden = !on;
        panel.classList.toggle("is-entering", on && moved);
      });
    };
    $(".chips", box).hidden = false;
    show(chips[0], false);
    chips.forEach(function (b) { b.addEventListener("click", function () { show(b, true); track("guide_tab", { tab: b.textContent }); }); });
  });

  /* ---------- Photo deck: one photo in front, the rest behind it, round and round ----------
     Click a photo behind to bring it to the front, click the front one for the next, drag or swipe, or use the
     arrows. The photo that leaves slides out over the others, then tucks in behind them, like shuffling cards. */
  $$("[data-deck]").forEach(function (box) {
    var row = $(".deck__cards", box), all = $$("li", row), n = all.length, at = 0, drag = null, moved = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var arrow = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    var nav = document.createElement("div");
    nav.className = "deck__nav";
    nav.innerHTML = '<button type="button" aria-label="Previous photo">' + arrow("M15 5l-7 7 7 7") + '</button><span class="deck__count" role="status"></span><button type="button" aria-label="Next photo">' + arrow("M9 5l7 7-7 7") + "</button>";
    box.appendChild(nav);
    box.classList.add("is-ready");
    var place = function (i) { var p = ((i - at) % n + n) % n; return p > n / 2 ? p - n : p; };   /* 0 in front, 1 the next one, -1 the last one */
    var spot = function (card, p, frontW, peek) {
      var k = Math.min(Math.abs(p), 4), s = 1 - k * 0.08, w = card.offsetWidth, side = p < 0 ? -1 : 1;
      var x = k ? side * (frontW / 2 - w * s / 2 + k * peek) : 0;
      return "translate(-50%, 0) translate(" + x + "px, " + (row.clientHeight - 48 - card.offsetHeight) / 2 + "px) rotate(" + side * k * 1.5 + "deg) scale(" + s + ")";
    };
    var draw = function (leaving, dir) {
      var peek = parseFloat(getComputedStyle(box).getPropertyValue("--peek"));
      var reach = window.innerWidth < 640 ? 2 : 3;
      all.forEach(function (card, i) { card.hidden = Math.abs(place(i)) > reach + 1; });   /* far cards are not drawn, so their photos wait to load */
      var frontW = all[at].offsetWidth;
      peek = Math.min(peek, (box.clientWidth / 2 - frontW / 2 - 16) / reach);   /* a wide photo in front: tuck the others in, so none is cut off */
      all.forEach(function (card, i) {
        if (card.hidden) return;
        var p = place(i), k = Math.abs(p), was = card.style.transform, to = spot(card, p, frontW, peek);
        card.style.transform = to;
        card.style.zIndex = 10 - k;
        card.style.opacity = k > reach ? 0 : 1;
        card.style.setProperty("--depth", k);
        card.classList.toggle("is-front", !k);
        card.setAttribute("aria-hidden", String(!!k));
        if (i === leaving && !still && card.animate) {
          var h = card.offsetHeight;
          var out = "translate(-50%, 0) translate(" + dir * -1 * Math.min(frontW * 0.8, window.innerWidth * 0.62) + "px, " + ((row.clientHeight - 48 - h) / 2 - 12) + "px) rotate(" + dir * -7 + "deg) scale(0.98)";
          card.animate([{ transform: was, zIndex: 20, easing: "ease-out" }, { transform: out, zIndex: 20, offset: 0.45, easing: "ease-in-out" }, { transform: out, zIndex: 10 - k, offset: 0.451, easing: "ease-in-out" }, { transform: to, zIndex: 10 - k }], { duration: 620 });
        }
      });
      $(".deck__count", nav).textContent = (at + 1) + " / " + n;
    };
    var go = function (by) {
      if (!by) return;
      var was = at; at = ((at + by) % n + n) % n;
      draw(was, by > 0 ? 1 : -1);
    };
    var b = $$("button", nav);
    b[0].addEventListener("click", function () { go(-1); });
    b[1].addEventListener("click", function () { go(1); });
    row.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); go(e.key === "ArrowLeft" ? -1 : 1); }
    });
    row.addEventListener("click", function (e) {
      var card = e.target.closest("li"); if (!card || moved) return;
      go(place(all.indexOf(card)) || 1);
      track("photo_deck", { photo: at + 1 });
    });
    row.addEventListener("dragstart", function (e) { e.preventDefault(); });
    row.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      moved = false; drag = { x: e.clientX, base: all[at].style.transform, card: all[at] };
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 8) return;
      moved = true; row.classList.add("is-dragging");
      drag.card.style.transform = "translate(" + dx + "px, 0) rotate(" + dx / 40 + "deg) " + drag.base;
    });
    var drop = function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, base = drag.base, card = drag.card; drag = null;
      row.classList.remove("is-dragging");
      if (!moved) return;
      if (e.type === "pointerup" && Math.abs(dx) > 48) go(dx < 0 ? 1 : -1); else card.style.transform = base;
    };
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
    var width = 0;
    window.addEventListener("resize", function () { if (window.innerWidth !== width) { width = window.innerWidth; draw(); } });
    draw();
  });

  /* ---------- Ways to use a photo: each photo opens an explanation ---------- */
  $$("[data-spots]").forEach(function (box) {
    var d = $("dialog", box), posts = $$("[data-spot-view]", d), at = 0, opener;
    var show = function (i) {
      at = (i + posts.length) % posts.length;
      posts.forEach(function (p, j) { p.hidden = j !== at; });
      posts[at].scrollTop = 0;
    };
    $$("[data-spot]", box).forEach(function (t, i) {
      t.addEventListener("click", function () {
        opener = t; show(i); d.showModal();
        document.documentElement.style.overflow = "hidden";
        track("photo_use", { use: t.getAttribute("aria-label") || t.textContent.trim() });
      });
    });
    d.addEventListener("click", function (e) {
      var step = e.target.closest("[data-step]"), like = e.target.closest("[data-like]");
      if (step) show(at + Number(step.getAttribute("data-step")));
      else if (like) {
        var on = like.getAttribute("aria-pressed") !== "true", n = $("[data-likes]", posts[at]);
        like.setAttribute("aria-pressed", String(on));
        n.textContent = Number(n.textContent) + (on ? 1 : -1);
      } else if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    d.addEventListener("close", function () {
      document.documentElement.style.overflow = "";
      if (opener) opener.focus({ preventScroll: true });
    });
  });

  /* ---------- Video series: the front video plays muted by itself; pick another and it comes to the front with sound ---------- */
  $$("[data-stage]").forEach(function (box) {
    var cards = $$(".reel-card", box), stage = $(".reel-stage__cards", box), over = $(".reel-stage__over", box), nav = $(".reel-stage__nav", box), pause = $("[data-pause]", box);
    var at = 0, quiet = true, stopped = false, x0 = null;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
    var vid = function (i) { return $("video", cards[i]); };
    var play = function (v) { var p = v.play(); if (p) p.catch(function () {}); };
    var draw = function () {
      cards.forEach(function (c, i) {
        var front = i === at;
        c.setAttribute("data-pos", String((i - at + cards.length) % cards.length));
        $("[data-pick]", c).hidden = front;
        vid(i).controls = front && !quiet;
        vid(i).tabIndex = front && !quiet ? 0 : -1;
        if (!front) vid(i).pause();
      });
      over.hidden = !quiet;
      var s = $("[role=status]", nav), b = document.createElement("strong");
      b.textContent = cards[at].getAttribute("data-label");
      s.textContent = cards[at].getAttribute("data-title");
      s.insertBefore(b, s.firstChild);
    };
    var loud = function (restart) {
      var v = vid(at);
      quiet = false; v.muted = false; v.loop = false;
      if (restart) v.currentTime = 0;
      draw(); play(v);
    };
    var bring = function (i) {
      at = (i + cards.length) % cards.length;
      loud(false);
      track("series_video", { video: cards[at].getAttribute("data-label") });
    };
    vid(0).muted = true; vid(0).loop = true;
    nav.hidden = false; draw();
    if (calm) { quiet = false; vid(0).muted = false; vid(0).loop = false; draw(); }
    else if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) { vid(at).pause(); return; }
      if (quiet && !stopped) play(vid(at));
    }, { threshold: 0.4 }).observe(stage);
    pause.addEventListener("click", function () {
      stopped = !stopped;
      if (stopped) vid(at).pause(); else play(vid(at));
      pause.setAttribute("aria-label", stopped ? "Play" : "Pause");
      $("path", pause).setAttribute("d", stopped ? "M8 5l11 7-11 7z" : "M9 6v12M15 6v12");
    });
    $("[data-sound]", box).addEventListener("click", function () { loud(true); vid(at).focus({ preventScroll: true }); });
    cards.forEach(function (c, i) { $("[data-pick]", c).addEventListener("click", function () { bring(i); vid(i).focus({ preventScroll: true }); }); });
    nav.addEventListener("click", function (e) { var b = e.target.closest("[data-move]"); if (b) bring(at + Number(b.getAttribute("data-move"))); });
    stage.addEventListener("pointerdown", function (e) { x0 = e.target.controls ? null : e.clientX; });
    stage.addEventListener("pointerup", function (e) {
      if (x0 !== null && Math.abs(e.clientX - x0) > 40) bring(at + (e.clientX < x0 ? 1 : -1));
      x0 = null;
    });
    stage.addEventListener("pointercancel", function () { x0 = null; });
  });

  /* ---------- Flip book: click, swipe or use the arrows to turn a page; it loops ---------- */
  $$("[data-flipbook]").forEach(function (box) {
    var pages = $$("[data-page]", box), stack = $(".flipbook__pages", box), nav = $(".flipbook__nav", box), at = 0, turning = null, x0 = null, swiped = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var mark = function () {
      pages.forEach(function (p, i) { p.classList.toggle("is-open", i === at); });
      $("[role=status]", nav).textContent = (at + 1) + " of " + pages.length;
    };
    var flip = function (d) {
      if (turning) turning.finish();
      var from = pages[at];
      at = (at + d + pages.length) % pages.length;
      var page = d > 0 ? from : pages[at];
      if (still || !page.animate) { mark(); return; }
      if (d > 0) mark();
      page.classList.add("is-turning");
      var flat = { transform: "rotateY(0deg)" }, over = { transform: "rotateY(-110deg)" };
      var t = turning = page.animate(d > 0 ? [flat, over] : [over, flat], { duration: 600, easing: "cubic-bezier(0.4, 0, 0.2, 1)" });
      t.onfinish = function () { if (turning === t) turning = null; page.classList.remove("is-turning"); mark(); };
    };
    box.classList.add("is-on"); nav.hidden = false; mark();
    nav.addEventListener("click", function (e) { var b = e.target.closest("[data-flip]"); if (b) flip(Number(b.getAttribute("data-flip"))); });
    stack.addEventListener("click", function (e) { if (!e.target.closest("a") && !swiped) flip(1); swiped = false; });
    stack.addEventListener("pointerdown", function (e) { x0 = e.clientX; swiped = false; });
    stack.addEventListener("pointerup", function (e) {
      if (x0 !== null && Math.abs(e.clientX - x0) > 40) { swiped = true; flip(e.clientX < x0 ? 1 : -1); }
      x0 = null;
    });
    stack.addEventListener("pointercancel", function () { x0 = null; });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") flip(-1); if (e.key === "ArrowRight") flip(1); });
  });

  /* ---------- Video styles: filter by goal ---------- */
  var reels = $("[data-reels]");
  if (reels) {
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var goals = $$("[data-goal]"), tiles = $$(".reel", reels);
    goals.forEach(function (b) {
      b.addEventListener("click", function () {
        var goal = b.getAttribute("data-goal"), n = 0;
        goals.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        tiles.forEach(function (t) {
          t.hidden = goal !== "all" && t.getAttribute("data-goals").split(" ").indexOf(goal) === -1;
          t.classList.remove("is-entering");
          if (!t.hidden) { t.style.setProperty("--i", n++); void t.offsetWidth; t.classList.add("is-entering"); }
        });
        $("[data-goal-count]").textContent = n + (n === 1 ? " style" : " styles");
        track("video_goal", { goal: goal });
      });
    });

    /* Hover preview: muted, mouse only, and only after a short pause, so nothing loads by accident */
    var saver = navigator.connection && navigator.connection.saveData;
    if (!calm && !saver && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      tiles.forEach(function (t) {
        var frame = $("[data-preview]", t), wait, v;
        t.addEventListener("mouseenter", function () {
          wait = setTimeout(function () {
            v = document.createElement("video");
            v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
            v.addEventListener("playing", function () { v.classList.add("is-playing"); });
            v.src = frame.getAttribute("data-preview");
            frame.appendChild(v);
            var p = v.play(); if (p && p.catch) p.catch(function () {});
          }, 250);
        });
        t.addEventListener("mouseleave", function () {
          clearTimeout(wait);
          if (v) { v.pause(); v.removeAttribute("src"); v.load(); v.remove(); v = null; }
        });
      });
    }

    /* Sheets: tapping a tile opens the style and plays its first sample. Each style has its own
       address (#reels), so it can be shared, and the phone's Back button closes it. */
    var sheets = $$(".sheet"), opener = null, pushed = false;
    var stop = function (d) { var st = $("[data-stage]", d), v = $("video", st); if (v) { v.pause(); v.removeAttribute("src"); v.load(); } st.textContent = ""; };
    var load = function (d, pick, play) {
      stop(d);
      var st = $("[data-stage]", d), v = document.createElement("video"), err = $(".stage__error", d);
      if (err) err.remove();
      $$(".stage__pick", d).forEach(function (x) { x.setAttribute("aria-pressed", String(x === pick)); });
      st.className = "stage stage--" + pick.getAttribute("data-shape");
      v.controls = true; v.playsInline = true; v.preload = play ? "auto" : "none";
      v.poster = pick.getAttribute("data-poster");
      v.setAttribute("aria-label", pick.textContent.trim());
      v.addEventListener("error", function () {
        if (!v.isConnected || !v.getAttribute("src") || $(".stage__error", d)) return;
        var p = document.createElement("p");
        p.className = "stage__error"; p.setAttribute("role", "alert");
        p.textContent = "This sample didn't load. Check your connection and try again.";
        st.after(p);
      });
      v.src = pick.getAttribute("data-src");
      st.appendChild(v);
      if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); track("video_sample_play", { video: d.id + ": " + pick.textContent.trim() }); }
    };
    var current = function () { return sheets.find(function (d) { return d.open; }); };
    var openSheet = function (id, play) {
      var d = document.getElementById(id), was = current();
      if (was === d) return;
      if (was) { stop(was); was.close(); }
      d.showModal(); d.scrollTop = 0;
      document.documentElement.style.overflow = "hidden";
      load(d, $(".stage__pick", d), play);
      $("h2", d).focus({ preventScroll: true });
    };
    var hideSheet = function () {
      var d = current(); if (!d) return;
      stop(d); d.close(); pushed = false;
      document.documentElement.style.overflow = "";
      if (opener) opener.focus({ preventScroll: true });
    };
    var dismiss = function () {
      if (pushed) history.back();   /* popstate closes it */
      else { history.replaceState(null, "", location.pathname); hideSheet(); }
    };
    var fromHash = function () {
      var id = location.hash.slice(1), hit = sheets.some(function (d) { return d.id === id; });
      if (hit) openSheet(id, false); else hideSheet();
    };
    reels.addEventListener("click", function (e) {
      var a = e.target.closest("[data-open]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      opener = a;
      history.pushState(null, "", a.getAttribute("href")); pushed = true;
      openSheet(a.getAttribute("data-open"), true);
    });
    sheets.forEach(function (d) {
      d.addEventListener("cancel", function (e) { e.preventDefault(); dismiss(); });
      d.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        if (b.hasAttribute("data-close")) dismiss();
        else if (b.hasAttribute("data-go")) { var id = b.getAttribute("data-go"); history.replaceState(null, "", "#" + id); opener = $('[data-open="' + id + '"]'); openSheet(id, true); }
        else if (b.classList.contains("stage__pick")) load(d, b, true);
      });
    });
    window.addEventListener("popstate", fromHash);
    fromHash();
  }

  /* ---------- Video credit calculator ---------- */
  var calc = $("[data-calc]");
  if (calc) {
    var plans = JSON.parse(calc.getAttribute("data-plans")), value = +calc.getAttribute("data-value");
    var items = $$("[data-cost]", calc), plan = "growth";
    var out = function (k) { return $('[data-out="' + k + '"]', calc); };
    var draw = function () {
      var used = 0;
      items.forEach(function (li) {
        var n = +$("output", li).textContent;
        used += n * +li.getAttribute("data-cost");
        $('[data-step="-1"]', li).disabled = n === 0;
      });
      var p = plans.find(function (x) { return x.id === plan; });
      var left = p.credits - used, fit = plans.find(function (x) { return x.credits >= used; });
      $$("[data-plan]", calc).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-plan") === plan)); });
      out("plan").textContent = money(p.price) + " per month";
      out("included").textContent = p.credits;
      out("used").textContent = used;
      out("left-label").textContent = left < 0 ? "Credits short" : "Credits left";
      out("left").textContent = Math.abs(left);
      var note = "";
      if (used === 0) note = "Add a video to start.";
      else if (left < 0) {
        var more = Math.ceil(-left);
        note = "Add " + credits(more) + " for " + money(more * value) + (fit ? ", or choose " + fit.name + ", which covers all of this." : ". This is more than any one plan includes.");
      } else if (fit.id !== plan) note = fit.name + " would also cover this, at " + money(fit.price) + " per month.";
      else note = p.name + " covers this.";
      out("note").textContent = note;
    };
    var setPlan = function (id) { plan = id; draw(); };
    calc.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-step")) {
        var o = $("output", b.parentNode);
        o.textContent = Math.max(0, +o.textContent + +b.getAttribute("data-step"));
        draw();
      } else if (b.hasAttribute("data-plan")) {
        setPlan(b.getAttribute("data-plan"));
        var r = $("#pick-" + plan); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
      } else if (b.hasAttribute("data-clear")) {
        items.forEach(function (li) { $("output", li).textContent = "0"; }); draw();
      }
    });
    var cards = $("[data-credit-plans]");
    if (cards) cards.addEventListener("change", function (e) { setPlan(e.target.value); });
    draw();
  }

  /* ---------- Listing Concierge matcher ----------
     Same rules as the original guide: video → Luxe, print → Reach, slideshow or
     social → Build, photography or website → no Listing Concierge. */
  var match = $("[data-match]");
  if (match) {
    var M = JSON.parse(match.getAttribute("data-match")), boxes = $$("input", match);
    var put = function (k, t) { $('[data-out="' + k + '"]', match).textContent = t; };
    var showOption = function (id, suggested) {
      var o = M.options.find(function (x) { return x.id === id; });
      $$("[data-option]", match).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-option") === id)); });
      $$("#compare [data-pkg]").forEach(function (c) { c.classList.toggle("is-selected", c.getAttribute("data-pkg") === id); });
      put("label", o ? (suggested ? "Suggested package" : "Selected package") : "Your package");
      put("name", o ? o.name : "Check what you need");
      put("why", o ? o.why : "Or pick a package below to see its cost.");
      put("cb", o ? money(o.cb) : "—"); put("dhm", o ? money(o.dhm) : "—"); put("total", o ? money(o.cb + o.dhm) : "—");
      var missing = o ? boxes.filter(function (b) { return b.checked && M.covers[id].indexOf(b.value) === -1; }).map(function (b) { return M.needs[b.value].toLowerCase(); }) : [];
      put("note", o ? (missing.length ? "Not listed in this package: " + missing.join(", ") + ". " : "") + o.note : "");
    };
    var suggest = function () {
      var has = function (v) { return boxes.some(function (b) { return b.value === v && b.checked; }); };
      showOption(has("cinematic") ? "luxe" : has("print") ? "reach" : has("slideshow") || has("social") ? "build" : has("photo") || has("website") ? "solo" : null, true);
    };
    match.addEventListener("change", suggest);
    match.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-clear")) { boxes.forEach(function (x) { x.checked = false; }); suggest(); }
      else showOption(b.getAttribute("data-option"), false);
    });
    if (boxes.some(function (b) { return b.checked; })) suggest();
  }
})();
