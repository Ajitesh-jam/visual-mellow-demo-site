/* Renders the demo page from window.DEMO_CONFIG (config.js). You shouldn't need to edit this. */
(function () {
  "use strict";
  var C = window.DEMO_CONFIG;
  var app = document.getElementById("app");
  if (!C || !app) return;

  // ── helpers ──────────────────────────────────────────
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var ICON = {
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
    wave: '<path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"/>',
    wand: '<path d="m21.6 3.6-1.2-1.2a1.2 1.2 0 0 0-1.7 0L2.4 18.6a1.2 1.2 0 0 0 0 1.7l1.2 1.3a1.2 1.2 0 0 0 1.7 0L21.6 5.4a1.2 1.2 0 0 0 0-1.8"/><path d="m14 7 3 3"/>',
    branch: '<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    move: '<path d="m5 9-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.8 9.8 0 0 1 6.7 2.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.8 9.8 0 0 1-6.7-2.7L3 16"/><path d="M8 16H3v5"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    sparkles: '<path d="m12 3 1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9Z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    brain: '<path d="M12 5a3 3 0 1 0-6 .1 4 4 0 0 0-2.5 5.8 4 4 0 0 0 .6 6.6A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 6 .1 4 4 0 0 1 2.5 5.8 4 4 0 0 1-.6 6.6A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  };
  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON[name] || ICON.sparkles) +
      "</svg>"
    );
  }

  /** Google Drive / YouTube share link → embed; anything else → a video file path. */
  function media(raw) {
    var v = String(raw || "").trim();
    var d = v.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/);
    if (d) return { kind: "embed", src: "https://drive.google.com/file/d/" + d[1] + "/preview", open: "https://drive.google.com/file/d/" + d[1] + "/view" };
    var y = v.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    if (y) return { kind: "embed", src: "https://www.youtube-nocookie.com/embed/" + y[1] + "?rel=0&modestbranding=1", open: "https://www.youtube.com/watch?v=" + y[1] };
    if (!v || /^https?:\/\//i.test(v)) return { kind: "none" };
    return { kind: "file", src: v };
  }

  function frame(raw, title, label, accent, eager) {
    var m = media(raw);
    var stage;
    if (m.kind === "embed") {
      stage =
        '<iframe src="' + esc(m.src) + '" title="' + esc(title) + '" loading="' + (eager ? "eager" : "lazy") +
        '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    } else if (m.kind === "file") {
      stage = '<video src="' + esc(m.src) + '" controls playsinline preload="metadata" aria-label="' + esc(title) + '"></video>';
    } else {
      stage = '<div class="missing">Video coming soon</div>';
    }
    return (
      '<figure class="frame"><div class="frame-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<figcaption class="frame-title">' + esc(title) + "</figcaption>" +
      (label ? '<span class="label' + (accent ? " accent" : "") + '">' + esc(label) + "</span>" : "") +
      (m.open ? '<a class="icon-btn" href="' + esc(m.open) + '" target="_blank" rel="noreferrer" aria-label="Open ' + esc(title) + ' in a new tab">' + icon("external") + "</a>" : "") +
      '</div><div class="stage">' + stage + "</div></figure>"
    );
  }

  function head(s, tag) {
    tag = tag || "h2";
    return (
      '<div class="head reveal"><span class="eyebrow">' + esc(s.eyebrow) + "</span>" +
      "<" + tag + ">" + esc(s.lead) + ' <span class="em grad">' + esc(s.em) + "</span></" + tag + ">" +
      (s.sub ? '<p class="sub">' + esc(s.sub) + "</p>" : "") +
      "</div>"
    );
  }

  // ── sections ─────────────────────────────────────────
  var html = "";
  var appUrl = esc(C.site.appUrl);

  html +=
    '<section class="hero" id="top">' + head(C.hero, "h1") +
    '<div class="actions reveal" style="margin-top:28px">' +
    '<a class="btn btn-primary" href="' + appUrl + '">' + esc(C.hero.primary) + icon("arrow") + "</a>" +
    '<a class="btn btn-ghost" href="#workflow">' + esc(C.hero.secondary) + "</a></div>" +
    '<ul class="chips reveal" style="margin-top:24px">' +
    C.hero.facts.map(function (f) { return '<li class="chip">' + esc(f) + "</li>"; }).join("") +
    "</ul></section>";

  var w = C.workflow;
  html +=
    '<section id="workflow">' + head(w) + '<div class="workflow">' +
    '<div class="glow reveal">' + frame(w.video, "VisualMellow — full workflow", null, false, true) + "</div>" +
    '<ol class="steps reveal">' +
    w.steps.map(function (s, i) {
      return '<li><div class="n">Step ' + (i + 1) + '</div><div class="t">' + esc(s.title) + '</div><div class="l">' + esc(s.line) + "</div></li>";
    }).join("") +
    "</ol></div></section>";

  html +=
    '<section id="why">' + head(C.why) + '<div class="grid">' +
    C.why.items.map(function (it) {
      return '<article class="card reveal"><span class="ic">' + icon(it.icon) + "</span><h3>" + esc(it.title) + "</h3><p>" + esc(it.line) + "</p></article>";
    }).join("") +
    "</div></section>";

  html +=
    '<section id="samples">' + head(C.samples) + '<div class="stack">' +
    C.samples.items.map(function (s, i) {
      var top =
        '<div class="item-head"><div><div class="kicker">Sample ' + String(i + 1).padStart(2, "0") + " · " + esc(s.tag) +
        "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.line) + "</p></div></div>";
      var body = s.original
        ? '<div class="pair">' + frame(s.original, s.title + " — original", "Original", false) + frame(s.generated, s.title + " — VisualMellow", "With VisualMellow", true) + "</div>"
        : '<div class="single">' + frame(s.generated, s.title, "VisualMellow", true) + "</div>";
      return '<article class="reveal">' + top + body + "</article>";
    }).join("") +
    "</div></section>";

  html +=
    '<section id="features">' + head(C.features) + '<div class="stack">' +
    C.features.items.map(function (f, i) {
      var text =
        '<div class="feature-text"><div class="kicker brand">' + esc(f.eyebrow) + "</div><h3>" + esc(f.title) + "</h3>" +
        (f.whenYouThink ? '<p class="think"><small>When you think</small><span class="em grad">“' + esc(f.whenYouThink) + "”</span></p>" : "") +
        (f.line ? '<p class="line">' + esc(f.line) + "</p>" : "") +
        "</div>";
      if (f.original && f.generated) {
        return (
          '<article class="reveal"><div class="feature-center">' + text + '</div><div class="pair">' +
          frame(f.original, f.eyebrow + " — original", "Original", false) +
          frame(f.generated, f.eyebrow + " — VisualMellow", "VisualMellow", true) +
          "</div></article>"
        );
      }
      return '<article class="feature reveal' + (i % 2 === 0 ? " flip" : "") + '">' + text + "<div>" + frame(f.video, f.title, null, false) + "</div></article>";
    }).join("") +
    "</div></section>";

  html +=
    '<section id="tools">' + head(C.tools) + '<div class="grid">' +
    C.tools.items.map(function (t) {
      return '<div class="card tool reveal"><span class="ic">' + icon(t.icon) + "</span><div><h3>" + esc(t.title) + "</h3><p>" + esc(t.line) + "</p></div></div>";
    }).join("") +
    "</div></section>";

  html +=
    '<section><div class="cta reveal"><h2>' + esc(C.cta.lead) + ' <span class="em grad">' + esc(C.cta.em) + "</span></h2>" +
    '<p class="sub" style="margin:16px auto 0">' + esc(C.cta.sub) + "</p>" +
    '<div class="actions"><a class="btn btn-primary" href="' + appUrl + '">' + esc(C.cta.button) + icon("arrow") + "</a>" +
    (C.site.contactUrl ? '<a class="btn btn-ghost" href="' + esc(C.site.contactUrl) + '">' + esc(C.site.contactLabel) + "</a>" : "") +
    "</div></div></section>";

  app.innerHTML = html;

  // ── chrome: title, nav, header CTA, footer ───────────
  document.title = C.site.title;
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", C.site.description);
  document.getElementById("nav").innerHTML = [
    ["#workflow", "Workflow"],
    ["#samples", "Samples"],
    ["#features", "Features"],
    ["#tools", "Tools"],
  ].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("");
  var hc = document.getElementById("header-cta");
  hc.href = C.site.appUrl;
  document.getElementById("footer").textContent = C.footer || "";

  // ── stars ─────────────────────────────────────────────
  function rand(n) {
    var t = Math.sin(n * 12.9898) * 43758.5453;
    return t - Math.floor(t);
  }
  var stars = document.getElementById("stars");
  if (stars) {
    var frag = "";
    for (var i = 0; i < 70; i++) {
      // Deterministic scatter (same sky on every load, no visible rows or columns).
      var x = rand(i * 2 + 1) * 100;
      var y = rand(i * 2 + 2) * 72;
      var s = i % 7 === 0 ? 3 : 2;
      frag += '<span class="star' + (i % 5 === 0 ? " twinkle" : "") + '" style="left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + "%;width:" + s + "px;height:" + s + "px;animation-delay:" + (i % 9) * 0.45 + 's"></span>';
    }
    stars.innerHTML = frag;
  }

  // ── reveal on scroll ─────────────────────────────────
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -60px 0px" },
  );
  els.forEach(function (el) { io.observe(el); });
})();
