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

  /* ---------- Jump links: mark the part on screen ---------- */
  var nav = $("[data-guide-nav]");
  if (nav && "IntersectionObserver" in window) {
    var links = $$('a[href^="#"]', nav), list = $(".chips", nav);
    var parts = links.map(function (a) { return $(a.getAttribute("href")); });
    var seen = new Set(), active = null;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      var i = parts.findIndex(function (p) { return seen.has(p); });
      if (i === active) return;
      active = i;
      links.forEach(function (a, j) { if (j === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: i >= 0 ? links[i].offsetLeft - 24 : 0 });
    }, { rootMargin: "-160px 0px -60% 0px" });
    parts.forEach(function (p) { if (p) obs.observe(p); });
  }

  /* ---------- Video samples: load only when played, one at a time ---------- */
  $$("[data-clip]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      $$("video").forEach(function (v) { v.pause(); });
      var v = document.createElement("video");
      v.controls = true; v.playsInline = true;
      v.poster = $("img", a).src; v.src = a.href;
      v.setAttribute("aria-label", $(".visually-hidden", a).textContent.replace(/^Play /, ""));
      v.addEventListener("error", function () {
        if (!v.isConnected) return;
        v.replaceWith(a);
        if (!$(".clip__error", a.parentNode)) {
          var p = document.createElement("p");
          p.className = "clip__error"; p.setAttribute("role", "alert");
          p.textContent = "This sample didn't load. Check your connection and try again.";
          a.parentNode.appendChild(p);
        }
      });
      var old = $(".clip__error", a.parentNode); if (old) old.remove();
      a.replaceWith(v);
      v.focus();
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      track("video_sample_play", { video: v.getAttribute("aria-label") });
    });
  });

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
