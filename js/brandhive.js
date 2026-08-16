/**
 * BrandHive Socials - Custom runtime modules
 * Merged deferred scripts. Each module is an isolated IIFE with its own guard.
 * Order: about → testimonials → clients → cta-banner → packages → strategy-call → quote-bridge → why-us → nav
 */

/* Shared: run after Framer/React hydration to avoid console #418/#423 mismatches. */
(function () {
  "use strict";
  if (window.__bhAfterHydration) return;
  var queue = [];
  var flushed = false;
  function flush() {
    if (flushed) return;
    flushed = true;
    var fns = queue.splice(0, queue.length);
    requestAnimationFrame(function () {
      setTimeout(function () {
        for (var i = 0; i < fns.length; i++) {
          try {
            fns[i]();
          } catch (e) {}
        }
        // Custom BrandHive sections are in place - safe to reveal under preloader.
        if (typeof window.__bhMarkReady === "function") {
          window.__bhMarkReady("hydration");
        }
      }, 220);
    });
  }
  window.__bhAfterHydration = function (fn) {
    if (typeof fn !== "function") return;
    if (flushed) {
      setTimeout(fn, 0);
      return;
    }
    queue.push(fn);
  };
  if (document.readyState === "complete") flush();
  else {
    window.addEventListener("load", flush);
    setTimeout(flush, 3200);
  }
})();

/* --- about.js --- */
(function () {
  "use strict";

  var sectionTemplate = null;
  var observedSections = new WeakSet();
  var viewObserver = null;

  // Capture SSR markup immediately - Framer phone/tablet hydration can drop #about.
  (function captureAboutEarly() {
    var existing = document.getElementById("about");
    if (existing) sectionTemplate = existing.cloneNode(true);
  })();

  function revealOnScroll(section) {
    if (!section || observedSections.has(section)) return;
    observedSections.add(section);

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      section.classList.add("in-view");
      return;
    }

    if (!viewObserver) {
      viewObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            viewObserver.unobserve(entry.target);
          });
        },
        {
          root: null,
          rootMargin: "0px 0px -10% 0px",
          threshold: 0.15,
        },
      );
    }

    viewObserver.observe(section);
  }

  function findInsertAnchor() {
    return (
      document.querySelector('section[data-framer-name="Testimonials"]') ||
      document.querySelector("section.framer-dvu3oi") ||
      document.querySelector('section[data-framer-name="Services"]') ||
      document.getElementById("services") ||
      null
    );
  }

  function ensureAboutSection() {
    var section = document.getElementById("about");
    var anchor = findInsertAnchor();

    // Hide any leftover Showreel clones Framer may rehydrate.
    document
      .querySelectorAll("section.framer-1dgpip1:not(#about)")
      .forEach(function (el) {
        el.style.display = "none";
      });

    if (!section && sectionTemplate && anchor && anchor.parentNode) {
      section = sectionTemplate.cloneNode(true);
      section.id = "about";
      anchor.parentNode.insertBefore(section, anchor);
    }

    if (section) revealOnScroll(section);
  }

  function initAboutSection() {
    var section = document.getElementById("about");
    if (section && !sectionTemplate) {
      sectionTemplate = section.cloneNode(true);
    }

    ensureAboutSection();

    if ("MutationObserver" in window && document.body) {
      new MutationObserver(ensureAboutSection).observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }

  window.__bhAfterHydration(initAboutSection);
})();


/* --- testimonials.js --- */
/**
 * Testimonials: keep Intro card fixed; put all review cards in one
 * right-to-left auto-scrolling marquee. Extra reviews clone Framer cards
 * so design/typography stay identical.
 */
