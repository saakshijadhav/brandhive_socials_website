/**
 * BrandHive is one landing page. Keep generated template links from taking
 * visitors to removed pages or unrelated sites, even before hydration finishes.
 * Booking, social profiles, and business email remain intentional exceptions.
 */
(function () {
  "use strict";

  var sections = [
    "hero", "about", "services", "projects", "packages", "contact",
    "strategy-call", "why-us", "cta-banner", "quote-bridge",
  ];
  var legacySections = {
    socials: "about",
    projects: "projects",
    contact: "contact",
  };

  function isApprovedExternal(url) {
    var host = url.hostname.toLowerCase().replace(/^www\./, "");
    var path = url.pathname.replace(/\/+$/, "");
    if (url.protocol !== "https:") return false;
    if (host === "topmate.io") return path === "/saakshi_jadhav";
    if (host === "calendly.com") {
      return path === "/saakshi_jadhav/discovery-call";
    }
    if (host === "instagram.com") return path === "/brandhivesocials";
    if (host === "linkedin.com") {
      // Existing Work cards link to relevant client profiles.
      return /^\/in\/[^/]+$/.test(path) || path === "/company/brandhive-socials";
    }
    return false;
  }

  function normalizeDestination(href) {
    if (!href || href === "#") return null;
    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (error) {
      return null;
    }

    if (url.protocol === "mailto:") {
      return /^(saakshi|careers)@brandhivesocials\.com$/i.test(url.pathname)
        ? href
        : null;
    }

    if (url.origin !== window.location.origin) {
      return isApprovedExternal(url) ? href : null;
    }

    var pagePath = window.location.pathname;
    var samePage = url.pathname === pagePath ||
      url.pathname === "/" ||
      url.pathname === pagePath.replace(/index\.html$/, "") ||
      url.pathname === pagePath.replace(/\/$/, "") + "/index.html";

    if (samePage) {
      if (!url.hash) return "#hero";
      var id;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch (error) {
        return null;
      }
      return sections.indexOf(id) !== -1 || document.getElementById(id)
        ? url.hash
        : null;
    }

    var relativePath = url.pathname.replace(/\/+$/, "").split("/").pop();
    var section = legacySections[relativePath.toLowerCase()];
    return section ? "#" + section : null;
  }

  function guardActivation(event) {
    var target = event.target;
    var link = target && target.closest
      ? target.closest("a[href], [data-nested-link][href]")
      : null;
    if (!link) return;

    var href = link.getAttribute("href");
    var destination = normalizeDestination(href);
    if (!destination) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    // Preserve existing menu-close, section-scroll, and booking behavior.
    if (destination === href) return;
    link.setAttribute("href", destination);
    if (destination.charAt(0) !== "#") return;

    // A rewritten legacy route must scroll instead of using stale route props.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (typeof window.__bhGotoHash === "function") {
      window.__bhGotoHash(destination, { updateHash: true });
      return;
    }
    var section = document.getElementById(destination.slice(1));
    if (!section) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    window.history.replaceState(null, "", destination);
  }

  // Framer can act on pointer-up before the browser emits a click.
  document.addEventListener("pointerup", guardActivation, true);
  document.addEventListener("click", guardActivation, true);
  document.addEventListener("auxclick", guardActivation, true);
})();
