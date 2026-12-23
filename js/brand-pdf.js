/* Drone Home Media — puts an agent's logo or name on the home prep guide.
   Everything happens in the browser: the logo is never uploaded or stored.
   One canvas is drawn for the header and one for the footer. The preview shows them and the PDF
   gets the same pixels, so what the agent sees is what downloads. Sizes are in PDF points and
   must match the space left at the top of the unbranded template (.slot in design/styles/pdf.css). */
(function () {
  "use strict";
  var root = document.querySelector("[data-brander]");
  if (!root) return;
  var PAGE = { w: 612, h: 792 }, X = 43.2, W = PAGE.w - X * 2, SCALE = 4;
  var HEAD = { top: 43.2, h: 54 }, FOOT = { bottom: 14, h: 12, w: 420 };
  var $ = function (s) { return root.querySelector(s); };
  var form = $("form"), file = $("[data-logo]"), nameEl = $("[data-name]"), contactEl = $("[data-contact]");
  var err = $("[data-brand-error]"), done = $("[data-brand-done]"), head = $("[data-brand-head]"), foot = $("[data-brand-foot]");
  var logo = null, libs = null, busy = false;
  var track = function (type) { if (typeof window.gtag === "function") window.gtag("event", "prep_guide_download", { type: type }); };
  var say = function (el, msg) { el.textContent = msg; el.hidden = !msg; };

  var canvas = function (w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

  /* Trim empty margins, and notice a pale logo made for dark backgrounds */
  var prepare = function (img) {
    var iw = img.naturalWidth || 1200, ih = img.naturalHeight || 600;     /* an SVG can have no size of its own */
    var k = Math.min(img.isSvg ? 1600 / iw : 1, 1600 / Math.max(iw, ih));
    var c = canvas(iw * k, ih * k), x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(img, 0, 0, c.width, c.height);
    var d = x.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height;
    var r0 = d[0], g0 = d[1], b0 = d[2], a0 = d[3], l = w, t = h, r = -1, b = -1, sum = 0, weight = 0, clear = 0;
    for (var y = 0; y < h; y++) for (var q = 0; q < w; q++) {
      var i = (y * w + q) * 4, a = d[i + 3];
      if (a < 16) clear++;
      var same = a0 < 16 ? a < 16 : Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0) + Math.abs(a - a0) < 40;
      if (!same) { if (q < l) l = q; if (q > r) r = q; if (y < t) t = y; if (y > b) b = y; }
      if (a >= 16) { sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) * a; weight += a; }
    }
    /* Keep the margin when the logo sits on its own colored block */
    var plain = a0 < 16 || r0 + g0 + b0 > 720;
    if (r < 0 && plain) return null;                                       /* blank image */
    if (!plain) { l = 0; t = 0; r = w - 1; b = h - 1; }
    var out = canvas(r - l + 1, b - t + 1);
    out.getContext("2d").drawImage(c, l, t, out.width, out.height, 0, 0, out.width, out.height);
    out.pale = clear > w * h * 0.02 && sum / weight > 205;
    return out;
  };

  var fit = function (x, text, font, size, min, max) {
    do { x.font = font.replace("$", size); } while (x.measureText(text).width > max && (size -= 0.5) >= min);
    if (x.measureText(text).width <= max) return text;
    while (text.length > 1 && x.measureText(text + "\u2026").width > max) text = text.slice(0, -1);
    return text.trim() + "\u2026";
  };
  /* Fonts and colors come from the site's stylesheet (design/styles/01-tokens.css) */
  var styles = getComputedStyle(document.documentElement);
  var token = function (n) { return styles.getPropertyValue(n).trim(); };
  var SERIF = "400 $px " + token("--font-serif"), SANS = "400 $px " + token("--font-sans"), BOLD = "600 $px " + token("--font-sans");
  var INK = token("--ink"), BODY = token("--body"), MUTED = token("--muted");

  var draw = function () {
    var name = nameEl.value.trim(), contact = contactEl.value.trim();
    var x = head.getContext("2d");
    head.width = W * SCALE; head.height = HEAD.h * SCALE; x.scale(SCALE, SCALE); x.imageSmoothingQuality = "high";
    if (logo) {
      var pad = logo.pale ? 8 : 0, k = Math.min((250 - pad * 2) / logo.width, (HEAD.h - pad * 2) / logo.height);
      var lw = logo.width * k, lh = logo.height * k, ly = (HEAD.h - lh) / 2;
      if (logo.pale) { x.fillStyle = INK; x.fillRect(0, ly - pad, lw + pad * 2, lh + pad * 2); }
      x.drawImage(logo, pad, ly, lw, lh);
      x.textAlign = "right"; x.textBaseline = "middle";
      var room = W - lw - pad * 2 - 24;
      if (name) { x.fillStyle = INK; x.fillText(fit(x, name, BOLD, 11, 8, room), W, contact ? HEAD.h / 2 - 8 : HEAD.h / 2); }
      if (contact) { x.fillStyle = BODY; x.fillText(fit(x, contact, SANS, 9.5, 7.5, room), W, name ? HEAD.h / 2 + 8 : HEAD.h / 2); }
    } else {
      x.textBaseline = "middle"; x.textAlign = "left";
      if (name) { x.fillStyle = INK; x.fillText(fit(x, name, SERIF, 24, 13, W), 0, contact ? 18 : HEAD.h / 2); }
      if (contact) { x.fillStyle = BODY; x.fillText(fit(x, contact, SANS, 10.5, 8, W), 0, name ? 43 : HEAD.h / 2); }
    }
    var f = foot.getContext("2d");
    foot.width = FOOT.w * SCALE; foot.height = FOOT.h * SCALE; f.scale(SCALE, SCALE);
    f.textBaseline = "middle"; f.fillStyle = MUTED;
    var line = [name, contact].filter(Boolean).join(" \u00b7 ");
    if (line) f.fillText(fit(f, line, SANS, 7.5, 6.5, FOOT.w), 0, FOOT.h / 2);
    root.classList.toggle("is-branded", !!(logo || name || contact));
  };

  var clearLogo = function () { logo = null; file.value = ""; $("[data-logo-name]").textContent = ""; $("[data-logo-clear]").hidden = true; };
  var useFile = function (f) {
    if (!f) return;
    say(err, ""); say(done, "");
    var fail = function (msg) { clearLogo(); draw(); say(err, msg); };
    if (f.size > 20 * 1024 * 1024) return fail("That file is over 20 MB. Please choose a smaller one.");
    var url = URL.createObjectURL(f), img = new Image();
    img.isSvg = f.type === "image/svg+xml";
    img.onload = function () {
      var out = null;
      try { out = prepare(img); } catch (e) { /* handled below */ }
      URL.revokeObjectURL(url);
      if (!out) return fail("That image looks blank. Please try another file.");
      logo = out; $("[data-logo-name]").textContent = f.name; $("[data-logo-clear]").hidden = false; draw();
    };
    img.onerror = function () { URL.revokeObjectURL(url); fail("We couldn't open that file. Please use a PNG, JPG or SVG."); };
    img.src = url;
  };

  var getLibs = function () {
    if (!libs) {
      libs = Promise.all([
        new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "/js/vendor/pdf-lib-1.17.1.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); }),
        fetch(root.getAttribute("data-template")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      ]).then(function (r) { return r[1]; });
      libs.catch(function () { libs = null; });
    }
    return libs;
  };
  var build = function () {
    return document.fonts.ready.then(getLibs).then(function (bytes) { return window.PDFLib.PDFDocument.load(bytes); }).then(function (pdf) {
      draw();
      return Promise.all([pdf.embedPng(head.toDataURL("image/png")), pdf.embedPng(foot.toDataURL("image/png"))]).then(function (im) {
        pdf.getPages().forEach(function (p, i) {
          if (!i) p.drawImage(im[0], { x: X, y: PAGE.h - HEAD.top - HEAD.h, width: W, height: HEAD.h });
          p.drawImage(im[1], { x: X, y: FOOT.bottom, width: FOOT.w, height: FOOT.h });
        });
        var name = nameEl.value.trim();
        pdf.setTitle(root.getAttribute("data-title")); pdf.setAuthor(name); pdf.setCreator(""); pdf.setProducer("");
        return pdf.save();
      });
    }).then(function (out) {
      var slug = nameEl.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return new File([out], "home-prep-guide" + (slug ? "-" + slug : "") + ".pdf", { type: "application/pdf" });
    });
  };
  var save = function (f) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  };

  var go = function (share) {
    if (busy) return;
    say(err, ""); say(done, "");
    if (!logo && !nameEl.value.trim()) { say(err, "Add your logo or your name first."); nameEl.focus(); return; }
    busy = true; root.setAttribute("aria-busy", "true");
    build().then(function (f) {
      if (!share) { save(f); say(done, "Your guide is downloading."); track("agent"); return; }
      return navigator.share({ files: [f], title: root.getAttribute("data-title") }).then(function () { track("agent_share"); }, function (e) {
        if (e.name !== "AbortError") { save(f); say(done, "Your guide is downloading."); track("agent"); }
      });
    }).catch(function () { say(err, "Something went wrong making your PDF. Check your connection and try again."); })
      .then(function () { busy = false; root.removeAttribute("aria-busy"); });
  };

  file.addEventListener("change", function () { useFile(file.files[0]); });
  $("[data-logo-clear]").addEventListener("click", function () { clearLogo(); draw(); file.focus(); });
  [nameEl, contactEl].forEach(function (i) { i.addEventListener("input", function () { say(err, ""); say(done, ""); draw(); }); });
  form.addEventListener("submit", function (e) { e.preventDefault(); go(false); });
  form.addEventListener("focusin", function () { getLibs().catch(function () {}); }, { once: true });   /* ready by the time they tap Download */
  var drop = $("[data-drop]");
  ["dragover", "dragleave", "drop"].forEach(function (t) {
    drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.toggle("is-over", t === "dragover"); if (t === "drop") useFile(e.dataTransfer.files[0]); });
  });
  var shareBtn = $("[data-share]");
  try { shareBtn.hidden = !(window.matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.pdf", { type: "application/pdf" })] })); } catch (e) { shareBtn.hidden = true; }
  shareBtn.addEventListener("click", function () { go(true); });
  document.addEventListener("click", function (e) { var a = e.target.closest("[data-prep-download]"); if (a) track(a.getAttribute("data-prep-download")); });
  document.fonts.ready.then(draw); draw();
})();
