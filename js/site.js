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

  /* ---------- Gold rule: one gold button per screen ----------
     The header button (desktop) and the sticky booking bar (mobile) only show
     gold when no in-page gold button is on screen. The bar also waits until
     the hero has scrolled away. */
  var headerBook = document.querySelector(".header-book");
  var bar = document.querySelector(".booking-bar");
  var hero = document.querySelector("[data-hero]");
  var pageGold = Array.prototype.slice.call(document.querySelectorAll("main .button--gold"));
  var visibleGold = new Set();
  var heroVisible = !!hero;

  function update() {
    var otherGold = visibleGold.size > 0;
    if (headerBook) headerBook.classList.toggle("is-gold", !otherGold);
    if (bar) {
      var show = !heroVisible && !otherGold;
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
    if (hero) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        update();
      }).observe(hero);
    }
  }
  update();

  /* ---------- Package region toggle ---------- */
  document.querySelectorAll("[data-region-toggle]").forEach(function (fs) {
    fs.addEventListener("change", function (e) {
      var region = e.target.value;
      var scope = fs.closest("[data-packages]") || document;
      scope.querySelectorAll("[data-region]").forEach(function (el) {
        el.hidden = el.getAttribute("data-region") !== region;
      });
    });
  });

  /* ---------- Hero video pause control ---------- */
  document.querySelectorAll("[data-video-toggle]").forEach(function (btn) {
    var video = document.getElementById(btn.getAttribute("aria-controls"));
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.removeAttribute("autoplay");
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", "Play background video");
    }
    btn.addEventListener("click", function () {
      if (video.paused) { video.play(); btn.setAttribute("aria-pressed", "false"); btn.setAttribute("aria-label", "Pause background video"); }
      else { video.pause(); btn.setAttribute("aria-pressed", "true"); btn.setAttribute("aria-label", "Play background video"); }
    });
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