(function () {
  "use strict";

  if (window.__bhTestimonialsLoaded) return;
  window.__bhTestimonialsLoaded = true;

  var EXTRA = [
    {
      name: "Soheb Manyar",
      role: "Entrepreneur",
      quote:
        "Saakshi helped me gain clarity on how I should position myself on LinkedIn. I had been confused for a long time, and the session was incredibly helpful. Thank you, Saakshi!",
      avatar: "assets/images/7XElicIcn53vdnwyFHTpct98.jpg",
    },
    {
      name: "Rakshit Pagariya",
      role: "Consultation Client",
      quote:
        "I had a very insightful and amazing session with Saakshi. She has precise strategies that can help improve your LinkedIn presence. The session was extremely value-driven, detailed, and she made every concept easy to understand.",
      avatar: "assets/images/D53nCbgrC45WamdByYxomUf9c.jpg",
    },
    {
      name: "Sushma Pattar",
      role: "Consultation Client",
      quote:
        "I loved the way you tailored your strategy according to my needs. It truly was a value-driven call. I can't wait to implement all the suggestions and see the results. Thank you so much!",
      avatar: "assets/images/fqOOPJWEd96G4368QW9n1dcVU.jpg",
    },
    {
      name: "Nivithasri",
      role: "Consultation Client",
      quote:
        "I had a consultation call with Saakshi and thoroughly enjoyed the session. She explained everything in detail and suggested practical solutions for my personal branding challenges. I would highly recommend her to anyone struggling with personal branding.",
      avatar: "assets/images/lVMA2BWo8D0yz8GINpzGpDx4.jpg",
    },
  ];

  var mutating = false;

  function fillCard(root, item) {
    var name = root.querySelector(".framer-oyhvcg p");
    if (name) name.textContent = item.name;

    var role = root.querySelector(".framer-1wuq2o9 p");
    if (role) role.textContent = item.role;

    var quote = root.querySelector(".framer-j1a15y p");
    if (quote) quote.textContent = item.quote;
  }

  function unhideAppear(clone) {
    var nodes = [clone];
    clone.querySelectorAll("*").forEach(function (el) {
      nodes.push(el);
    });
    nodes.forEach(function (el) {
      el.removeAttribute("data-framer-appear-id");
      if (!el.style) return;
      if (el.style.opacity === "0" || el.style.opacity === "0.001") {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.willChange = "auto";
      }
    });
  }

  function isShown(el) {
    if (!el || !el.isConnected) return false;
    try {
      var style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
    } catch (e) {
      return true;
    }
    return true;
  }

  function cardMount(host) {
    return (
      host.querySelector(".bh-testimonials-marquee__track-source") || host
    );
  }

  function templateNodesFor(host, reversed) {
    var className = reversed
      ? "framer-1hllsft-container"
      : "framer-181puib-container";
    var scope = cardMount(host);
    var out = [];
    Array.prototype.forEach.call(scope.children, function (child) {
      if (child.hasAttribute("data-bh-extra")) return;
      if (child.hasAttribute("data-bh-marquee-clone")) return;
      if (
        child.classList.contains(className) ||
        child.querySelector("." + className)
      ) {
        out.push(child);
      }
    });
    // Fallback: q96ctn is also a stock review card in SSR.
    if (!out.length) {
      Array.prototype.forEach.call(scope.children, function (child) {
        if (child.hasAttribute("data-bh-extra")) return;
        if (child.hasAttribute("data-bh-marquee-clone")) return;
        if (
          child.classList.contains("framer-q96ctn-container") ||
          child.querySelector(".framer-q96ctn-container")
        ) {
          out.push(child);
        }
      });
    }
    return out;
  }

  function ensureMarquee(host) {
    var existing = host.querySelector(".bh-testimonials-marquee");
    if (existing) return existing;

    var marquee = document.createElement("div");
    marquee.className = "bh-testimonials-marquee";
    marquee.setAttribute("data-bh-marquee", "true");
    marquee.setAttribute("aria-label", "Client testimonials");

    var viewport = document.createElement("div");
    viewport.className = "bh-testimonials-marquee__viewport";

    var track = document.createElement("div");
    track.className = "bh-testimonials-marquee__track";

    var source = document.createElement("div");
    source.className = "bh-testimonials-marquee__track-source";

    var cloneWrap = document.createElement("div");
    cloneWrap.className = "bh-testimonials-marquee__track-clone";
    cloneWrap.setAttribute("aria-hidden", "true");

    track.appendChild(source);
    track.appendChild(cloneWrap);
    viewport.appendChild(track);
    marquee.appendChild(viewport);
    host.appendChild(marquee);
    return marquee;
  }

  function collectReviewNodes(host, intro) {
    var nodes = [];
    Array.prototype.forEach.call(host.children, function (child) {
      if (child === intro) return;
      if (child.classList.contains("bh-testimonials-marquee")) return;
      if (!isShown(child)) return;
      // Review card wrappers / containers
      if (
        child.classList.contains("framer-q96ctn-container") ||
        child.classList.contains("framer-1hllsft-container") ||
        child.classList.contains("framer-181puib-container") ||
        child.hasAttribute("data-bh-extra") ||
        child.querySelector(
          ".framer-q96ctn-container, .framer-1hllsft-container, .framer-181puib-container, .framer-k80mU",
        )
      ) {
        nodes.push(child);
      }
    });
    return nodes;
  }

  function syncMarqueeClones(marquee) {
    var source = marquee.querySelector(".bh-testimonials-marquee__track-source");
    var cloneWrap = marquee.querySelector(".bh-testimonials-marquee__track-clone");
    if (!source || !cloneWrap) return;

    cloneWrap.innerHTML = "";
    Array.prototype.forEach.call(source.children, function (child) {
      var clone = child.cloneNode(true);
      clone.setAttribute("data-bh-marquee-clone", "true");
      clone.removeAttribute("data-bh-extra");
      // Avoid duplicate interactive focus targets in the clone strip.
      clone.querySelectorAll("a, button").forEach(function (el) {
        el.setAttribute("tabindex", "-1");
      });
      cloneWrap.appendChild(clone);
    });
  }

  function setupMarquee(host) {
    var intro =
      host.querySelector(':scope > [data-framer-name="Intro"]') ||
      host.querySelector(":scope > .framer-1gh0xjw");
    if (!intro) return;

    host.classList.add("bh-testimonials-layout");
    var marquee = ensureMarquee(host);
    var source = marquee.querySelector(".bh-testimonials-marquee__track-source");
    if (!source) return;

    // Move any loose review cards into the source strip.
    var loose = collectReviewNodes(host, intro);
    loose.forEach(function (node) {
      source.appendChild(node);
      unhideAppear(node);
    });

    // Also pull any review cards that somehow stayed as host siblings inside
    // hidden wrappers after hydration (no-op if already moved).
    syncMarqueeClones(marquee);
  }

  function applyExtras() {
    if (mutating) return;
    var section =
      document.querySelector('section[data-framer-name="Testimonials"]') ||
      document.querySelector("section.framer-dvu3oi");
    if (!section) return;

    section.querySelectorAll(".framer-bn2dx9 .framer-text").forEach(function (el) {
      el.innerHTML =
        '<span class="framer-text" style="--framer-text-color: rgba(10, 10, 10, 0.6)">Trusted by founders</span> ' +
        "and professionals" +
        '<span class="framer-text" style="--framer-text-color: rgba(0, 0, 0, 0.6)"> to build stronger LinkedIn presence and generate meaningful results.</span>';
    });

    section
      .querySelectorAll('.framer-1xp3t2u[data-framer-name="Rating Count"]')
      .forEach(function (el) {
        el.style.display = "none";
      });

    var calendlyUrl =
      "https://calendly.com/saakshi_jadhav/discovery-call";
    section.querySelectorAll("a[href]").forEach(function (a) {
      var label = String(a.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
      if (label.indexOf("book a call") === -1) return;
      if (a.getAttribute("href") !== calendlyUrl) {
        a.setAttribute("href", calendlyUrl);
      }
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });

    var host = section.querySelector(".framer-mr0vhf");
    if (!host) return;

    mutating = true;
    try {
      // Ensure marquee exists early so extras append into the strip.
      setupMarquee(host);

      var mount = cardMount(host);
      var have = mount.querySelectorAll(
        "[data-bh-extra]:not([data-bh-marquee-clone])",
      ).length;
      var normalTemplates = templateNodesFor(host, false);
      var reversedTemplates = templateNodesFor(host, true);
      if (!normalTemplates.length && !reversedTemplates.length) {
        setupMarquee(host);
        return;
      }

      var perItem =
        (reversedTemplates.length || normalTemplates.length) ||
        normalTemplates.length ||
        reversedTemplates.length;
      var expected = EXTRA.length * perItem;
      // Cap: after hydration usually 1 template per orientation.
      if (!expected) expected = EXTRA.length;

      if (have !== expected) {
        mount
          .querySelectorAll("[data-bh-extra]:not([data-bh-marquee-clone])")
          .forEach(function (el) {
            el.remove();
          });

        EXTRA.forEach(function (item, i) {
          var templates = i % 2 === 0 ? reversedTemplates : normalTemplates;
          if (!templates.length) {
            templates = normalTemplates.length
              ? normalTemplates
              : reversedTemplates;
          }
          templates.forEach(function (tpl) {
            var clone = tpl.cloneNode(true);
            clone.setAttribute("data-bh-extra", String(i));
            unhideAppear(clone);
            fillCard(clone, item);
            mount.appendChild(clone);
          });
        });
      }

      setupMarquee(host);
    } finally {
      mutating = false;
    }
  }

  function init() {
    applyExtras();
    // Hydration can reshuffle DOM after first paint.
    [800, 2000, 4500].forEach(function (ms) {
      setTimeout(applyExtras, ms);
    });

    if ("MutationObserver" in window && document.body) {
      var timer = null;
      var scheduling = false;
      new MutationObserver(function (mutations) {
        if (scheduling || mutating) return;
        var relevant = mutations.some(function (m) {
          if (
            m.target &&
            m.target.closest &&
            (m.target.closest("[data-bh-extra]") ||
              m.target.closest("[data-bh-marquee]") ||
              m.target.closest(".bh-testimonials-marquee"))
          ) {
            return false;
          }
          return true;
        });
        if (!relevant) return;
        scheduling = true;
        clearTimeout(timer);
        timer = setTimeout(function () {
          scheduling = false;
          applyExtras();
        }, 200);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- clients-marquee.js --- */
(function () {
  "use strict";

  var mutating = false;

  /** Only these client logos - replaces Framer placeholders */
  var CLIENT_LOGOS = [
    {
      src: "assets/icons/clients/portl.png",
      alt: "PORTL",
    },
    {
      src: "assets/icons/clients/fire-boltt.png",
      alt: "Fire-Boltt",
    },
    {
      src: "assets/icons/clients/inde-wild.png",
      alt: "indē wild",
    },
    {
      src: "assets/icons/clients/weaving-vibes.png",
      alt: "Weaving Vibes",
    },
    {
      src: "assets/icons/clients/boltt.png?v=1",
      alt: "boltt",
    },
    {
      src: "assets/icons/clients/zet.png?v=2",
      alt: "ZET",
    },
    {
      src: "assets/icons/clients/tagmango.png?v=2",
      alt: "Tagmango",
    },
  ];

  function syncClones(marquee) {
    var source = marquee.querySelector(".bh-clients-marquee__track-source");
    var cloneWrap = marquee.querySelector(".bh-clients-marquee__track-clone");
    if (!source || !cloneWrap) return;

    cloneWrap.innerHTML = "";
    Array.prototype.forEach.call(source.children, function (child) {
      var clone = child.cloneNode(true);
      clone.setAttribute("data-bh-clients-clone", "true");
      cloneWrap.appendChild(clone);
    });
  }

  function buildLogoCard(logo) {
    var card = document.createElement("div");
    card.className = "bh-client-logo-card";
    card.setAttribute("data-bh-client-logo", "true");

    var img = document.createElement("img");
    img.src = logo.src;
    img.alt = logo.alt;
    img.decoding = "async";
    img.loading = "lazy";
    img.className = "bh-client-logo-card__img";

    card.appendChild(img);
    return card;
  }

  function fillSource(source) {
    source.innerHTML = "";
    CLIENT_LOGOS.forEach(function (logo) {
      source.appendChild(buildLogoCard(logo));
    });
  }

  function setupMarquee(row) {
    if (!row) return;

    var existing = row.querySelector(":scope > .bh-clients-marquee");
    if (existing) {
      var source = existing.querySelector(".bh-clients-marquee__track-source");
      var needsRefresh =
        !source ||
        source.querySelectorAll("[data-bh-client-logo]").length !==
          CLIENT_LOGOS.length ||
        !!existing.querySelector('img[src*="bolt.png"]:not([src*="boltt"])') ||
        !!existing.querySelector('img[alt="Client"]') ||
        !existing.querySelector('img[src*="zet.png?v=2"]') ||
        !existing.querySelector('img[src*="tagmango.png?v=2"]');
      if (source && needsRefresh) {
        fillSource(source);
      }
      syncClones(existing);
      row.classList.add("bh-clients-logo-row");
      return;
    }

    // Drop Framer placeholder logos - keep only our set
    while (row.firstChild) {
      row.removeChild(row.firstChild);
    }

    var marquee = document.createElement("div");
    marquee.className = "bh-clients-marquee";
    marquee.setAttribute("data-bh-clients-marquee", "true");
    marquee.setAttribute("aria-label", "Client logos");

    var viewport = document.createElement("div");
    viewport.className = "bh-clients-marquee__viewport";

    var track = document.createElement("div");
    track.className = "bh-clients-marquee__track";

    var source = document.createElement("div");
    source.className = "bh-clients-marquee__track-source";
    fillSource(source);

    var cloneWrap = document.createElement("div");
    cloneWrap.className = "bh-clients-marquee__track-clone";
    cloneWrap.setAttribute("aria-hidden", "true");

    track.appendChild(source);
    track.appendChild(cloneWrap);
    viewport.appendChild(track);
    marquee.appendChild(viewport);
    row.appendChild(marquee);
    row.classList.add("bh-clients-logo-row");
    syncClones(marquee);
  }

  function apply() {
    if (mutating) return;
    mutating = true;
    try {
      document
        .querySelectorAll(
          '.framer-7u37s9[data-framer-name="Clients"] .framer-1wou3v3[data-framer-name="Logo"]',
        )
        .forEach(setupMarquee);
    } finally {
      mutating = false;
    }
  }

  function init() {
    apply();
    [600, 1800, 4000].forEach(function (ms) {
      setTimeout(apply, ms);
    });

    if ("MutationObserver" in window && document.body) {
      var timer = null;
      var scheduling = false;
      new MutationObserver(function (mutations) {
        if (scheduling || mutating) return;
        var relevant = mutations.some(function (m) {
          if (
            m.target &&
            m.target.closest &&
            m.target.closest("[data-bh-clients-marquee]")
          ) {
            return false;
          }
          return true;
        });
        if (!relevant) return;
        scheduling = true;
        clearTimeout(timer);
        timer = setTimeout(function () {
          scheduling = false;
          apply();
        }, 200);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- collaborators.js --- */
/**
 * Brand Collaborators logo marquee - sibling BELOW Services (never inside it).
 * Scroll reveal mirrors Hero → Clients: tucked under the Services box with
 * translateY + scale as that box scrolls away.
 */
(function () {
  "use strict";

  var SECTION_ID = "collaborators";
  var TITLE = "Brand Collaborators";
  var mutating = false;
  var scrollBound = false;
  var reduceMotion = false;

  var BRAND_COLLABORATOR_LOGOS = [
    {
      src: "assets/icons/clients/brand-collaborators/linkedin.png?v=2",
      alt: "LinkedIn",
    },
    {
      src: "assets/icons/clients/brand-collaborators/swiggy.png?v=2",
      alt: "Swiggy",
    },
    {
      src: "assets/icons/clients/brand-collaborators/vantara.png?v=2",
      alt: "Vantara",
    },
    {
      src: "assets/icons/clients/brand-collaborators/myntra.png?v=6",
      alt: "Myntra",
    },
    {
      src: "assets/icons/clients/brand-collaborators/licious.png?v=2",
      alt: "Licious",
    },
    {
      src: "assets/icons/clients/brand-collaborators/boltt.png?v=2",
      alt: "Boltt",
    },
    {
      src: "assets/icons/clients/brand-collaborators/zomato.png?v=2",
      alt: "Zomato",
    },
  ];

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function getServices() {
    return (
      document.getElementById("services") ||
      document.querySelector('section[data-framer-name="Services"]')
    );
  }

  function syncClones(marquee) {
    if (!marquee) return;
    var source = marquee.querySelector(".bh-clients-marquee__track-source");
    var cloneWrap = marquee.querySelector(".bh-clients-marquee__track-clone");
    if (!source || !cloneWrap) return;

    cloneWrap.innerHTML = "";
    Array.prototype.forEach.call(source.children, function (child) {
      var clone = child.cloneNode(true);
      clone.setAttribute("data-bh-clients-clone", "true");
      cloneWrap.appendChild(clone);
    });
  }

  function buildLogoCard(logo) {
    var card = document.createElement("div");
    card.className = "bh-client-logo-card";
    if (logo.scale) {
      card.className += " bh-client-logo-card--" + logo.scale;
    }
    card.setAttribute("data-bh-client-logo", "true");

    var img = document.createElement("img");
    img.src = logo.src;
    img.alt = logo.alt;
    img.decoding = "async";
    img.loading = "eager";
    img.className = "bh-client-logo-card__img";

    card.appendChild(img);
    return card;
  }

  function buildMarquee() {
    var marquee = document.createElement("div");
    marquee.className = "bh-clients-marquee";
    marquee.setAttribute("data-bh-clients-marquee", "true");
    marquee.setAttribute("aria-label", TITLE);

    var viewport = document.createElement("div");
    viewport.className = "bh-clients-marquee__viewport";

    var track = document.createElement("div");
    track.className = "bh-clients-marquee__track";

    var source = document.createElement("div");
    source.className = "bh-clients-marquee__track-source";
    BRAND_COLLABORATOR_LOGOS.forEach(function (logo) {
      source.appendChild(buildLogoCard(logo));
    });

    var cloneWrap = document.createElement("div");
    cloneWrap.className = "bh-clients-marquee__track-clone";
    cloneWrap.setAttribute("aria-hidden", "true");

    track.appendChild(source);
    track.appendChild(cloneWrap);
    viewport.appendChild(track);
    marquee.appendChild(viewport);
    syncClones(marquee);
    return marquee;
  }

  function updateReveal() {
    var section = document.getElementById(SECTION_ID);
    var panel = section && section.querySelector(".bh-collaborators__panel");
    var services = getServices();
    if (!section || !panel || !services) return;

    var mainGap = 190;
    try {
      if (window.matchMedia("(max-width: 809.98px)").matches) mainGap = 50;
      else if (window.matchMedia("(max-width: 1199.98px)").matches)
        mainGap = 120;
    } catch (e) {}

    if (reduceMotion) {
      panel.style.transform = "none";
      section.style.marginBottom = -mainGap + "px";
      return;
    }

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var servicesRect = services.getBoundingClientRect();
    var start = vh * 0.92;
    var end = vh * 0.28;
    var progress = clamp((start - servicesRect.bottom) / (start - end), 0, 1);

    var lift = window.matchMedia("(max-width: 809.98px)").matches ? 160 : 290;
    var y = (1 - progress) * -lift;
    var scale = 0.95 + progress * 0.05;
    panel.style.transform =
      "translate3d(0, " + y + "px, 0) scale(" + scale + ")";
    section.style.marginBottom = -(mainGap + (1 - progress) * lift) + "px";
  }

  function bindScrollReveal() {
    if (scrollBound) {
      updateReveal();
      return;
    }
    scrollBound = true;
    reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        updateReveal();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateReveal();
  }

  function ensurePanel(section) {
    var panel = section.querySelector(".bh-collaborators__panel");
    if (panel) return panel;

    var inner = section.querySelector(".bh-collaborators__inner");
    if (!inner) return null;

    panel = document.createElement("div");
    panel.className = "bh-collaborators__panel";
    section.insertBefore(panel, inner);
    panel.appendChild(inner);
    return panel;
  }

  function setTitle(section) {
    var label = section.querySelector(".bh-collaborators__label");
    if (!label) return;
    var icon = label.querySelector(".bh-collaborators__label-icon");
    label.textContent = "";
    if (icon) label.appendChild(icon);
    else {
      icon = document.createElement("span");
      icon.className = "bh-collaborators__label-icon";
      icon.setAttribute("aria-hidden", "true");
      label.appendChild(icon);
    }
    label.appendChild(document.createTextNode(TITLE));
  }

  function needsLogoRefresh(section) {
    var logos = section.querySelectorAll(
      ".bh-clients-marquee__track-source [data-bh-client-logo]",
    );
    if (logos.length !== BRAND_COLLABORATOR_LOGOS.length) return true;
    if (!section.querySelector('img[src*="brand-collaborators/myntra.png?v=6"]'))
      return true;
    if (!section.querySelector('img[src*="brand-collaborators/boltt.png"]'))
      return true;
    if (!section.querySelector('img[src*="brand-collaborators/licious.png"]'))
      return true;
    if (!section.querySelector('img[src*="brand-collaborators/zomato.png"]'))
      return true;
    if (section.querySelector('img[src*="collaborators/vogue.png"]'))
      return true;
    if (section.querySelector('img[src$=".svg"]')) return true;
    return false;
  }

  function ensureCollaborators() {
    if (mutating) return;
    mutating = true;
    try {
      var services = getServices();
      if (!services || !services.parentNode) return;

      var existing = document.getElementById(SECTION_ID);
      if (existing) {
        ensurePanel(existing);
        setTitle(existing);
        if (needsLogoRefresh(existing)) {
          var row = existing.querySelector(".bh-collaborators__logos");
          if (row) {
            row.innerHTML = "";
            row.appendChild(buildMarquee());
          }
        } else {
          syncClones(existing.querySelector(".bh-clients-marquee"));
        }
        if (existing.previousElementSibling !== services) {
          services.parentNode.insertBefore(existing, services.nextSibling);
        }
        bindScrollReveal();
        return;
      }

      var section = document.createElement("section");
      section.id = SECTION_ID;
      section.className = "bh-collaborators";
      section.setAttribute("data-bh-collaborators", "true");
      section.setAttribute("aria-labelledby", "collaborators-title");
      section.innerHTML =
        '<div class="bh-collaborators__panel">' +
        '<div class="bh-collaborators__inner">' +
        '<div class="bh-collaborators__top">' +
        '<p id="collaborators-title" class="bh-collaborators__label">' +
        '<span class="bh-collaborators__label-icon" aria-hidden="true"></span>' +
        TITLE +
        "</p>" +
        "</div>" +
        '<div class="bh-collaborators__logos bh-clients-logo-row"></div>' +
        "</div>" +
        "</div>";

      var logosHost = section.querySelector(".bh-collaborators__logos");
      logosHost.appendChild(buildMarquee());

      services.parentNode.insertBefore(section, services.nextSibling);
      bindScrollReveal();
    } finally {
      mutating = false;
    }
  }

  function init() {
    ensureCollaborators();
    [600, 1800, 4000].forEach(function (ms) {
      setTimeout(ensureCollaborators, ms);
    });

    if ("MutationObserver" in window && document.body) {
      var timer = null;
      var scheduling = false;
      new MutationObserver(function (mutations) {
        if (scheduling || mutating) return;
        var relevant = mutations.some(function (m) {
          if (
            m.target &&
            m.target.closest &&
            (m.target.closest("#" + SECTION_ID) ||
              m.target.closest("[data-bh-collaborators]"))
          ) {
            return false;
          }
          return true;
        });
        if (!relevant) return;
        scheduling = true;
        clearTimeout(timer);
        timer = setTimeout(function () {
          scheduling = false;
          ensureCollaborators();
        }, 200);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- client-featured-on.js --- */
/**
 * Client Featured On - press/publication logos after the Work/Projects section.
 * Reuses the collaborators marquee visual system with the former Collaborators logos.
 */
(function () {
  "use strict";

  var SECTION_ID = "client-featured-on";
  var TITLE = "Client Featured On";
  var mutating = false;

  var FEATURED_LOGOS = [
    { src: "assets/icons/clients/collaborators/vogue.png?v=2", alt: "Vogue" },
    {
      src: "assets/icons/clients/collaborators/nyt.png?v=2",
      alt: "The New York Times",
      scale: "lg",
    },
    {
      src: "assets/icons/clients/collaborators/yc.png?v=2",
      alt: "Y Combinator",
      scale: "lg",
    },
    { src: "assets/icons/clients/collaborators/femina.png?v=2", alt: "Femina" },
    {
      src: "assets/icons/clients/collaborators/forbes.png?v=2",
      alt: "Forbes 30 Under 30",
    },
    {
      src: "assets/icons/clients/collaborators/economist.png?v=2",
      alt: "The Economist",
      scale: "lg",
    },
  ];

  function getProjects() {
    return (
      document.getElementById("projects") ||
      document.querySelector('section[data-framer-name="Projects"]')
    );
  }

  function syncClones(marquee) {
    if (!marquee) return;
    var source = marquee.querySelector(".bh-clients-marquee__track-source");
    var cloneWrap = marquee.querySelector(".bh-clients-marquee__track-clone");
    if (!source || !cloneWrap) return;

    cloneWrap.innerHTML = "";
    Array.prototype.forEach.call(source.children, function (child) {
      var clone = child.cloneNode(true);
      clone.setAttribute("data-bh-clients-clone", "true");
      cloneWrap.appendChild(clone);
    });
  }

  function buildLogoCard(logo) {
    var card = document.createElement("div");
    card.className = "bh-client-logo-card";
    if (logo.scale) {
      card.className += " bh-client-logo-card--" + logo.scale;
    }
    card.setAttribute("data-bh-client-logo", "true");

    var img = document.createElement("img");
    img.src = logo.src;
    img.alt = logo.alt;
    img.decoding = "async";
    img.loading = "eager";
    img.className = "bh-client-logo-card__img";

    card.appendChild(img);
    return card;
  }

  function buildMarquee() {
    var marquee = document.createElement("div");
    marquee.className = "bh-clients-marquee";
    marquee.setAttribute("data-bh-clients-marquee", "true");
    marquee.setAttribute("aria-label", TITLE);

    var viewport = document.createElement("div");
    viewport.className = "bh-clients-marquee__viewport";

    var track = document.createElement("div");
    track.className = "bh-clients-marquee__track";

    var source = document.createElement("div");
    source.className = "bh-clients-marquee__track-source";
    FEATURED_LOGOS.forEach(function (logo) {
      source.appendChild(buildLogoCard(logo));
    });

    var cloneWrap = document.createElement("div");
    cloneWrap.className = "bh-clients-marquee__track-clone";
    cloneWrap.setAttribute("aria-hidden", "true");

    track.appendChild(source);
    track.appendChild(cloneWrap);
    viewport.appendChild(track);
    marquee.appendChild(viewport);
    syncClones(marquee);
    return marquee;
  }

  function ensurePanel(section) {
    var panel = section.querySelector(".bh-collaborators__panel");
    if (panel) return panel;

    var inner = section.querySelector(".bh-collaborators__inner");
    if (!inner) return null;

    panel = document.createElement("div");
    panel.className = "bh-collaborators__panel";
    section.insertBefore(panel, inner);
    panel.appendChild(inner);
    return panel;
  }

  function needsLogoRefresh(section) {
    var logos = section.querySelectorAll(
      ".bh-clients-marquee__track-source [data-bh-client-logo]",
    );
    if (logos.length !== FEATURED_LOGOS.length) return true;
    if (!section.querySelector('img[src*="collaborators/vogue.png"]'))
      return true;
    if (!section.querySelector(".bh-client-logo-card--lg")) return true;
    return false;
  }

  function resetPanelLayout(section) {
    var panel = section && section.querySelector(".bh-collaborators__panel");
    if (!panel) return;
    panel.style.transform = "none";
    panel.style.willChange = "auto";
    section.style.marginBottom = "";
  }

  function ensureFeaturedOn() {
    if (mutating) return;
    mutating = true;
    try {
      var projects = getProjects();
      if (!projects || !projects.parentNode) return;

      var existing = document.getElementById(SECTION_ID);
      if (existing) {
        ensurePanel(existing);
        resetPanelLayout(existing);
        if (needsLogoRefresh(existing)) {
          var row = existing.querySelector(".bh-collaborators__logos");
          if (row) {
            row.innerHTML = "";
            row.appendChild(buildMarquee());
          }
        } else {
          syncClones(existing.querySelector(".bh-clients-marquee"));
        }
        if (existing.previousElementSibling !== projects) {
          projects.parentNode.insertBefore(existing, projects.nextSibling);
        }
        return;
      }

      var section = document.createElement("section");
      section.id = SECTION_ID;
      section.className = "bh-collaborators bh-client-featured";
      section.setAttribute("data-bh-client-featured", "true");
      section.setAttribute("aria-labelledby", "client-featured-title");
      section.innerHTML =
        '<div class="bh-collaborators__panel">' +
        '<div class="bh-collaborators__inner">' +
        '<div class="bh-collaborators__top">' +
        '<p id="client-featured-title" class="bh-collaborators__label">' +
        '<span class="bh-collaborators__label-icon" aria-hidden="true"></span>' +
        TITLE +
        "</p>" +
        "</div>" +
        '<div class="bh-collaborators__logos bh-clients-logo-row"></div>' +
        "</div>" +
        "</div>";

      var logosHost = section.querySelector(".bh-collaborators__logos");
      logosHost.appendChild(buildMarquee());

      projects.parentNode.insertBefore(section, projects.nextSibling);
      resetPanelLayout(section);
    } finally {
      mutating = false;
    }
  }

  function init() {
    ensureFeaturedOn();
    [700, 2000, 4500].forEach(function (ms) {
      setTimeout(ensureFeaturedOn, ms);
    });

    if ("MutationObserver" in window && document.body) {
      var timer = null;
      var scheduling = false;
      new MutationObserver(function (mutations) {
        if (scheduling || mutating) return;
        var relevant = mutations.some(function (m) {
          if (
            m.target &&
            m.target.closest &&
            (m.target.closest("#" + SECTION_ID) ||
              m.target.closest("[data-bh-client-featured]"))
          ) {
            return false;
          }
          return true;
        });
        if (!relevant) return;
        scheduling = true;
        clearTimeout(timer);
        timer = setTimeout(function () {
          scheduling = false;
          ensureFeaturedOn();
        }, 200);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- marquee-keepalive.js --- */
/**
 * Keep CSS marquees running after tab switches, resize, and sticky hover on touch.
 */
(function () {
  "use strict";

  function restartTrack(track) {
    if (!track) return;
    track.style.animation = "none";
    // Force reflow so the animation restarts cleanly.
    void track.offsetWidth;
    track.style.animation = "";
  }

  function reviveAll() {
    document
      .querySelectorAll(
        ".bh-clients-marquee__track, .bh-testimonials-marquee__track",
      )
      .forEach(restartTrack);
  }

  function init() {
    if (window.__bhMarqueeKeepaliveBound) return;
    window.__bhMarqueeKeepaliveBound = true;

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") return;
      reviveAll();
    });
    window.addEventListener("pageshow", reviveAll);
    window.addEventListener("focus", reviveAll);
    window.addEventListener(
      "orientationchange",
      function () {
        window.setTimeout(reviveAll, 180);
      },
      { passive: true },
    );
    window.addEventListener(
      "resize",
      function () {
        window.clearTimeout(window.__bhMarqueeResizeTimer);
        window.__bhMarqueeResizeTimer = window.setTimeout(reviveAll, 220);
      },
      { passive: true },
    );
  }

  window.__bhAfterHydration(init);
})();


/* --- cta-banner.js --- */
/**
 * Strategy CTA: keep video hidden until ready (no poster/color flash),
 * re-insert before Footer if Framer removes it.
 */
(function () {
  "use strict";

  var sectionTemplate = null;
  var boundVideos = new WeakSet();

  function bindVideo(section) {
    if (!section) return;
    var video = section.querySelector(".cta-banner__video");
    if (!video || boundVideos.has(video)) return;
    boundVideos.add(video);

    // Drop poster so a colorful still never flashes before grayscale video.
    video.removeAttribute("poster");
    video.setAttribute("preload", "metadata");

    function markReady() {
      video.classList.add("is-ready");
    }

    function tryPlay() {
      var playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(markReady).catch(function () {
          // Autoplay blocked - still reveal once we have a frame if possible.
          if (video.readyState >= 2) markReady();
        });
      } else if (video.readyState >= 2) {
        markReady();
      }
    }

    video.addEventListener("playing", markReady);
    video.addEventListener("canplay", tryPlay, { once: true });

    if (video.readyState >= 2) {
      tryPlay();
    } else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            tryPlay();
            io.disconnect();
          });
        },
        { root: null, rootMargin: "120px 0px", threshold: 0.01 },
      );
      io.observe(section);
    } else {
      tryPlay();
    }
  }

  function findFooter() {
    return (
      document.querySelector('footer[data-framer-name="Footer"]') ||
      document.querySelector("footer.framer-11bxfef") ||
      document.querySelector("footer")
    );
  }

  function ensureSection() {
    var section = document.getElementById("cta-banner");
    var footer = findFooter();

    if (!section && sectionTemplate && footer && footer.parentNode) {
      section = sectionTemplate.cloneNode(true);
      var clonedVideo = section.querySelector(".cta-banner__video");
      if (clonedVideo) clonedVideo.classList.remove("is-ready");
      footer.parentNode.insertBefore(section, footer);
    }

    if (section) bindVideo(section);
  }

  function init() {
    var section = document.getElementById("cta-banner");
    if (!section) return;

    sectionTemplate = section.cloneNode(true);
    bindVideo(section);

    if ("MutationObserver" in window && document.body) {
      var scheduled = null;
      new MutationObserver(function () {
        if (scheduled) return;
        scheduled = setTimeout(function () {
          scheduled = null;
          ensureSection();
        }, 200);
      }).observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- packages.js --- */
/**
 * Pricing packages slider - replaces Framer pricing table inside black panel.
 * Delayed + debounced so Framer preloader is not starved.
 */
(function () {
  "use strict";

  if (window.__brandhivePackagesLoaded) return;
  window.__brandhivePackagesLoaded = true;

  var LABEL = "Packages";
  var HEADING_BEFORE = "Choose the Right ";
  var HEADING_EMPHASIS = "Package";
  var HEADING_AFTER = " for You";
  var SUBTEXT =
    "From personal branding foundations to full lead generation - pick the tier that matches your goals and growth stage on LinkedIn.";

  var CHECK_SVG =
    '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.2 6.2l2.4 2.4 5.2-5.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var PACKAGES = [
    {
      num: "Package 01",
      name: "The Foundation",
      tag: "Personal Branding Only",
      featured: false,
      badge: null,
      features: [
        "Banner, headline & SEO-optimized About section",
        "Monthly content calendar (6-12 posts)",
        "Infographics, carousels & static creatives",
        "300+ connection requests every month",
      ],
    },
    {
      num: "Package 02",
      name: "The Immersion",
      tag: "Personal Branding + Lead Generation",
      featured: true,
      badge: "Most Chosen",
      features: [
        "Everything in The Foundation",
        "400+ lead requests via Sales Navigator",
        "ICP messaging, follow-ups & sales funnel",
        "Sales Navigator Advanced included",
        "Priority WhatsApp support & strategy calls",
      ],
    },
    {
      num: "Package 03",
      name: "Lead Generation, Refined",
      tag: "Lead Generation Only",
      featured: false,
      badge: null,
      features: [
        "400+ lead requests sent every month",
        "ICP messaging & a structured sales funnel",
        "Sales Navigator Advanced included",
      ],
    },
  ];

  var viewObserved = new WeakSet();
  var boundSliders = new WeakSet();
  var observer = null;
  var scheduled = null;
  var mutating = false;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildCard(pkg) {
    var classes = "bh-pkg";
    if (pkg.featured) classes += " bh-pkg--featured";
    var badge = pkg.badge
      ? '<span class="bh-pkg__badge">' + escapeHtml(pkg.badge) + "</span>"
      : "";
    var items = pkg.features
      .map(function (f) {
        return (
          '<li><span class="bh-pkg__check" aria-hidden="true">' +
          CHECK_SVG +
          "</span>" +
          escapeHtml(f) +
          "</li>"
        );
      })
      .join("");

    return (
      '<article class="' +
      classes +
      '" data-bh-pkg>' +
      '<div class="bh-pkg__top">' +
      '<p class="bh-pkg__num">' +
      escapeHtml(pkg.num) +
      "</p>" +
      badge +
      "</div>" +
      '<h3 class="bh-pkg__name">' +
      escapeHtml(pkg.name) +
      "</h3>" +
      '<p class="bh-pkg__tag">' +
      escapeHtml(pkg.tag) +
      "</p>" +
      '<hr class="bh-pkg__rule" />' +
      '<p class="bh-pkg__includes">What\'s Included</p>' +
      '<ul class="bh-pkg__list">' +
      items +
      "</ul>" +
      '<a class="bh-pkg__cta" href="https://topmate.io/saakshi_jadhav?utm_source=public_profile&utm_campaign=saakshi_jadhav" target="_blank" rel="noopener noreferrer">' +
      "Enquire" +
      '<span class="bh-pkg__cta-dot" aria-hidden="true"></span>' +
      "</a>" +
      "</article>"
    );
  }

  function buildMarkup() {
    var cards = PACKAGES.map(buildCard).join("");
    return (
      '<div id="bh-packages" class="bh-packages bh-packages--panel bh-packages--prepare" data-bh-packages="true" data-bh-version="10">' +
      '<header class="bh-packages__header">' +
      '<p class="bh-packages__label">' +
      '<span class="bh-packages__label-icon" aria-hidden="true"></span>' +
      escapeHtml(LABEL) +
      "</p>" +
      '<h2 class="bh-packages__title">' +
      '<span class="bh-packages__title-muted">' +
      escapeHtml(HEADING_BEFORE.trim()) +
      "&nbsp;</span>" +
      '<span class="bh-packages__title-keep">' +
      '<span class="bh-packages__title-strong">' +
      escapeHtml(HEADING_EMPHASIS) +
      "</span>" +
      '<span class="bh-packages__title-muted">' +
      escapeHtml(HEADING_AFTER) +
      "</span>" +
      "</span>" +
      "</h2>" +
      '<p class="bh-packages__subtitle">' +
      escapeHtml(SUBTEXT) +
      "</p>" +
      "</header>" +
      '<div class="bh-packages__slider">' +
      '<button type="button" class="bh-packages__nav bh-packages__nav--prev" aria-label="Previous package">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      "</button>" +
      '<div class="bh-packages__track" tabindex="0" role="region" aria-label="Pricing packages">' +
      cards +
      "</div>" +
      '<button type="button" class="bh-packages__nav bh-packages__nav--next" aria-label="Next package">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      "</button>" +
      "</div>" +
      '<div class="bh-packages__dots" role="tablist" aria-label="Package slides"></div>' +
      "</div>"
    );
  }

  function reveal(el) {
    if (!el || viewObserved.has(el)) return;
    viewObserved.add(el);
    function show() {
      el.classList.add("in-view");
      el.classList.remove("bh-packages--prepare");
    }
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show();
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          show();
          io.unobserve(entry.target);
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    // Safety: never leave packages permanently hidden if IO never fires.
    setTimeout(show, 4000);
  }

  function bindSlider(root) {
    if (!root || boundSliders.has(root)) return;
    boundSliders.add(root);

    var track = root.querySelector(".bh-packages__track");
    var dotsWrap = root.querySelector(".bh-packages__dots");
    var prev = root.querySelector(".bh-packages__nav--prev");
    var next = root.querySelector(".bh-packages__nav--next");
    var cards = root.querySelectorAll("[data-bh-pkg]");
    if (!track || !cards.length || !dotsWrap) return;

    dotsWrap.innerHTML = "";
    cards.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "bh-packages__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "Go to package " + (i + 1));
      dot.addEventListener("click", function () {
        cards[i].scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      });
      dotsWrap.appendChild(dot);
    });

    function scrollByCard(dir) {
      var card = cards[0];
      if (!card) return;
      track.scrollBy({
        left: (card.offsetWidth + 18) * dir,
        behavior: "smooth",
      });
    }

    if (prev) prev.addEventListener("click", function () { scrollByCard(-1); });
    if (next) next.addEventListener("click", function () { scrollByCard(1); });

    track.addEventListener(
      "scroll",
      function () {
        var center = track.scrollLeft + track.clientWidth / 2;
        var active = 0;
        cards.forEach(function (card, i) {
          var left = card.offsetLeft;
          var right = left + card.offsetWidth;
          if (center >= left && center < right) active = i;
        });
        dotsWrap.querySelectorAll(".bh-packages__dot").forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === active);
        });
      },
      { passive: true },
    );
  }

  function findMount() {
    var section = document.querySelector('section[data-framer-name="Pricing"]');
    if (!section) return null;
    return (
      section.querySelector('[data-framer-name="Container"]') ||
      section.querySelector(".framer-pvk990") ||
      section
    );
  }

  function ensurePackages() {
    if (mutating) return;
    var mount = findMount();
    if (!mount) return;

    var existing = document.getElementById("bh-packages");
    if (
      existing &&
      existing.querySelector("[data-bh-pkg]") &&
      existing.querySelector(".bh-packages__title-strong") &&
      existing.querySelector(".bh-pkg__cta") &&
      existing.getAttribute("data-bh-version") === "10"
    ) {
      bindSlider(existing);
      reveal(existing);
      return;
    }

    mutating = true;
    try {
      if (observer) observer.disconnect();
      var wrap = document.createElement("div");
      wrap.innerHTML = buildMarkup();
      var block = wrap.firstElementChild;
      if (existing && existing.parentNode) {
        existing.parentNode.replaceChild(block, existing);
      } else {
        var table = mount.querySelector('[data-framer-name="Table container"]');
        if (table) mount.insertBefore(block, table);
        else mount.appendChild(block);
      }
      bindSlider(block);
      reveal(block);
    } finally {
      mutating = false;
      observe();
    }
  }

  function scheduleEnsure() {
    if (scheduled || mutating) return;
    scheduled = setTimeout(function () {
      scheduled = null;
      ensurePackages();
    }, 800);
  }

  function observe() {
    if (!observer || !document.body) return;
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  function start() {
    ensurePackages();
    if ("MutationObserver" in window && document.body) {
      observer = new MutationObserver(function (mutations) {
        if (mutating) return;
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (!m.addedNodes || !m.addedNodes.length) continue;
          // Ignore our own packages subtree churn.
          if (
            m.target &&
            m.target.closest &&
            m.target.closest("#bh-packages")
          ) {
            continue;
          }
          scheduleEnsure();
          return;
        }
      });
      observe();
    }
    setTimeout(ensurePackages, 2500);
    setTimeout(ensurePackages, 5500);
  }

  // Wait until window load so Framer preloader can finish first.
  function boot() {
    if (document.readyState === "complete") {
      setTimeout(start, 600);
      return;
    }
    window.addEventListener("load", function () {
      setTimeout(start, 600);
    });
    // Failsafe if load never fires cleanly
    setTimeout(start, 5000);
  }

  boot();
})();


/* --- strategy-call.js --- */
/**
 * One-time Strategy Call banner - kept directly before Packages/Pricing.
 */
(function () {
  "use strict";

  if (window.__brandhiveStrategyCallLoaded) return;
  window.__brandhiveStrategyCallLoaded = true;

  var markup =
    '<section id="strategy-call" data-framer-name="StrategyCall" aria-labelledby="strategy-call-title">' +
    '<div class="strategy-call__shell">' +
    '<div class="strategy-call__content">' +
    '<p class="strategy-call__label"><span class="strategy-call__label-icon" aria-hidden="true"></span>Strategy call</p>' +
    '<h2 id="strategy-call-title" class="strategy-call__heading">Looking for a one\u2011time <span class="strategy-call__heading-emphasis">Strategy Call</span> instead?</h2>' +
    '<p class="strategy-call__copy">Get focused, practical guidance for your LinkedIn positioning, content and growth strategy-built around your goals.</p>' +
    '<a class="strategy-call__button" href="https://topmate.io/saakshi_jadhav?utm_source=public_profile&utm_campaign=saakshi_jadhav" target="_blank" rel="noopener noreferrer">Book a 1:1 with Saakshi<span class="strategy-call__button-dot" aria-hidden="true"></span></a>' +
    "</div>" +
    '<div class="strategy-call__visual" aria-hidden="true">' +
    '<div class="strategy-call__orb"></div>' +
    '<img class="strategy-call__portrait" src="assets/founder-strategy-cutout.png?v=2" alt="" loading="lazy" decoding="async" />' +
    '<div class="strategy-call__founder"><small>Founder:</small><strong>Saakshi Jadhav</strong></div>' +
    '<div class="strategy-call__metric strategy-call__metric--followers"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>45K+</strong><small>Followers</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--choice"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>People\'s</strong><small>Choice</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--community"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>Community</strong><small>Care</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--rating"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>5/5 Rated</strong><small>On Topmate</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--top"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>Top 5%</strong><small>Topmate</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--bookings"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>13</strong><small>Bookings</small></span></div>' +
    '<div class="strategy-call__metric strategy-call__metric--views"><span class="strategy-call__metric-icon" aria-hidden="true"></span><span><strong>500M+</strong><small>Views generated</small></span></div>' +
    "</div>" +
    "</div>" +
    "</section>";

  var mutating = false;
  var scheduled = null;

  function ensureSection() {
    if (mutating) return;
    var pricing = document.querySelector(
      'section[data-framer-name="Pricing"]',
    );
    if (!pricing || !pricing.parentNode) return;

    // Keep Strategy Call before the quote bridge (when present), else Packages.
    var anchor =
      document.getElementById("quote-bridge") || pricing;

    var section = document.getElementById("strategy-call");
    if (section) {
      var views = section.querySelector(
        ".strategy-call__metric--views strong",
      );
      if (views && /243/i.test(views.textContent || "")) {
        views.textContent = "500M+";
      }
      if (section.nextElementSibling === anchor) return;
    }

    mutating = true;
    try {
      if (!section) {
        var wrap = document.createElement("div");
        wrap.innerHTML = markup;
        section = wrap.firstElementChild;
      }
      pricing.parentNode.insertBefore(section, anchor);
    } finally {
      mutating = false;
    }
  }

  function scheduleEnsure() {
    if (scheduled || mutating) return;
    scheduled = setTimeout(function () {
      scheduled = null;
      ensureSection();
    }, 250);
  }

  function init() {
    ensureSection();
    [800, 2000, 4500].forEach(function (ms) {
      setTimeout(ensureSection, ms);
    });

    if ("MutationObserver" in window && document.body) {
      new MutationObserver(function (mutations) {
        if (mutating) return;
        for (var i = 0; i < mutations.length; i++) {
          var target = mutations[i].target;
          if (
            target &&
            target.closest &&
            target.closest("#strategy-call")
          ) {
            continue;
          }
          scheduleEnsure();
          return;
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- quote-bridge.js --- */
/**
 * Quote bridge - sits between Strategy Call and Packages/Pricing.
 * Includes rotating word animation on the final keyword.
 */
(function () {
  "use strict";

  if (window.__brandhiveQuoteBridgeLoaded) return;
  window.__brandhiveQuoteBridgeLoaded = true;

  var ROTATING_WORDS = ["intent", "strategy", "impact", "authority"];
  var wordTimer = null;
  var wordIndex = 0;
  var activeInner = null;

  var markup =
    '<section id="quote-bridge" data-framer-name="QuoteBridge" aria-label="Quote">' +
    '<div class="quote-bridge__inner">' +
    '<p class="quote-bridge__mark" aria-hidden="true">“</p>' +
    '<p class="quote-bridge__text">Great LinkedIn presence isn’t about posting more - it’s about positioning with ' +
    '<span class="quote-bridge__word" aria-live="polite">' +
    '<span class="quote-bridge__word-inner">intent</span>.' +
    "</span></p>" +
    '<div class="quote-bridge__rule" aria-hidden="true"></div>' +
    '<p class="quote-bridge__attr">BrandHive Socials</p>' +
    "</div>" +
    "</section>";

  var mutating = false;
  var scheduled = null;

  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function lockWordSlotWidth(wordEl, inner) {
    if (!wordEl || !inner) return;

    var probe = document.createElement("span");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText =
      "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;pointer-events:none;";
    var styles = window.getComputedStyle(inner);
    probe.style.font = styles.font;
    probe.style.fontSize = styles.fontSize;
    probe.style.fontWeight = styles.fontWeight;
    probe.style.letterSpacing = styles.letterSpacing;
    probe.style.fontFamily = styles.fontFamily;
    document.body.appendChild(probe);

    var max = 0;
    for (var i = 0; i < ROTATING_WORDS.length; i++) {
      probe.textContent = ROTATING_WORDS[i];
      max = Math.max(max, probe.offsetWidth);
    }
    document.body.removeChild(probe);

    wordEl.style.width = Math.ceil(max) + "px";
  }

  function stopWordRotation() {
    if (wordTimer) {
      window.clearInterval(wordTimer);
      wordTimer = null;
    }
    activeInner = null;
  }

  function swapWord(inner) {
    if (!inner || !inner.isConnected) return;
    inner.classList.remove("is-enter");
    inner.classList.add("is-exit");

    window.setTimeout(function () {
      if (!inner.isConnected) return;
      wordIndex = (wordIndex + 1) % ROTATING_WORDS.length;
      inner.textContent = ROTATING_WORDS[wordIndex];
      inner.classList.remove("is-exit");
      // Force reflow so enter animation can re-trigger.
      void inner.offsetWidth;
      inner.classList.add("is-enter");
      window.setTimeout(function () {
        if (inner.isConnected) inner.classList.remove("is-enter");
      }, 360);
    }, 300);
  }

  function initWordRotation() {
    var section = document.getElementById("quote-bridge");
    if (!section) return;

    var wordEl = section.querySelector(".quote-bridge__word");
    var inner = section.querySelector(".quote-bridge__word-inner");
    if (!wordEl || !inner) return;

    lockWordSlotWidth(wordEl, inner);

    // Already bound to this live element.
    if (activeInner === inner && wordTimer) return;

    stopWordRotation();
    activeInner = inner;
    wordIndex = 0;
    inner.textContent = ROTATING_WORDS[0];
    inner.classList.remove("is-exit", "is-enter");
    lockWordSlotWidth(wordEl, inner);

    if (prefersReducedMotion()) return;

    // First swap after a short delay so users notice the animation.
    wordTimer = window.setInterval(function () {
      if (!activeInner || !activeInner.isConnected) {
        stopWordRotation();
        initWordRotation();
        return;
      }
      swapWord(activeInner);
    }, 2400);
  }

  function ensureSection() {
    if (mutating) return;
    var pricing = document.querySelector(
      'section[data-framer-name="Pricing"]',
    );
    if (!pricing || !pricing.parentNode) return;

    var section = document.getElementById("quote-bridge");
    if (section && section.nextElementSibling === pricing) {
      var strategy = document.getElementById("strategy-call");
      if (strategy && strategy.nextElementSibling !== section) {
        mutating = true;
        try {
          section.parentNode.insertBefore(strategy, section);
        } finally {
          mutating = false;
        }
      }
      initWordRotation();
      return;
    }

    mutating = true;
    try {
      if (!section) {
        var wrap = document.createElement("div");
        wrap.innerHTML = markup;
        section = wrap.firstElementChild;
      }
      pricing.parentNode.insertBefore(section, pricing);

      var strategyCall = document.getElementById("strategy-call");
      if (strategyCall && strategyCall.nextElementSibling !== section) {
        section.parentNode.insertBefore(strategyCall, section);
      }
    } finally {
      mutating = false;
    }

    initWordRotation();
  }

  function scheduleEnsure() {
    if (scheduled || mutating) return;
    scheduled = setTimeout(function () {
      scheduled = null;
      ensureSection();
    }, 250);
  }

  function init() {
    ensureSection();
    [600, 1500, 3000, 6000].forEach(function (ms) {
      setTimeout(ensureSection, ms);
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        var section = document.getElementById("quote-bridge");
        if (!section) return;
        lockWordSlotWidth(
          section.querySelector(".quote-bridge__word"),
          section.querySelector(".quote-bridge__word-inner"),
        );
      }, 150);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        var section = document.getElementById("quote-bridge");
        if (!section) return;
        lockWordSlotWidth(
          section.querySelector(".quote-bridge__word"),
          section.querySelector(".quote-bridge__word-inner"),
        );
      });
    }

    if ("MutationObserver" in window && document.body) {
      new MutationObserver(function (mutations) {
        if (mutating) return;
        for (var i = 0; i < mutations.length; i++) {
          var target = mutations[i].target;
          if (
            target &&
            target.closest &&
            target.closest("#quote-bridge")
          ) {
            continue;
          }
          scheduleEnsure();
          return;
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.__bhAfterHydration(init);
})();


/* --- why-us.js --- */
/**
 * Why us - scroll-linked zoom, corner slide-ins, counters, text reveals.
 * Injected directly above the Services section; keeps the extract's
 * Framer-style scroll-trigger behavior (zoom + scroll 1..4).
 */
(function () {
  "use strict";

  if (window.__brandhiveWhyUsLoaded) return;
  window.__brandhiveWhyUsLoaded = true;

  var REDUCE_MQ = "(prefers-reduced-motion: reduce)";

  var markup =
    '<section id="why-us" data-framer-name="Why us" aria-label="Our Impact">' +
    '<div class="why-us__container">' +
    '<div class="why-us__pattern" aria-hidden="true"></div>' +
    '<div class="why-us__side why-us__side--left">' +
    '<div class="why-us__stats">' +
    '<div class="stat stat--from-left" data-stat="1">' +
    '<div class="stat__value" aria-label="200 plus"><span data-counter="clients">0</span><span>+</span></div>' +
    '<p class="stat__label">Clients Served</p>' +
    "</div>" +
    '<div class="stat stat--from-left" data-stat="2">' +
    '<div class="stat__value" aria-label="46 thousand plus"><span data-counter="posts">0</span><span>K+</span></div>' +
    '<p class="stat__label">Posts Created</p>' +
    "</div>" +
    "</div>" +
    "</div>" +
    '<div class="why-us__middle">' +
    '<div class="why-us__bg"></div>' +
    '<div class="why-us__text">' +
    '<div class="why-us__badge">' +
    '<div class="why-us__dot" aria-hidden="true"></div>' +
    '<p class="why-us__badge-label">Our Impact</p>' +
    "</div>" +
    '<h2 class="why-us__headline"><span>Numbers</span> <span>That</span> <span>Speak</span> <span>Louder</span> <span>Than</span> <span class="why-us__headline-em">Words</span></h2>' +
    "</div>" +
    '<div class="why-us__sign">' +
    '<p class="why-us__blurb">Measurable LinkedIn growth for founders and B2B brands - from impressions and content output to client results that compound over time.</p>' +
    "</div>" +
    "</div>" +
    '<div class="why-us__side why-us__side--right">' +
    '<div class="why-us__stats">' +
    '<div class="stat stat--from-right" data-stat="3">' +
    '<div class="stat__value" aria-label="500 million plus"><span data-counter="impressions">0</span><span>M+</span></div>' +
    '<p class="stat__label">Impressions Generated</p>' +
    "</div>" +
    '<div class="stat stat--from-right" data-stat="4">' +
    '<div class="stat__value" aria-label="35 thousand plus"><span data-counter="leads">0</span><span>K+</span></div>' +
    '<p class="stat__label">Leads Generated</p>' +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +
    '<div class="why-us__triggers" aria-hidden="true">' +
    '<div class="why-us__zoom-trigger" data-why-zoom></div>' +
    '<div class="why-us__text-triggers">' +
    '<div data-why-trigger="1"></div>' +
    '<div data-why-trigger="2"></div>' +
    '<div data-why-trigger="3"></div>' +
    '<div data-why-trigger="4"></div>' +
    "</div>" +
    "</div>" +
    "</section>";

  /* ----- Injection (Framer hydration-safe) ----- */

  var mutating = false;
  var scheduled = null;

  function ensureSection() {
    if (mutating) return;
    var services = document.querySelector(
      'section[data-framer-name="Services"]',
    );
    if (!services || !services.parentNode) return;

    var section = document.getElementById("why-us");
    if (
      section &&
      section.nextElementSibling === services &&
      section.getAttribute("data-bh-why-us") === "v4"
    ) {
      return;
    }

    mutating = true;
    try {
      var wrap = document.createElement("div");
      wrap.innerHTML = markup;
      var fresh = wrap.firstElementChild;
      fresh.setAttribute("data-bh-why-us", "v4");
      if (section && section.parentNode) {
        section.parentNode.replaceChild(fresh, section);
      } else {
        services.parentNode.insertBefore(fresh, services);
      }
      section = fresh;
      // Reset animation state when content is replaced.
      counterDone = [false, false, false, false];
      midRevealed = false;
      statShown = [false, false, false, false];
      requestTick();
    } finally {
      mutating = false;
    }
  }

  function scheduleEnsure() {
    if (scheduled || mutating) return;
    scheduled = setTimeout(function () {
      scheduled = null;
      ensureSection();
    }, 250);
  }

  /* ----- Animation helpers ----- */

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /** How far through the element relative to viewport (sticky pin friendly). */
  function triggerProgress(el) {
    var rect = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var total = rect.height + vh;
    var traveled = vh - rect.top;
    return clamp(traveled / total, 0, 1);
  }

  function prefersReduced() {
    return window.matchMedia(REDUCE_MQ).matches;
  }

  function q(sel) {
    var root = document.getElementById("why-us");
    return root ? root.querySelector(sel) : null;
  }

  function qa(sel) {
    var root = document.getElementById("why-us");
    return root ? root.querySelectorAll(sel) : [];
  }

  /* ----- Counters ----- */

  var counterTargets = [
    { sel: '[data-counter="clients"]', target: 200 },
    { sel: '[data-counter="posts"]', target: 46 },
    { sel: '[data-counter="impressions"]', target: 500 },
    { sel: '[data-counter="leads"]', target: 35 },
  ];

  var counterDone = [false, false, false, false];

  function setCounter(i, value) {
    var el = q(counterTargets[i].sel);
    if (el) el.textContent = String(Math.round(value));
  }

  function animateCounter(i, duration) {
    if (counterDone[i]) return;
    counterDone[i] = true;
    var to = counterTargets[i].target;
    var start = performance.now();

    function frame(now) {
      var t = clamp((now - start) / duration, 0, 1);
      setCounter(i, to * easeOutCubic(t));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function showFinalCounters() {
    counterTargets.forEach(function (c, i) {
      setCounter(i, c.target);
      counterDone[i] = true;
    });
  }

  /* ----- Middle text reveals ----- */

  var midRevealed = false;

  function revealMiddle() {
    if (midRevealed) return;
    midRevealed = true;

    var badge = q(".why-us__badge");
    var blurb = q(".why-us__blurb");
    var headlineWords = qa(".why-us__headline span");

    if (badge) {
      badge.style.transition = "opacity 0.7s ease, transform 0.7s ease";
      badge.style.opacity = "1";
      badge.style.transform = "none";
    }

    Array.prototype.forEach.call(headlineWords, function (span, i) {
      span.style.transition =
        "opacity 0.55s ease " +
        i * 0.06 +
        "s, transform 0.55s ease " +
        i * 0.06 +
        "s";
      span.style.opacity = "1";
      span.style.transform = "none";
    });

    if (blurb) {
      blurb.style.transition =
        "opacity 0.7s ease 0.35s, transform 0.7s ease 0.35s";
      blurb.style.opacity = "1";
      blurb.style.transform = "none";
    }
  }

  /* ----- Stats slide ----- */

  var statShown = [false, false, false, false];

  function showStat(i) {
    if (statShown[i]) return;
    statShown[i] = true;
    var el = q('[data-stat="' + (i + 1) + '"]');
    if (el) {
      el.style.transition =
        "opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.opacity = "1";
      el.style.transform = "none";
    }
    animateCounter(i, 1200);
  }

  /* ----- Zoom BG + trigger track ----- */

  function updateZoom() {
    var bg = q(".why-us__bg");
    var zoomTrigger = q("[data-why-zoom]");
    if (!bg || !zoomTrigger) return;
    var p = triggerProgress(zoomTrigger);
    var mobile =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 809.98px)").matches;
    // Same zoom language as desktop; slightly softer start on mobile for smaller screens.
    var maxScale = mobile ? 7 : 10;
    var scale = maxScale - (maxScale - 1) * easeOutCubic(p);
    bg.style.transform = "scale(" + scale + ")";
    if (p > 0.12) revealMiddle();
  }

  function updateStatsFromTriggers() {
    for (var i = 1; i <= 4; i++) {
      var el = q('[data-why-trigger="' + i + '"]');
      if (el && triggerProgress(el) > 0.35) showStat(i - 1);
    }
  }

  function setStatic() {
    var bg = q(".why-us__bg");
    if (bg) bg.style.transform = "none";
    revealMiddle();
    showFinalCounters();
    for (var i = 1; i <= 4; i++) {
      var el = q('[data-stat="' + i + '"]');
      if (el) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    }
  }

  function onScroll() {
    if (!document.getElementById("why-us")) return;

    if (prefersReduced()) {
      setStatic();
      return;
    }

    updateZoom();
    updateStatsFromTriggers();
  }

  var ticking = false;
  function requestTick() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }

  /* ----- Boot ----- */

  function init() {
    ensureSection();
    [800, 2000, 4500].forEach(function (ms) {
      setTimeout(ensureSection, ms);
    });

    if ("MutationObserver" in window && document.body) {
      new MutationObserver(function (mutations) {
        if (mutating) return;
        for (var i = 0; i < mutations.length; i++) {
          var target = mutations[i].target;
          if (target && target.closest && target.closest("#why-us")) {
            continue;
          }
          scheduleEnsure();
          return;
        }
      }).observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    requestTick();
  }

  window.__bhAfterHydration(init);
})();


/* --- nav.js --- */
/**
 * Navbar section links for the top bar and hamburger menu.
 * Keeps Framer's existing menu structure and animation behavior.
 */
(function () {
  "use strict";

  if (window.__brandhiveNavLoaded) return;
  window.__brandhiveNavLoaded = true;

  var NAV_ITEMS = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Packages", href: "#packages" },
  ];

  /* Main top bar only - logo covers Home */
  var TOP_NAV_ITEMS = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Packages", href: "#packages" },
  ];

  var mutating = false;
  var scheduled = null;

  function ensureSectionIds() {
    var map = [
      ['section[data-framer-name="Hero"]', "hero"],
      ['section[data-framer-name="Projects"]', "projects"],
      ['section[data-framer-name="Services"]', "services"],
      ["#about, section.about-section", "about"],
      ['section[data-framer-name="Pricing"]', "packages"],
      ["#cta-banner, section[data-framer-name='StrategyCTA']", "cta-banner"],
      ["#strategy-call, section[data-framer-name='StrategyCall']", "strategy-call"],
      ["#collaborators, [data-bh-collaborators]", "collaborators"],
      ["#client-featured-on, [data-bh-client-featured]", "client-featured-on"],
    ];
    map.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el && !el.id) el.id = pair[1];
    });
  }

  function setLinkText(anchor, label) {
    anchor.querySelectorAll(".framer-text, p, span").forEach(function (el) {
      var t = (el.textContent || "").trim();
      if (!t) return;
      if (/^\d+$/.test(t)) {
        el.textContent = "";
        return;
      }
      if (t === label) return;
      if (
        /^(Home|Socials|About|Projects|Work|Blog|Services|Packages|Contact)$/i.test(
          t,
        )
      ) {
        el.textContent = label;
      }
    });
  }

  function applyTarget(anchor, target) {
    if (!anchor || !target) return;
    var currentHref = anchor.getAttribute("href") || "";
    if (currentHref !== target.href) {
      anchor.setAttribute("href", target.href);
    }
    anchor.removeAttribute("data-framer-page-link-current");
    // Framer highlight steals the first tap on iOS (hover, then navigate).
    anchor.removeAttribute("data-highlight");
    anchor.style.touchAction = "manipulation";
    setLinkText(anchor, target.label);
    bindHashNav(anchor);
  }

  function bindHashNav(anchor) {
    if (!anchor || anchor.dataset.bhNavBound) return;
    anchor.dataset.bhNavBound = "1";
    anchor.addEventListener("click", onNavClick, true);
    anchor.addEventListener("pointerup", onNavPointerUp, true);
  }

  function tapElement(el) {
    if (!el) return;
    var opts = {
      bubbles: true,
      cancelable: true,
      view: window,
      pointerId: 1,
      pointerType: "touch",
      isPrimary: true,
    };
    try {
      el.dispatchEvent(new PointerEvent("pointerdown", opts));
      el.dispatchEvent(new PointerEvent("pointerup", opts));
    } catch (err) {
      try {
        el.dispatchEvent(
          new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: window }),
        );
        el.dispatchEvent(
          new MouseEvent("mouseup", { bubbles: true, cancelable: true, view: window }),
        );
      } catch (e2) {}
    }
    if (typeof el.click === "function") el.click();
  }

  function closeHamburgerMenu(anchor) {
    var header = anchor.closest("header") || document.querySelector("header");
    if (!header) return;
    var toggle =
      header.querySelector(
        'nav[data-framer-name="Top"] [data-framer-name="Open"]',
      ) ||
      header.querySelector(
        'nav[data-framer-name="Top"] .framer-UNjyH[data-framer-name="Open"]',
      ) ||
      header.querySelector(
        'nav[data-framer-name="Top"] [data-framer-name="Button container"]',
      );
    tapElement(toggle);
  }

  var navLockUntil = 0;

  window.__bhGotoHash = function (href, opts) {
    opts = opts || {};
    var id = String(href || "").replace(/^#/, "");
    if (!id) return false;
    ensureSectionIds();
    var target = document.getElementById(id);
    if (!target) return false;

    document.documentElement.classList.remove("bh-menu-open");
    document.documentElement.style.removeProperty("overflow");
    document.body.style.removeProperty("overflow");

    var delay = opts.instant ? 0 : opts.fromMenu ? 360 : 40;
    window.setTimeout(function () {
      document.documentElement.classList.remove("bh-menu-open");
      var header = document.querySelector("header");
      var offset = 0;
      if (header) {
        var hs = window.getComputedStyle(header);
        if (hs.position === "fixed" || hs.position === "sticky") {
          offset = header.getBoundingClientRect().height || 0;
        }
      }
      var y = Math.max(
        0,
        target.getBoundingClientRect().top + window.pageYOffset - offset,
      );
      var reduceMotion = false;
      try {
        reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
      } catch (e) {}
      var useSmooth =
        !opts.instant &&
        !reduceMotion &&
        "scrollBehavior" in document.documentElement.style;
      if (useSmooth) window.scrollTo({ top: y, behavior: "smooth" });
      else window.scrollTo(0, y);
      if (opts.updateHash !== false) {
        try {
          history.replaceState(null, "", "#" + id);
        } catch (e) {}
      }
    }, delay);
    return true;
  };

  function onNavPointerUp(event) {
    if (event.pointerType === "mouse") return;
    if (typeof event.button === "number" && event.button !== 0) return;
    onNavClick(event);
  }

  function onNavClick(event) {
    var anchor = event.currentTarget;
    var href = anchor.getAttribute("href") || "";
    if (href.charAt(0) !== "#") return;

    var now = Date.now();
    if (now < navLockUntil) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    navLockUntil = now + 600;

    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }

    anchor.classList.remove("hover");

    var fromMenu = !!anchor.closest('nav[data-framer-name="Navigation"]');
    if (fromMenu) closeHamburgerMenu(anchor);
    window.__bhGotoHash(href, { fromMenu: fromMenu });
  }

  function patchLogoHome() {
    document
      .querySelectorAll('header a[data-framer-name="Link"]')
      .forEach(function (a) {
        var href = (a.getAttribute("href") || "").trim();
        if (
          href === "./" ||
          href === "/" ||
          href === "" ||
          href === "#" ||
          /index\.html$/i.test(href)
        ) {
          a.setAttribute("href", "#hero");
        }
        a.removeAttribute("data-framer-page-link-current");
        a.removeAttribute("data-highlight");
        a.style.touchAction = "manipulation";
        bindHashNav(a);
      });
  }

  function normalizeClone(node) {
    if (!node) return node;
    node.querySelectorAll("[data-framer-appear-id]").forEach(function (el) {
      el.removeAttribute("data-framer-appear-id");
    });
    node.removeAttribute("data-framer-appear-id");
    if (node.style) {
      node.style.opacity = "1";
      node.style.transform = "none";
      node.style.willChange = "auto";
      node.style.display = "";
    }
    node.querySelectorAll("[style]").forEach(function (el) {
      if (el.style && (el.style.opacity === "0" || el.style.opacity === "0.001")) {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.willChange = "auto";
      }
    });
    return node;
  }

  function ensureChildCount(parent, getItems, count) {
    if (!parent) return [];
    var items = getItems(parent);
    while (items.length < count) {
      var source = items[items.length - 1];
      if (!source) break;
      var clone = normalizeClone(source.cloneNode(true));
      clone.setAttribute("data-bh-nav-clone", "1");
      parent.appendChild(clone);
      items = getItems(parent);
    }
    if (items.length > count) {
      items.slice(count).forEach(function (extra) {
        if (extra.getAttribute("data-bh-nav-clone") === "1") {
          extra.remove();
        } else {
          extra.style.display = "none";
          extra.setAttribute("data-bh-nav-extra", "1");
        }
      });
      items = getItems(parent).filter(function (el) {
        return el.getAttribute("data-bh-nav-extra") !== "1";
      });
    }
    return items.slice(0, count);
  }

  function getTopNavSlots(top) {
    return Array.prototype.filter.call(top.children, function (el) {
      if (el.getAttribute("data-bh-nav-extra") === "1") return false;
      if (el.getAttribute("data-framer-name") === "Button container") return false;
      if (
        el.tagName === "A" &&
        el.getAttribute("data-framer-name") === "Link"
      ) {
        return false;
      }
      var anchor = el.tagName === "A" ? el : el.querySelector("a[href]");
      if (!anchor) return false;
      if (anchor.querySelector && anchor.querySelector(".framer-uNobG")) {
        return false;
      }
      return true;
    });
  }

  function ensureTopNavSlots(top) {
    if (!top) return [];
    var button = top.querySelector('[data-framer-name="Button container"]');
    var items = getTopNavSlots(top);
    while (items.length < TOP_NAV_ITEMS.length) {
      var source = items[items.length - 1];
      if (!source) break;
      var clone = normalizeClone(source.cloneNode(true));
      clone.setAttribute("data-bh-nav-clone", "1");
      clone.classList.add("bh-top-nav-slot");
      if (button) top.insertBefore(clone, button);
      else top.appendChild(clone);
      items = getTopNavSlots(top);
    }
    if (items.length > TOP_NAV_ITEMS.length) {
      items.slice(TOP_NAV_ITEMS.length).forEach(function (extra) {
        if (extra.getAttribute("data-bh-nav-clone") === "1") {
          extra.remove();
        } else {
          extra.style.display = "none";
          extra.setAttribute("data-bh-nav-extra", "1");
          extra.classList.add("bh-top-nav-slot");
        }
      });
      items = getTopNavSlots(top).filter(function (el) {
        return el.getAttribute("data-bh-nav-extra") !== "1";
      });
    }
    items.forEach(function (slot) {
      slot.classList.add("bh-top-nav-slot");
    });
    return items.slice(0, TOP_NAV_ITEMS.length);
  }

  function patchTopNav() {
    document
      .querySelectorAll('nav[data-framer-name="Top"]')
      .forEach(function (top) {
        var slots = ensureTopNavSlots(top);
        slots.forEach(function (slot, index) {
          var item = TOP_NAV_ITEMS[index];
          if (!item) return;
          var anchor =
            slot.tagName === "A" ? slot : slot.querySelector("a[href]");
          if (anchor) applyTarget(anchor, item);
        });
      });
  }

  function patchHamburgerMenus() {
    document
      .querySelectorAll('nav[data-framer-name="Navigation"]')
      .forEach(function (nav) {
        var items = ensureChildCount(
          nav,
          function (parent) {
            return Array.prototype.slice.call(
              parent.querySelectorAll(
                ':scope > [data-framer-name="Item container"]',
              ),
            );
          },
          NAV_ITEMS.length,
        );
        items.forEach(function (itemEl, index) {
          var item = NAV_ITEMS[index];
          if (!item) return;
          itemEl.querySelectorAll("a[href]").forEach(function (anchor) {
            applyTarget(anchor, item);
          });
        });
      });
  }

  function patchFooterNav() {
    document
      .querySelectorAll('footer .framer-1gzggrh[data-framer-name="Links"]')
      .forEach(function (linksRoot) {
        var containers = ensureChildCount(
          linksRoot,
          function (parent) {
            return Array.prototype.slice.call(
              parent.querySelectorAll(":scope > [class*='-container']"),
            );
          },
          NAV_ITEMS.length,
        );
        containers.forEach(function (container, index) {
          var item = NAV_ITEMS[index];
          if (!item) return;
          container.querySelectorAll("a[href]").forEach(function (anchor) {
            applyTarget(anchor, item);
          });
        });
      });
  }

  function syncMenuState() {
    var open = false;
    document
      .querySelectorAll('header [data-framer-name="Body"]')
      .forEach(function (body) {
        if (open) return;
        try {
          var style = window.getComputedStyle(body);
          if (
            style.visibility !== "hidden" &&
            parseFloat(style.opacity || "0") > 0.2
          ) {
            open = true;
          }
        } catch (e) {}
      });
    document.documentElement.classList.toggle("bh-menu-open", open);
  }

  function patchNav() {
    if (mutating) return;
    mutating = true;
    try {
      ensureSectionIds();
      patchLogoHome();
      patchTopNav();
      patchHamburgerMenus();
      patchFooterNav();
      syncMenuState();
    } finally {
      mutating = false;
    }
  }

  function schedulePatch() {
    if (scheduled) return;
    scheduled = window.setTimeout(function () {
      scheduled = null;
      patchNav();
    }, 200);
  }

  function consumeLandingHash() {
    var hash = window.location.hash;
    if (!hash || hash === "#") return;
    ensureSectionIds();
    window.__bhGotoHash(hash, { instant: true, updateHash: false });
  }

  function whenPreloaderDone(fn) {
    var tries = 0;
    function tick() {
      if (
        window.__bhPreloaderDone ||
        document.documentElement.classList.contains("bh-preloader-done") ||
        tries > 80
      ) {
        fn();
        return;
      }
      tries += 1;
      window.setTimeout(tick, 100);
    }
    tick();
  }

  function init() {
    function boot() {
      patchNav();
      whenPreloaderDone(consumeLandingHash);
      [800, 2200, 4500].forEach(function (ms) {
        window.setTimeout(patchNav, ms);
      });
    }

    window.addEventListener("hashchange", function () {
      consumeLandingHash();
    });

    // Avoid mutating header during Framer hydration / appear animations.
    if (document.readyState === "complete") {
      requestAnimationFrame(function () {
        setTimeout(boot, 180);
      });
    } else {
      window.addEventListener("load", function () {
        requestAnimationFrame(function () {
          setTimeout(boot, 180);
        });
      });
      setTimeout(boot, 2800);
    }

    if ("MutationObserver" in window && document.body) {
      new MutationObserver(function () {
        if (mutating) return;
        schedulePatch();
      }).observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["href"],
      });
    }
  }

  window.__bhAfterHydration(init);
})();


