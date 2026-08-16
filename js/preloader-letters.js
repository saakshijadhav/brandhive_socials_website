/**
 * BrandHive Socials - single preloader.
 * Letters reveal one-by-one, then hold until BrandHive content is ready
 * (rebrand + custom sections) so no Framer template flash shows first.
 */
(function () {
  "use strict";

  if (window.__bhPreloaderCtrl) return;
  window.__bhPreloaderCtrl = true;

  document.documentElement.classList.add("bh-preloader-playing");

  var TEXT = "BrandHive Socials";
  /** Delay before first letter */
  var START_DELAY = 0.12;
  /** Constant gap between each letter start (steady cadence) */
  var CHAR_STAGGER = 0.085;
  /** Quick settle so each glyph reads as fully on before the next */
  var CHAR_DURATION = 0.16;
  var HOLD_MS = 420;
  var EXIT_MS = 500;
  var TOTAL_MS = Math.round(
    (START_DELAY + (TEXT.length - 1) * CHAR_STAGGER + CHAR_DURATION) * 1000,
  );
  var LETTERS_DONE_MS = TOTAL_MS + HOLD_MS;
  /** Absolute failsafe so the site never stays locked behind the overlay */
  var FAILSAFE_MS = 5200;

  var started = false;
  var done = false;
  var lettersDone = false;
  var overlayEl = null;
  var hidePoll = null;

  var readyFlags = { rebrand: false, hydration: false };

  function ensureStyles() {
    if (document.getElementById("bh-preloader-anim")) return;
    var css = [
      "#bh-preloader{",
      "position:fixed;inset:0;z-index:100000;pointer-events:all;",
      "background:#0a0a0a;opacity:1;",
      "transition:opacity .5s ease;",
      "-webkit-font-smoothing:antialiased}",
      "#bh-preloader.bh-preloader-exit{opacity:0;pointer-events:none}",
      "#bh-preloader .bh-preloader__stage{",
      "position:absolute;inset:0;overflow:hidden;",
      "display:flex;align-items:center;justify-content:center}",
      "#bh-preloader .bh-preloader__text{",
      "position:relative;z-index:1;margin:0;",
      "width:min(92vw,1100px);text-align:center}",
      /* Match hero BrandHive / Socials wordmark: Playfair Display */
      "#bh-preloader .bh-preloader__label{",
      "margin:0;",
      'font-family:"Playfair Display",Georgia,"Times New Roman",serif;',
      "font-style:normal;",
      "font-weight:600;",
      "font-size:clamp(2.4rem,9.5vw,6rem);",
      "letter-spacing:0.02em;",
      "line-height:0.94;",
      "color:#fff;",
      "text-align:center;",
      "white-space:nowrap}",
      "#bh-preloader .bh-preloader-line{display:inline-block;white-space:nowrap}",
      "#bh-preloader .bh-preloader-char{",
      "display:inline-block;",
      "opacity:0;",
      "transform:translateY(0.35em);",
      "will-change:transform,opacity}",
      "@media (max-width:809.98px){",
      "#bh-preloader .bh-preloader__label{",
      "font-size:clamp(2rem,11vw,3.6rem);",
      "white-space:normal;",
      "line-height:1.08}",
      "#bh-preloader .bh-preloader-line{white-space:normal}}",
      "@media (max-width:479.98px){",
      "#bh-preloader .bh-preloader__label{",
      "font-size:clamp(1.85rem,10.5vw,2.75rem);",
      "max-width:92vw}}",
      "@media (prefers-reduced-motion:reduce){",
      "#bh-preloader .bh-preloader-char{",
      "opacity:1!important;transform:none!important}}",
    ].join("");

    var style = document.createElement("style");
    style.id = "bh-preloader-anim";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function hideFramerLoader() {
    var nodes = document.querySelectorAll(
      ".framer-143iyx0-container, .framer-1lgjvo2-container, .bh-preloader-text",
    );
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].style.setProperty("display", "none", "important");
      nodes[i].style.setProperty("visibility", "hidden", "important");
      nodes[i].style.setProperty("opacity", "0", "important");
      nodes[i].style.setProperty("pointer-events", "none", "important");
    }
  }

  function isContentReady() {
    return (
      window.__bhContentReady === true ||
      (readyFlags.rebrand && readyFlags.hydration)
    );
  }

  function markContentReady() {
    if (window.__bhContentReady) {
      tryDismiss();
      return;
    }
    window.__bhContentReady = true;
    document.documentElement.classList.add("bh-content-ready");
    tryDismiss();
  }

  window.__bhMarkReady = function (flag) {
    if (flag === "rebrand") readyFlags.rebrand = true;
    else if (flag === "hydration") readyFlags.hydration = true;
    else if (flag === "force") {
      readyFlags.rebrand = true;
      readyFlags.hydration = true;
    }
    if (readyFlags.rebrand && readyFlags.hydration) markContentReady();
  };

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
        el.style.transform = "none";
        continue;
      }

      var delayMs = (START_DELAY + i * CHAR_STAGGER) * 1000;
      var durationMs = CHAR_DURATION * 1000;

      if (el.animate) {
        el.animate(
          [
            { opacity: 0, transform: "translateY(0.35em)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: durationMs,
            delay: delayMs,
            easing: "linear",
            fill: "forwards",
          },
        );
      } else {
        el.style.transition =
          "opacity " +
          CHAR_DURATION +
          "s linear " +
          (START_DELAY + i * CHAR_STAGGER) +
          "s, transform " +
          CHAR_DURATION +
          "s linear " +
          (START_DELAY + i * CHAR_STAGGER) +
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
    if (hidePoll) {
      window.clearInterval(hidePoll);
      hidePoll = null;
    }
    document.documentElement.classList.remove("bh-preloader-playing");
    document.documentElement.classList.add("bh-preloader-done");
    document.documentElement.classList.add("bh-content-ready");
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

  function tryDismiss() {
    if (done) return;
    if (!lettersDone) return;
    if (!isContentReady()) return;
    dismiss();
  }

  function start() {
    if (started || done) return;
    if (!document.body) return;

    // Never mount a second overlay
    var existing = document.getElementById("bh-preloader");
    if (existing) {
      started = true;
      overlayEl = existing;
      return;
    }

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
    window.setTimeout(function () {
      lettersDone = true;
      tryDismiss();
    }, LETTERS_DONE_MS);

    // Failsafe: never block the site forever
    window.setTimeout(function () {
      lettersDone = true;
      window.__bhMarkReady("force");
    }, FAILSAFE_MS);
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

  // Suppress Framer's built-in loader if it hydrates later (one overlay only)
  hidePoll = window.setInterval(function () {
    if (done) {
      window.clearInterval(hidePoll);
      hidePoll = null;
      return;
    }
    hideFramerLoader();
  }, 200);

  window.addEventListener("load", function () {
    if (!started) start();
    hideFramerLoader();
  });
})();
