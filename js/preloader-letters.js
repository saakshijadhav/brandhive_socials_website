/**
 * BrandHive Socials preloader — smooth letter-by-letter (no sticky ease).
 * Keeps Framer structure (rise + stagger) but uses ease-out so letters
 * don't pause then snap.
 */
(function () {
  "use strict";

  if (window.__bhPreloaderCtrl) return;
  window.__bhPreloaderCtrl = true;

  document.documentElement.classList.add("bh-preloader-playing");

  var TEXT = "BrandHive Socials";
  var START_DELAY = 0.18;
  var CHAR_DELAY = 0.055;
  var CHAR_DURATION = 0.55;
  var CONTAINER_DURATION = 2.0;
  var HOLD_MS = 320;
  var EXIT_MS = 550;
  var DISMISS_MS =
    Math.round(
      Math.max(
        CONTAINER_DURATION,
        START_DELAY + (TEXT.length - 1) * CHAR_DELAY + CHAR_DURATION
      ) * 1000
    ) + HOLD_MS;

  var started = false;
  var done = false;
  var overlayEl = null;

  function ensureStyles() {
    if (document.getElementById("bh-preloader-anim")) return;
    var css = [
      "#bh-preloader{",
      "position:fixed;inset:0;z-index:100000;pointer-events:all;",
      "background:#0a0a0a;opacity:1;",
      "transition:opacity .55s ease;",
      "-webkit-font-smoothing:antialiased}",
      "#bh-preloader.bh-preloader-exit{opacity:0;pointer-events:none}",
      "#bh-preloader .bh-preloader__stage{",
      "position:absolute;inset:0;overflow:hidden}",
      "#bh-preloader .bh-preloader__text{",
      "position:absolute;top:50%;left:50%;z-index:1;margin:0;white-space:pre;",
      "opacity:0;",
      "transform:translate(-50%,-50%) translateY(640px);",
      "animation:bh-preloader-rise " +
        CONTAINER_DURATION +
        "s cubic-bezier(.56,.22,.05,.99) forwards}",
      "#bh-preloader .bh-preloader__label{",
      "margin:0;font-family:Inter,system-ui,sans-serif;",
      "font-size:38px;font-weight:600;letter-spacing:-.04em;line-height:110%;",
      "color:#fff;white-space:pre}",
      "#bh-preloader .bh-preloader-line{display:inline-block;white-space:pre}",
      /* Idle state before WAAPI / CSS play */
      "#bh-preloader .bh-preloader-char{",
      "display:inline-block;",
      "opacity:0;",
      "transform:translateY(120px);",
      "will-change:transform,opacity}",
      "@keyframes bh-preloader-rise{",
      "to{opacity:1;transform:translate(-50%,-50%) translateY(0)}}",
      "@media (prefers-reduced-motion:reduce){",
      "#bh-preloader .bh-preloader__text,#bh-preloader .bh-preloader-char{",
      "opacity:1!important;transform:translate(-50%,-50%) translateY(0)!important;",
      "animation:none!important}}",
    ].join("");

    var style = document.createElement("style");
    style.id = "bh-preloader-anim";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function hideFramerLoader() {
    var nodes = document.querySelectorAll(
      ".framer-143iyx0-container, .framer-1lgjvo2-container"
    );
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].style.setProperty("display", "none", "important");
      nodes[i].style.setProperty("pointer-events", "none", "important");
    }
  }

  function buildLetters() {
    var html = '<span class="bh-preloader-line">';
    for (var i = 0; i < TEXT.length; i++) {
      var ch = TEXT.charAt(i);
      var glyph = ch === " " ? "\u00a0" : ch;
      html += '<span class="bh-preloader-char">' + glyph + "</span>";
    }
    return html + "</span>";
  }

  function animateLetters(overlay) {
    var chars = overlay.querySelectorAll(".bh-preloader-char");
    var reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    for (var i = 0; i < chars.length; i++) {
      var el = chars[i];
      if (reduce) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        continue;
      }

      // WAAPI: continuous ease-out — no sticky cubic-bezier pause.
      if (el.animate) {
        el.animate(
          [
            { opacity: 0, transform: "translateY(120px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          {
            duration: CHAR_DURATION * 1000,
            delay: (START_DELAY + i * CHAR_DELAY) * 1000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          }
        );
      } else {
        el.style.transition =
          "opacity " +
          CHAR_DURATION +
          "s cubic-bezier(0.22, 1, 0.36, 1) " +
          (START_DELAY + i * CHAR_DELAY) +
          "s, transform " +
          CHAR_DURATION +
          "s cubic-bezier(0.22, 1, 0.36, 1) " +
          (START_DELAY + i * CHAR_DELAY) +
          "s";
        void el.offsetWidth;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }
    }
  }

  function dismiss() {
    if (done) return;
    done = true;
    window.__bhPreloaderDone = true;
    document.documentElement.classList.remove("bh-preloader-playing");
    document.documentElement.classList.add("bh-preloader-done");
    hideFramerLoader();

    var overlay = overlayEl || document.getElementById("bh-preloader");
    if (!overlay) return;
    overlay.classList.add("bh-preloader-exit");
    overlay.style.pointerEvents = "none";
    window.setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      overlayEl = null;
    }, EXIT_MS);
  }

  function start() {
    if (started || done) return;
    if (!document.body) return;

    started = true;
    ensureStyles();
    hideFramerLoader();

    var overlay = document.createElement("div");
    overlay.id = "bh-preloader";
    overlay.className = "bh-preloader";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="bh-preloader__stage">' +
      '<div class="bh-preloader__text">' +
      '<p class="bh-preloader__label">' +
      buildLetters() +
      "</p></div></div>";

    document.body.appendChild(overlay);
    overlayEl = overlay;
    void overlay.offsetWidth;

    animateLetters(overlay);
    window.setTimeout(dismiss, DISMISS_MS);
  }

  function waitForBody() {
    if (document.body) {
      start();
      return;
    }
    var mo = new MutationObserver(function () {
      if (document.body) {
        mo.disconnect();
        start();
      }
    });
    mo.observe(document.documentElement, { childList: true });
  }

  waitForBody();

  window.addEventListener("load", function () {
    if (!started) start();
    window.setTimeout(function () {
      if (!done) dismiss();
    }, DISMISS_MS + 1200);
  });
})();
