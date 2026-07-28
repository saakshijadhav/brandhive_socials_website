/**
 * BrandHive Socials preloader — single run, outside Framer's React tree.
 * Framer's SSR loader is hidden immediately so hydrate remounts can't replay it.
 */
(function () {
  "use strict";

  if (window.__bhPreloaderCtrl) return;
  window.__bhPreloaderCtrl = true;

  // Suppress Framer loader as early as possible.
  document.documentElement.classList.add("bh-preloader-playing");

  var TEXT = "BrandHive Socials";
  var START_DELAY = 0.3;
  var CHAR_DELAY = 0.09;
  var DISMISS_MS = 2800;
  var EXIT_MS = 450;
  var started = false;
  var done = false;

  function hideFramerLoader() {
    document
      .querySelectorAll(".framer-143iyx0-container, .framer-1lgjvo2-container")
      .forEach(function (el) {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("opacity", "0", "important");
        el.style.setProperty("pointer-events", "none", "important");
      });
  }

  function buildLetters() {
    var html = '<span class="bh-preloader-line">';
    for (var i = 0; i < TEXT.length; i++) {
      var ch = TEXT.charAt(i);
      var glyph = ch === " " ? "&nbsp;" : ch;
      var delay = (START_DELAY + i * CHAR_DELAY).toFixed(3);
      html +=
        '<span class="bh-preloader-char" style="animation-delay:' +
        delay +
        's">' +
        glyph +
        "</span>";
    }
    return html + "</span>";
  }

  function dismiss(overlay) {
    if (done) return;
    done = true;
    window.__bhPreloaderDone = true;
    document.documentElement.classList.remove("bh-preloader-playing");
    document.documentElement.classList.add("bh-preloader-done");
    hideFramerLoader();

    if (!overlay) return;
    overlay.classList.add("bh-preloader-exit");
    overlay.style.pointerEvents = "none";
    window.setTimeout(function () {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, EXIT_MS);
  }

  function start() {
    if (started || done) return;
    if (!document.body) return;

    started = true;
    hideFramerLoader();

    var overlay = document.createElement("div");
    overlay.id = "bh-preloader";
    overlay.className = "bh-preloader";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="bh-preloader__bg"></div>' +
      '<div class="bh-preloader__text bh-preloader-text bh-preloader-text--play">' +
      '<p class="bh-preloader__label">' +
      buildLetters() +
      "</p></div>";

    document.body.appendChild(overlay);
    void overlay.offsetWidth;

    window.setTimeout(function () {
      dismiss(overlay);
    }, DISMISS_MS);
  }

  function onMutations() {
    if (done || started) {
      hideFramerLoader();
      return;
    }
    start();
  }

  function boot() {
    start();
    if (!document.body) return;
    var obs = new MutationObserver(onMutations);
    obs.observe(document.body, { childList: true, subtree: true });
    window.setTimeout(function () {
      obs.disconnect();
    }, 5000);
  }

  function waitForBody() {
    if (document.body) {
      boot();
      return;
    }
    var mo = new MutationObserver(function () {
      if (document.body) {
        mo.disconnect();
        boot();
      }
    });
    mo.observe(document.documentElement, { childList: true });
  }

  waitForBody();

  window.addEventListener("load", function () {
    if (!started) start();
    window.setTimeout(function () {
      if (!done) dismiss(document.getElementById("bh-preloader"));
    }, DISMISS_MS + 800);
  });
})();
