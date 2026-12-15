/* Drone Home Media — site.js (vanilla, no dependencies) */
(function () {
  "use strict";

  /* ---------- Mobile menu and dropdowns ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
      document.body.style.overflow = open ? "" : "hidden";
    });
  }

  var triggers = document.querySelectorAll(".site-nav__trigger");
  function closeAll(except) {
    triggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute("aria-expanded", "false");
      var sub = document.getElementById(t.getAttribute("aria-controls"));
      if (sub) sub.classList.remove("is-open");
    });
  }
  triggers.forEach(function (t) {
    t.addEventListener("click", function () {
      var open = t.getAttribute("aria-expanded") === "true";
      closeAll(t);
      t.setAttribute("aria-expanded", String(!open));
      var sub = document.getElementById(t.getAttribute("aria-controls"));
      if (sub) sub.classList.toggle("is-open", !open);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openTrigger = document.querySelector('.site-nav__trigger[aria-expanded="true"]');
    closeAll(null);
    if (openTrigger) openTrigger.focus();
  });
  document.addEventListener("click", function (e) {
    if (window.matchMedia("(min-width: 1024px)").matches && !e.target.closest(".site-nav")) closeAll(null);
  });

  /* ---------- Current page in the nav (gold underline) ---------- */
  var here = location.pathname.replace(/\/$/, "") || "/";
  document.querySelectorAll(".site-nav a[href]").forEach(function (l) {
    if (l.getAttribute("href").replace(/\/$/, "") === here && here !== "/") l.setAttribute("aria-current", "page");
  });

  /* ---------- Gold rule: one gold button per screen ----------
     The header button (desktop) and the sticky booking bar (mobile) only show
     gold when no in-page gold button is on screen. */
  var headerBook = document.querySelector(".header-book");
  var bar = document.querySelector(".booking-bar");
  /* Package book buttons are watched too: the gold one moves with the selected package. */
  var pageGold = Array.prototype.slice.call(document.querySelectorAll("main .button--gold, main [data-pkg].button"));
  var visibleGold = new Set();

  function update() {
    var otherGold = false;
    visibleGold.forEach(function (el) { if (el.classList.contains("button--gold")) otherGold = true; });
    if (headerBook) headerBook.classList.toggle("is-gold", !otherGold);
    if (bar) {
      var show = !otherGold;   /* same rule as the header button: visible whenever no other gold button is on screen */
      bar.classList.toggle("is-visible", show);
      bar.setAttribute("aria-hidden", String(!show));
      bar.querySelectorAll("a").forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    }
  }

  if ("IntersectionObserver" in window) {
    var goldObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visibleGold.add(en.target); else visibleGold.delete(en.target);
      });
      update();
    });
    pageGold.forEach(function (b) { goldObs.observe(b); });
  }
  update();

  /* ---------- Package region toggle ----------
     Tesler's law / default effect: the region a visitor picks is remembered
     across pages, so they choose it once. */
  var REGION_KEY = "dhm-region";
  function showRegion(fs, region) {
    var scope = fs.closest("[data-packages]") || document;
    scope.querySelectorAll("[data-region]").forEach(function (el) {
      el.hidden = el.getAttribute("data-region") !== region;
    });
  }
  var savedRegion = null;
  try { savedRegion = localStorage.getItem(REGION_KEY); } catch (err) {}
  document.querySelectorAll("[data-region-toggle]").forEach(function (fs) {
    var saved = savedRegion && fs.querySelector('input[value="' + savedRegion + '"]');
    if (saved && !saved.checked) { saved.checked = true; showRegion(fs, savedRegion); }
    fs.addEventListener("change", function (e) {
      showRegion(fs, e.target.value);
      try { localStorage.setItem(REGION_KEY, e.target.value); } catch (err) {}
    });
  });

  /* ---------- Package picker (v1.10) ----------
     The recommended package (Signature) is selected on load. Clicking anywhere on a
     card, or arrowing through the hidden radios, selects it: the card lifts, its
     button turns gold (all others outline, so one gold per section), and the
     comparison table highlights the same column. */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-package-picker]").forEach(function (list) {
    var scope = list.closest("main") || document;
    function cardLeft(card) {
      return list.scrollLeft + card.getBoundingClientRect().left - list.getBoundingClientRect().left
        - parseFloat(getComputedStyle(list).paddingLeft);
    }
    function select(id, fromUser) {
      list.querySelectorAll(".package").forEach(function (card) {
        card.classList.toggle("is-selected", card.getAttribute("data-pkg") === id);
      });
      scope.querySelectorAll(".button[data-pkg]").forEach(function (btn) {
        var on = btn.getAttribute("data-pkg") === id;
        btn.classList.toggle("button--gold", on);
        btn.classList.toggle("button--outline", !on);
      });
      scope.querySelectorAll(".compare [data-pkg]").forEach(function (cell) {
        cell.classList.toggle("is-selected", cell.getAttribute("data-pkg") === id);
      });
      update();
      if (fromUser && !reduceMotion) {
        var picked = list.querySelector('.package[data-pkg="' + id + '"]');
        picked.classList.remove("is-picked");
        void picked.offsetWidth;   /* restart the ring animation */
        picked.classList.add("is-picked");
        picked.addEventListener("animationend", function () { picked.classList.remove("is-picked"); }, { once: true });
      }
      if (fromUser && typeof window.gtag === "function") window.gtag("event", "package_select", { package: id });
      var card = list.querySelector('.package[data-pkg="' + id + '"]');
      if (fromUser && card && list.scrollWidth > list.clientWidth) {
        /* swipe-card layout: bring the picked card fully into view */
        list.scrollTo({ left: cardLeft(card), behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
    list.addEventListener("change", function (e) {
      if (e.target.classList.contains("package__select")) select(e.target.value, true);
    });
    list.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input, label")) return;
      var card = e.target.closest(".package");
      if (!card || card.classList.contains("is-selected")) return;
      var radio = card.querySelector(".package__select");
      radio.checked = true;
      radio.dispatchEvent(new Event("change", { bubbles: true }));
    });
    /* On phones, start the swipe cards on the pre-selected package */
    var start = list.querySelector(".package.is-selected");
    if (start && list.scrollWidth > list.clientWidth) {
      list.scrollLeft = cardLeft(start);
    }
  });

  /* ---------- Portfolio (v1.12) ----------
     Chips filter the grid (with a short staggered fade-up); tiles open a
     full-screen viewer with arrows, swipe and Escape. /portfolio#photo-id
     opens that photo directly (Home's Featured work links this way). */
  var folio = document.querySelector("[data-folio]");
  if (folio) {
    var items = Array.prototype.slice.call(folio.querySelectorAll(".folio__item"));
    var chips = document.querySelectorAll("[data-filter]");
    var countEl = document.querySelector("[data-folio-count]");
    function applyFilter(tag, animate) {
      var n = 0;
      items.forEach(function (li) {
        var show = tag === "all" || li.getAttribute("data-tags").split(" ").indexOf(tag) !== -1;
        li.hidden = !show;
        li.classList.remove("is-entering");
        if (show) {
          if (animate && !reduceMotion) { li.style.setProperty("--i", Math.min(n, 12)); void li.offsetWidth; li.classList.add("is-entering"); }
          n++;
        }
      });
      if (countEl) countEl.textContent = n;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-filter") === tag)); });
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        var tag = c.getAttribute("data-filter");
        applyFilter(tag, true);
        if (typeof window.gtag === "function") window.gtag("event", "portfolio_filter", { filter: tag });
      });
    });

    var dlg = document.querySelector("[data-viewer-dialog]");
    if (dlg && typeof dlg.showModal === "function") {
      var vImg = dlg.querySelector(".viewer__img");
      var vCap = dlg.querySelector("[data-viewer-caption]");
      var vCount = dlg.querySelector("[data-viewer-count]");
      var current = 0, visible = [];
      function show(i) {
        visible = items.filter(function (li) { return !li.hidden; });
        current = (i + visible.length) % visible.length;
        var li = visible[current], a = li.querySelector("a"), img = li.querySelector("img");
        vImg.classList.remove("is-entering");
        vImg.src = a.getAttribute("href");
        vImg.width = +a.getAttribute("data-w"); vImg.height = +a.getAttribute("data-h");
        vImg.alt = img.alt;
        void vImg.offsetWidth; vImg.classList.add("is-entering");
        vCap.textContent = a.getAttribute("data-caption");
        vCount.textContent = (current + 1) + " / " + visible.length;
        history.replaceState(null, "", "#" + li.id);
        [1, -1].forEach(function (d) {   /* preload neighbours */
          var nb = visible[(current + d + visible.length) % visible.length];
          if (nb) (new Image()).src = nb.querySelector("a").getAttribute("href");
        });
      }
      function open(li) {
        visible = items.filter(function (x) { return !x.hidden; });
        dlg.showModal();
        document.documentElement.style.overflow = "hidden";
        show(visible.indexOf(li));
      }
      folio.addEventListener("click", function (e) {
        var a = e.target.closest("[data-viewer]");
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        open(a.closest(".folio__item"));
      });
      dlg.querySelector("[data-viewer-prev]").addEventListener("click", function () { show(current - 1); });
      dlg.querySelector("[data-viewer-next]").addEventListener("click", function () { show(current + 1); });
      dlg.querySelector("[data-viewer-close]").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      });
      dlg.addEventListener("close", function () {
        document.documentElement.style.overflow = "";
        history.replaceState(null, "", location.pathname + location.search);
        var li = visible[current];
        if (li) li.querySelector("a").focus();
      });
      var startX = null;
      vImg.addEventListener("pointerdown", function (e) { startX = e.clientX; });
      vImg.addEventListener("pointerup", function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX; startX = null;
        if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      });
      var deep = location.hash && document.getElementById(location.hash.slice(1));
      if (deep && deep.classList.contains("folio__item")) open(deep);
    }
  }

  /* ---------- Date fields: no past dates (smart default, fewer errors) ---------- */
  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    input.min = d.toISOString().slice(0, 10);
  });

  /* ---------- Hero video ----------
     The still (picture) loads first and stays for reduced-motion visitors.
     Otherwise the right-sized clip loads after the page and fades in. */
  document.querySelectorAll("[data-video-toggle]").forEach(function (btn) {
    var video = document.getElementById(btn.getAttribute("aria-controls"));
    if (!video) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function setState(paused) {
      btn.setAttribute("aria-pressed", String(paused));
      btn.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
    }
    function start() {
      if (!video.getAttribute("src")) {
        var wide = window.matchMedia("(min-width: 1024px)").matches;
        video.src = video.getAttribute(wide ? "data-src-desktop" : "data-src-mobile");
      }
      var p = video.play();
      if (p && p.catch) p.catch(function () { setState(true); });
    }
    video.addEventListener("playing", function () { video.classList.add("is-playing"); setState(false); });
    video.addEventListener("pause", function () { setState(true); });
    btn.hidden = false;
    btn.addEventListener("click", function () {
      if (video.paused) start(); else video.pause();
    });
    if (reduce) { setState(true); return; }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
  });

  /* ---------- GA4 conversions (section 14) ---------- */
  function track(name, el) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, { link_url: el.href || "", link_text: (el.textContent || "").trim() });
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    if (a.hasAttribute("data-book")) track("book_click", a);
    else if (a.hasAttribute("data-phone") || a.protocol === "tel:") track("phone_click", a);
    else if (a.hasAttribute("data-app")) track("app_store_click", a);
  });

  /* ---------- Forms: validation, Netlify submit, inline success ---------- */
  function fieldWrap(input) { return input.closest("[data-field]"); }
  function setError(input, msg) {
    var wrap = fieldWrap(input);
    var err = document.getElementById(input.id + "-error");
    if (wrap) wrap.classList.toggle("field--error", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) { err.textContent = msg || ""; err.hidden = !msg; }
  }
  function validate(input) {
    var ok = input.checkValidity();
    setError(input, ok ? "" : input.getAttribute("data-error"));
    return ok;
  }
  document.querySelectorAll("form[data-ajax-form]").forEach(function (form) {
    var inputs = form.querySelectorAll("[data-error]");
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value) validate(input); });
      input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") validate(input); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      inputs.forEach(function (input) { if (!validate(input) && !firstBad) firstBad = input; });
      if (firstBad) { firstBad.focus(); return; }
      var body = new URLSearchParams(new FormData(form)).toString();
      var btn = form.querySelector('[type="submit"]');
      if (btn) btn.disabled = true;
      fetch(form.getAttribute("action") || "/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        if (typeof window.gtag === "function") window.gtag("event", "form_submit", { form_name: form.getAttribute("name") || "" });
        var success = form.querySelector(".form-success");
        Array.prototype.forEach.call(form.children, function (c) { if (c !== success && c.type !== "hidden") c.hidden = true; });
        if (success) { success.hidden = false; success.setAttribute("tabindex", "-1"); success.focus(); }
      }).catch(function () {
        if (btn) btn.disabled = false;
        form.submit(); // fall back to a normal Netlify post
      });
    });
  });

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
