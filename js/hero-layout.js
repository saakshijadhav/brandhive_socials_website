/**
 * Keep the hero's viewport offset and paragraph rule in sync with real layout.
 * Fonts, wrapping, and breakpoint hydration can change both after first paint.
 * Animation timing stays with the existing Framer components.
 */
(function () {
  "use strict";

  var scheduled = false;
  var watched = new WeakSet();
  var watchedHeader = null;
  var headerObserver = new MutationObserver(scheduleLayout);
  var sizeObserver = window.ResizeObserver
    ? new ResizeObserver(scheduleLayout)
    : null;

  function setMetric(element, name, value) {
    var next = Math.round(value * 100) / 100 + "px";
    if (element.style.getPropertyValue(name) !== next) {
      element.style.setProperty(name, next);
    }
  }

  function wordBounds(paragraph, last) {
    var nodes = [];
    var walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (/\S/.test(node.textContent)) nodes.push(node);
    }
    node = last ? nodes[nodes.length - 1] : nodes[0];
    if (!node) return paragraph.getBoundingClientRect();
    var text = node.textContent;
    var match = last ? /\S+\s*$/.exec(text) : /\S+/.exec(text);
    var range = document.createRange();
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].trimEnd().length);
    return range.getBoundingClientRect();
  }

  function updateLayout() {
    scheduled = false;
    var header = document.querySelector("header");
    if (header) {
      if (header !== watchedHeader) {
        headerObserver.disconnect();
        // Menu variants animate header padding without resizing the nav's box.
        headerObserver.observe(header, { attributes: true, attributeFilter: ["class", "style"] });
        watchedHeader = header;
      }
      var bar = header.querySelector('nav[data-framer-name="Top"]');
      var style = window.getComputedStyle(header);
      // The expanding menu is inside header. Only the permanent top bar sets
      // the hero inset; measuring the whole open header would stretch the hero.
      var height = bar ? bar.getBoundingClientRect().height +
        (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0) +
        (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0)
        : header.getBoundingClientRect().height;
      setMetric(document.documentElement, "--bh-header-height", height);
      var observed = bar || header;
      if (sizeObserver && !watched.has(observed)) {
        watched.add(observed);
        sizeObserver.observe(observed);
      }
    }

    document.querySelectorAll(".bh-hero-copy").forEach(function (copy) {
      if (!copy.getBoundingClientRect().height) return;
      var paragraphs = copy.querySelectorAll(".bh-hero-copy__body");
      if (!paragraphs.length) return;
      var first = wordBounds(paragraphs[0], false);
      var last = wordBounds(paragraphs[paragraphs.length - 1], true);
      var container = copy.getBoundingClientRect();
      setMetric(copy, "--bh-copy-rule-top", first.top - container.top);
      setMetric(copy, "--bh-copy-rule-height", Math.max(0, last.bottom - first.top));
      if (sizeObserver && !watched.has(copy)) {
        watched.add(copy);
        sizeObserver.observe(copy);
      }
    });
  }

  function scheduleLayout() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateLayout);
  }

  function init() {
    scheduleLayout();
    new MutationObserver(function (mutations) {
      if (mutations.some(function (mutation) {
        var target = mutation.target;
        return target && target.closest &&
          target.closest('[data-framer-name="First screen"], header');
      })) scheduleLayout();
    }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", scheduleLayout, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleLayout);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else init();
})();
