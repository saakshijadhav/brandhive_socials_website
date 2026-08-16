/**
 * Runtime rebrand for page text/metadata.
 * IMPORTANT: Does NOT touch the preloader ([data-framer-appear-id="1b4e3p4"]).
 * Framer's native character appear effect owns that animation.
 *
 * Mutation handling is debounced and skips the preloader overlay so Framer
 * animations are not starved (that previously froze the site on loading).
 */
(function () {
  "use strict";

  if (window.__brandhiveRebrandPatchLoaded) return;
  window.__brandhiveRebrandPatchLoaded = true;

  var BRAND = "BrandHive Socials";
  var SITE_ORIGIN = "https://brandhivesocials.com";
  var DESIRED_TITLE =
    "BrandHive Socials - LinkedIn Personal Branding for Founders";
  var META_DESCRIPTION =
    "BrandHive Socials builds LinkedIn presence for founders and high-impact leaders - the profile, the language, the network, and the momentum that turns a page into a business asset.";
  var OG_IMAGE = SITE_ORIGIN + "/assets/og/brandhive-socials-og.jpg";
  var FOOTER_COPYRIGHT = "© 2026 BrandHive Socials. All rights reserved.";
  var FOOTER_HIRE_EMAIL = "saakshi@brandhivesocials.com";
  var FOOTER_JOIN_EMAIL = "careers@brandhivesocials.com";
  var FOOTER_HIRE_HEADING = "Hire us:";
  var FOOTER_JOIN_HEADING = "Join us:";
  var FOOTER_INSTAGRAM_URL = "https://www.instagram.com/brandhivesocials/";
  var FOOTER_LINKEDIN_URL =
    "https://www.linkedin.com/company/brandhive-socials/";
  var TOPMATE_URL =
    "https://topmate.io/saakshi_jadhav?utm_source=public_profile&utm_campaign=saakshi_jadhav";
  var CALENDLY_URL = "https://calendly.com/saakshi_jadhav/discovery-call";
  var LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/saakshijadhav/";
  var FAQ_ITEMS = [
    {
      q: "Who is this service for?",
      a: "If you're a high-impact entrepreneur/ leader ready to step into the spotlight on LinkedIn and finally get the recognition your work deserves, this is absolutely for you! We're laser-focused on one thing: turning entrepreneurs/ leaders like you into the go-to authority in your space.",
    },
    {
      q: "Will my posts actually sound like me?",
      a: "Yes, absolutely! We learn your voice through a discovery questionnaire before writing anything.",
    },
    {
      q: "How long before I see results?",
      a: "Viral posts, real momentum, inbound messages, and booked calls are usually happening by the third month!",
    },
    {
      q: "Do I need to be active online myself?",
      a: "Not at all! We handle the writing, the strategy, and the outreach, you stay exactly as visible or as private as you want to be.",
    },
    {
      q: "Who all will be working on my account?",
      a: "A powerhouse team, just for you! A ghostwriter, a social media manager, a graphic designer, a lead generation specialist, and a strategist.",
    },
    {
      q: "What's the minimum time commitment?",
      a: "Three months! That's the runway a personal brand actually needs, enough time to build the strategy, get the content running, and let the outreach start compounding.",
    },
    {
      q: "Is Sales Navigator included, or do I pay extra?",
      a: "Included! Your Sales Navigator subscription comes fully bundled into the package for our lead generation services. Nothing extra will be charged.",
    },
  ];
  var SERVICE_CARDS = [
    {
      num: "001",
      title: "LinkedIn Personal Branding",
      description:
        "Build a powerful personal brand on LinkedIn with an optimized profile, strategic content, and authentic storytelling that positions you as an industry authority and attracts qualified opportunities.",
      categories: [
        "Profile Optimization",
        "Ghostwriting",
        "Content Strategy",
        "Personal Branding",
        "Thought Leadership",
        "Audience Growth",
      ],
    },
    {
      num: "002",
      title: "LinkedIn Company Branding",
      description:
        "Transform your company page into a professional brand presence with engaging content, employer branding, and a consistent visual identity that builds trust and attracts customers and talent.",
      categories: [
        "Company Branding",
        "Employer Branding",
        "Company Page",
        "Visual Identity",
        "Content Marketing",
        "Brand Strategy",
      ],
    },
    {
      num: "003",
      title: "LinkedIn Lead Generation",
      description:
        "Generate qualified B2B leads through targeted LinkedIn outreach, Sales Navigator, strategic messaging, and optimized sales funnels that create meaningful business conversations.",
      categories: [
        "Lead Generation",
        "Sales Navigator",
        "B2B Outreach",
        "ICP Targeting",
        "Sales Funnel",
        "Business Growth",
      ],
    },
    {
      num: "004",
      title: "LinkedIn Workshops & Seminars",
      description:
        "Interactive LinkedIn workshops for schools, colleges, and organizations that help students and professionals build strong profiles, personal brands, and networking skills.",
      categories: [
        "Workshops",
        "LinkedIn Training",
        "Career Branding",
        "Networking",
        "Institutions",
        "Professional Growth",
      ],
    },
    {
      num: "005",
      title: "LinkedIn Influencer Marketing",
      description:
        "Partner with the right LinkedIn creators and industry voices to amplify your brand, increase credibility, and reach decision-makers through authentic influencer collaborations.",
      categories: [
        "Influencer Marketing",
        "Brand Awareness",
        "Creator Partnerships",
        "Campaign Strategy",
        "Audience Reach",
        "Thought Leadership",
      ],
    },
  ];
  var PROJECT_CARDS = [
    {
      name: "Oleg E.H. Büller",
      tags: ["Co-founder at indē wild"],
      description: "Scaled brand to $12 Million ARR",
      meta: "",
      image: "assets/images/work/oleg-eh-buller.png",
      linkedin: "https://www.linkedin.com/in/oleg-e-h-b%C3%BCller/",
    },
    {
      name: "Manish Shara",
      tags: ["Co-founder and CEO at ZET"],
      description:
        "Raised $13M | India’s largest FD-backed Credit Card | Helping 10Cr+ Indians build a 750+ Credit Score",
      meta: "",
      image: "assets/images/work/manish-shara.png",
      linkedin: "https://www.linkedin.com/in/manishshara/",
    },
    {
      name: "Arnav Kishore",
      tags: ["Co-founder and CEO at Firebolt"],
      description:
        "Forbes 30 Under 30 Asia | Entrepreneur India Award 2024 | Building India’s No.1 Smartwatch Brand",
      meta: "",
      image: "assets/images/work/arnav-kishore.png",
      linkedin: "https://www.linkedin.com/in/arnavkishore/",
    },
    {
      name: "Divyanshu Damani",
      tags: ["Co-founder at Tang Mango and AI Fista"],
      description: "$100mil+ in creator earnings | YC Top 100 Companies",
      meta: "",
      image: "assets/images/work/divyanshu-damani.png",
      linkedin: "https://www.linkedin.com/in/divyanshudamani/",
    },
  ];
  var WORK_GRID_REV = "work-v5-zet";
  // Back-compat aliases used by older helpers
  PROJECT_CARDS.forEach(function (card) {
    card.title = card.name;
  });
  var WHY_CHOOSE = {
    headingLead: "Proven LinkedIn results for every engagement,",
    headingMuted: "with a focus on authority and qualified leads.",
    cta: "Your LinkedIn growth starts with a conversation. Let's talk today.",
    bodyStrong: "No fluff, just LinkedIn results.",
    bodyRest:
      " Strategy, content, and outreach that make your brand work harder. We deliver personal branding, company pages, lead gen, workshops, and influencer campaigns-project after project.",
    card1Title: "LinkedIn programs delivered",
    card1Desc:
      "We've delivered 50+ LinkedIn branding, lead-gen, workshop, and influencer programs that create real business conversations.",
    card2Title: "Client satisfaction rate",
  };
  var HERO_COPY = {
    body1:
      "Brandhive Socials exists for a narrow kind of client, one whose name should carry as much weight as their work. We do not run generic content mills.",
    body2:
      "We build a single, considered presence: the profile, the language, the network, and the quiet momentum that turns a LinkedIn page into a business asset.",
    tagline: "WE BUILD PRESENCE. WE BUILD IMPACT.",
  };

  function normalizeCopyright(value) {
    if (!value) return value;
    var next = String(value).trim();

    if (next === FOOTER_COPYRIGHT) return FOOTER_COPYRIGHT;
    if (
      /^©\s*2026\s*BrandHive Socials\.?\s*All rights reserved\.?$/i.test(next)
    ) {
      return FOOTER_COPYRIGHT;
    }

    if (
      /^©\s*2026\s*BrandHive Socials\.?$/i.test(next) ||
      /^©\s*2026$/i.test(next) ||
      /^\(?\s*2016\s*[---]\s*25\s*©?\s*\)?$/i.test(next) ||
      /^\(2016-25©\)$/i.test(next)
    ) {
      return "";
    }

    return value;
  }

  function rebrandText(value) {
    if (!value) return value;
    var copyright = normalizeCopyright(value);
    if (copyright !== value) return copyright;

    var next = String(value);

    next = next.replace(/fabrica\s*®?\s*studio/gi, BRAND);
    next = next.replace(/Fabrica\s*®?\s*Studio/g, BRAND);
    next = next.replace(/fabrica®/gi, BRAND);
    next = next.replace(/Fabrica®/g, BRAND);
    next = next.replace(/\bfabrica\b/gi, "BrandHive");
    next = next.replace(/\bFabrica\b/g, "BrandHive");
    next = next.replace(/\bStudio\b/g, "Socials");
    next = next.replace(/\bstudio\b/g, "socials");

    if (next.indexOf("®") !== -1) next = next.replace(/®/g, "");

    next = next.replace(/\bBrandhive\b/g, "BrandHive");
    next = next.replace(/\bbrandhive\b/g, "BrandHive");
    // Keep company line without leading "at"
    next = next.replace(/\bat\s+BrandHive Socials\b/g, BRAND);
    next = next.replace(/BrandHive Socials(?:\s+Socials)+/g, BRAND);
    next = next.replace(/BrandHive Socials(?:\s+BrandHive Socials)+/g, BRAND);
    next = next.replace(/\bLauren Thompson\b/g, "Saakshi Jadhav");
    next = next.replace(/\bTeam Lead\b/g, "Founder");

    return next;
  }

  function fixFounderCard() {
    // Only the Let's talk / contact founder cards use this image slot.
    document
      .querySelectorAll('[data-framer-name="Team Member Image"] img')
      .forEach(function (img) {
        var desired = "assets/images/saakshi-jadhav.png";
        if (img.getAttribute("src") !== desired) {
          img.setAttribute("src", desired);
        }
        if (img.getAttribute("srcset")) img.removeAttribute("srcset");
        img.alt = "Saakshi Jadhav";
      });

    document
      .querySelectorAll(
        '[data-framer-name="Team Member Role"] .framer-text, [data-framer-name="Team Member Role"] p',
      )
      .forEach(function (el) {
        if (/Team Lead/i.test(el.textContent || "")) {
          el.textContent = "Founder";
        }
      });

    document
      .querySelectorAll(
        '[data-framer-name="Team Member Company"] .framer-text, [data-framer-name="Team Member Company"] p',
      )
      .forEach(function (el) {
        if (/^at\s+/i.test((el.textContent || "").trim())) {
          el.textContent = (el.textContent || "").replace(/^at\s+/i, "").trim();
        }
      });

    document
      .querySelectorAll(
        '[data-framer-name="Team Member Name"] .framer-text, [data-framer-name="Team Member Name"] p',
      )
      .forEach(function (el) {
        if (/Lauren Thompson/i.test(el.textContent || "")) {
          el.textContent = "Saakshi Jadhav";
        }
      });
  }

  function fitHeroBrandWidth(brand) {
    if (!brand) return;
    var company = brand.parentElement;
    if (!company) return;
    var words = brand.querySelectorAll(".bh-hero-brand__word");
    if (!words.length) return;

    var available = company.clientWidth;
    if (available < 40) return;

    // Measure against the longest line ("BrandHive") so both words share one size.
    var probe = words[0];
    var lo = 28;
    var hi = Math.max(lo + 1, Math.floor(available / 4.15));
    var mobile =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 809.98px)").matches;
    var tablet =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(min-width: 810px) and (max-width: 1199.98px)").matches;
    if (mobile) {
      // Slightly larger brand on phones while keeping two-line fit.
      hi = Math.min(hi, Math.floor(available / 6.8), 44);
    } else if (tablet) {
      // iPad / tablet: match mobile visibility (compact stack, not desktop scale).
      hi = Math.min(hi, Math.floor(available / 7.0), 46);
    } else {
      // Desktop 55/45: larger BrandHive Socials wordmark.
      hi = Math.min(hi, Math.floor(available / 4.05), 132);
    }
    var best = lo;

    // Binary search the largest size that still fits the left column width.
    for (var i = 0; i < 16; i++) {
      var mid = Math.floor((lo + hi) / 2);
      probe.style.setProperty("font-size", mid + "px", "important");
      if (probe.scrollWidth <= available + 0.5) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    words.forEach(function (word) {
      word.style.setProperty("font-size", best + "px", "important");
    });
  }

  function ensureHeroBrandFit(brand) {
    if (!brand) return;
    var runFit = function () {
      requestAnimationFrame(function () {
        fitHeroBrandWidth(brand);
      });
    };

    if (brand.dataset.bhFitBound === "1") {
      runFit();
      return;
    }
    brand.dataset.bhFitBound = "1";
    runFit();

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        fitHeroBrandWidth(brand);
      });
      ro.observe(brand.parentElement || brand);
    } else {
      window.addEventListener("resize", function () {
        fitHeroBrandWidth(brand);
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runFit).catch(function () {});
    }
  }

  function ensureHeroVideoPlayback() {
    function tryPlay(target) {
      if (!target) return;
      target.muted = true;
      if (target.ended) {
        try {
          target.currentTime = 0;
        } catch (e) {}
      }
      var playPromise = target.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }

    var videos = document.querySelectorAll(
      'section[data-framer-name="Hero"] video',
    );
    if (!videos.length) return;

    Array.prototype.forEach.call(videos, function (video) {
      if (video.getAttribute("data-bh-video-bound") === "1") {
        tryPlay(video);
        return;
      }
      video.setAttribute("data-bh-video-bound", "1");

      video.muted = true;
      video.defaultMuted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("loop", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("preload", "auto");
      try {
        video.setAttribute("disablePictureInPicture", "");
        video.disablePictureInPicture = true;
      } catch (e) {}

      function onInterrupt() {
        if (document.visibilityState === "hidden") return;
        tryPlay(video);
      }

      video.addEventListener("pause", function () {
        if (document.visibilityState === "hidden") return;
        window.setTimeout(function () {
          if (video.paused && document.visibilityState !== "hidden") {
            tryPlay(video);
          }
        }, 120);
      });
      video.addEventListener("ended", onInterrupt);
      video.addEventListener("stalled", onInterrupt);
      video.addEventListener("suspend", onInterrupt);
      video.addEventListener("error", onInterrupt);
      video.addEventListener("loadeddata", function () {
        tryPlay(video);
      });

      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) tryPlay(video);
            });
          },
          { threshold: 0.05 },
        );
        io.observe(video);
      }

      tryPlay(video);
    });

    if (!window.__bhHeroVideoLifecycleBound) {
      window.__bhHeroVideoLifecycleBound = true;
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") return;
        ensureHeroVideoPlayback();
      });
      window.addEventListener("pageshow", function () {
        ensureHeroVideoPlayback();
      });
      window.addEventListener("focus", function () {
        ensureHeroVideoPlayback();
      });
    }
  }

  function fixHeroCustomCopy() {
    ensureHeroVideoPlayback();
    document
      .querySelectorAll('section[data-framer-name="Hero"] .framer-1kxwov3')
      .forEach(function (content) {
        // Kill Framer title/socials so they can't reappear after hydration.
        content
          .querySelectorAll(
            '.framer-1spzsp8 [data-framer-name="Title"], .framer-1spzsp8 [data-framer-name="Socials"], .framer-1spzsp8 .framer-al5dzj, .framer-1spzsp8 .framer-gxz29i',
          )
          .forEach(function (el) {
            if (el.closest && el.closest(".bh-hero-brand")) return;
            el.style.setProperty("display", "none", "important");
            el.style.setProperty("visibility", "hidden", "important");
            el.style.setProperty("opacity", "0", "important");
          });

        var company = content.querySelector(".framer-1spzsp8");
        var bottom = content.querySelector(".framer-hsxobt");
        if (!company || !bottom) return;
        var leftCol = content.querySelector(".framer-13u7xh5") || company;

          var brand = company.querySelector(".bh-hero-brand");
          if (!brand) {
            brand = document.createElement("div");
            brand.className = "bh-hero-brand";
            brand.setAttribute("aria-label", "BrandHive Socials");
            company.insertBefore(brand, company.firstChild);
          }

          if (!brand.querySelector(".bh-hero-brand__word")) {
            brand.innerHTML =
              '<p class="bh-hero-brand__word">BrandHive</p>' +
              '<p class="bh-hero-brand__word">Socials</p>';
          }
          ensureHeroBrandFit(brand);

        var tagline = company.querySelector(".bh-hero-tagline");
        if (!tagline) {
          tagline = document.createElement("p");
          tagline.className = "bh-hero-tagline";
          brand.insertAdjacentElement("afterend", tagline);
        }
        tagline.textContent = HERO_COPY.tagline;

        // Right column: supporting copy only (philosophy/quote removed).
        content.querySelectorAll(".bh-hero-copy").forEach(function (stale) {
          if (stale.parentElement !== bottom) stale.remove();
        });

        var copy = bottom.querySelector(".bh-hero-copy");
        if (!copy) {
          copy = document.createElement("div");
          copy.className = "bh-hero-copy";
          bottom.insertBefore(copy, bottom.firstChild);
        } else if (copy !== bottom.firstElementChild) {
          bottom.insertBefore(copy, bottom.firstChild);
        }

        // Remove legacy philosophy/quote blocks if Framer or older patches left them.
        copy.querySelectorAll(".bh-hero-copy__intro, .bh-hero-copy__label, .bh-hero-copy__quote").forEach(function (el) {
          el.remove();
        });

        var bodies = copy.querySelectorAll(":scope > .bh-hero-copy__body");
        if (bodies.length < 2) {
          copy.querySelectorAll(".bh-hero-copy__body").forEach(function (el) {
            if (el.parentElement !== copy) copy.appendChild(el);
          });
          bodies = copy.querySelectorAll(":scope > .bh-hero-copy__body");
        }
        while (bodies.length < 2) {
          var bodyEl = document.createElement("p");
          bodyEl.className = "bh-hero-copy__body";
          copy.appendChild(bodyEl);
          bodies = copy.querySelectorAll(":scope > .bh-hero-copy__body");
        }
        // Drop extras beyond the two intended paragraphs.
        Array.prototype.forEach.call(bodies, function (el, idx) {
          if (idx > 1) el.remove();
        });
        bodies = copy.querySelectorAll(":scope > .bh-hero-copy__body");
        bodies[0].textContent = HERO_COPY.body1;
        bodies[1].textContent = HERO_COPY.body2;

        // Desktop: founder stays in left column under brand.
        // Mobile/tablet: founder goes to the bottom of the hero stack.
        var founderWrap =
          bottom.querySelector(":scope > .framer-1vjzos2-container") ||
          bottom.querySelector(":scope > .ssr-variant") ||
          content.querySelector(".framer-13u7xh5 > .framer-1vjzos2-container") ||
          content.querySelector(".framer-13u7xh5 > .ssr-variant") ||
          content.querySelector(":scope > .framer-1vjzos2-container") ||
          content.querySelector(":scope > .ssr-variant");
        if (!founderWrap) {
          var card = content.querySelector(".framer-vAymd");
          if (card) {
            founderWrap =
              card.closest(".framer-1vjzos2-container") ||
              card.closest(".ssr-variant") ||
              card.parentElement;
          }
        }
        if (founderWrap) {
          var stackNarrow =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(max-width: 1199.98px)").matches;
          if (stackNarrow) {
            if (
              founderWrap.parentElement !== content ||
              content.lastElementChild !== founderWrap
            ) {
              content.appendChild(founderWrap);
            }
          } else if (leftCol && founderWrap.parentElement !== leftCol) {
            leftCol.appendChild(founderWrap);
          }
        }
      });
  }

  function fixFooterCopyright() {
    document
      .querySelectorAll(
        '.framer-1cgv8u3 .framer-text, [data-framer-name="Bottom"] .framer-1cgv8u3 p',
      )
      .forEach(function (el) {
        if (
          el.textContent &&
          /©|2026|BrandHive|rights/i.test(el.textContent) &&
          el.textContent.trim() !== FOOTER_COPYRIGHT
        ) {
          el.textContent = FOOTER_COPYRIGHT;
        }
      });
  }

  function fixFooterLogo() {
    var logo = document.querySelector(
      'footer [data-framer-name="Logo"], footer .framer-pbcowa, .framer-8QVl3 .framer-pbcowa',
    );
    if (!logo) return;
    var svg = logo.querySelector("svg.framer-1w026i8, svg");
    if (!svg) return;
    var brandP = svg.querySelector("p");
    if (!brandP) return;

    // Ensure word is complete after hydration.
    if (
      /BrandHiv/i.test(brandP.textContent) &&
      brandP.textContent.replace(/\s+/g, "") !== "BrandHive"
    ) {
      brandP.textContent = "BrandHive";
    }

    brandP.style.setProperty(
      "font-family",
      '"Playfair Display", Georgia, "Times New Roman", serif',
      "important",
    );
    brandP.style.setProperty(
      "--framer-font-family",
      '"Playfair Display", Georgia, "Times New Roman", serif',
      "important",
    );

    svg.style.overflow = "visible";
    var fo = svg.querySelector("foreignObject");
    if (fo) fo.style.overflow = "visible";

    var isPhone = window.innerWidth < 810;
    if (isPhone) {
      // Plain HTML stack - SVG viewBox font units make BrandHive tiny on phone.
      var mark = logo.querySelector(".bh-footer-wordmark");
      if (!mark) {
        mark = document.createElement("div");
        mark.className = "bh-footer-wordmark";
        mark.setAttribute("aria-label", "BrandHive Socials");
        mark.innerHTML =
          '<span class="bh-brand">BrandHive</span><span class="bh-socials">Socials</span>';
        logo.insertBefore(mark, logo.firstChild);
      }
      // Hide Framer SVG + all Socials variants (CSS alone loses to display:block !important).
      logo.querySelectorAll("svg.framer-1w026i8, svg, .ssr-variant").forEach(function (el) {
        if (el.classList && el.classList.contains("bh-footer-wordmark")) return;
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
      });
      logo.style.paddingBottom = "";
      logo.style.position = "relative";
      return;
    }

    var existingMark = logo.querySelector(".bh-footer-wordmark");
    if (existingMark) existingMark.remove();

    logo.querySelectorAll("svg.framer-1w026i8, svg, .ssr-variant").forEach(function (el) {
      el.style.removeProperty("display");
      el.style.removeProperty("visibility");
    });

    // Pin "Socials" so its right edge lines up with the end of "BrandHive".
    logo.style.position = "relative";
    var socialWraps = logo.querySelectorAll(".ssr-variant");
    var brandRange = document.createRange();
    brandRange.selectNodeContents(brandP);
    var brandRect = brandRange.getBoundingClientRect();
    var logoRect = logo.getBoundingClientRect();
    if (!brandRect.width) return;

    var rightEdge = Math.max(0, brandRect.right - logoRect.left);
    var fontSize = window.innerWidth >= 1200 ? "72px" : "54px";

    socialWraps.forEach(function (wrap) {
      if (!wrap.querySelector(".framer-x47oxk")) return;
      wrap.style.setProperty("position", "absolute", "important");
      wrap.style.setProperty("left", rightEdge + "px", "important");
      wrap.style.setProperty("right", "auto", "important");
      wrap.style.setProperty("top", svg.offsetHeight + "px", "important");
      wrap.style.setProperty("bottom", "auto", "important");
      wrap.style.setProperty("width", "max-content", "important");
      wrap.style.setProperty("transform", "translateX(-100%)", "important");
      wrap.style.setProperty("margin", "0", "important");

      var text = wrap.querySelector(".framer-x47oxk p, p.framer-text");
      if (text) {
        text.style.setProperty("font-size", fontSize, "important");
        text.style.setProperty("--framer-font-size", fontSize, "important");
        text.style.setProperty(
          "font-family",
          '"Playfair Display", Georgia, "Times New Roman", serif',
          "important",
        );
        text.style.setProperty(
          "--framer-font-family",
          '"Playfair Display", Georgia, "Times New Roman", serif',
          "important",
        );
        text.style.setProperty("text-align", "right", "important");
        text.style.setProperty("white-space", "nowrap", "important");
      }
    });

    // Keep layout height for the absolutely positioned Socials line.
    var socialSample = logo.querySelector(".framer-x47oxk p");
    var socialH = socialSample
      ? Math.ceil(socialSample.getBoundingClientRect().height || 48)
      : 48;
    logo.style.paddingBottom = socialH + 8 + "px";
  }

  function setStackedEmailText(textEl, heading, email) {
    if (!textEl) return;
    var current = textEl.textContent.replace(/\s+/g, " ").trim();
    var desired = heading + " " + email;
    if (
      current === desired &&
      textEl.querySelector &&
      textEl.querySelector(".bh-email-heading")
    ) {
      return;
    }
    textEl.textContent = "";
    var headingEl = document.createElement("span");
    headingEl.className = "bh-email-heading";
    headingEl.textContent = heading;
    var emailEl = document.createElement("span");
    emailEl.className = "bh-email-address";
    emailEl.textContent = email;
    textEl.appendChild(headingEl);
    textEl.appendChild(emailEl);
  }

  function applyEmailBlock(container, heading, email) {
    if (!container) return;
    container.setAttribute("data-bh-email", heading.replace(/:$/, "").toLowerCase());
    container.querySelectorAll("a[href]").forEach(function (a) {
      a.setAttribute("href", "mailto:" + email);
      var textEl =
        a.querySelector('[data-framer-name="Email Address"] .framer-text') ||
        a.querySelector('[data-framer-name="Email Address"] p') ||
        a.querySelector("p.framer-text");
      setStackedEmailText(textEl, heading, email);
    });
  }

  function fixFooterContactAndSocial() {
    var roots = document.querySelectorAll(
      'footer [data-framer-name="Contact"], [data-framer-name="Bottom"] [data-framer-name="Contact"]',
    );

    roots.forEach(function (root) {
      // Hide original phone / plain-text row
      Array.prototype.forEach.call(root.children, function (child) {
        if (
          child.classList.contains("framer-14rnmud") ||
          child.classList.contains("framer-zypsr7")
        ) {
          child.style.setProperty("display", "none", "important");
        }
      });
      root.querySelectorAll('a[href^="tel:"], a[href^="Tel:"]').forEach(
        function (a) {
          a.style.setProperty("display", "none", "important");
        },
      );

      var emailContainers = root.querySelectorAll(
        ":scope > .framer-1qul2xg-container, :scope > .framer-1cprrbp-container",
      );
      if (!emailContainers.length) return;

      var hireContainer = null;
      Array.prototype.forEach.call(emailContainers, function (container) {
        if (
          !hireContainer &&
          container.getAttribute("data-bh-email") !== "join us"
        ) {
          hireContainer = container;
        }
      });
      if (!hireContainer) return;

      applyEmailBlock(hireContainer, FOOTER_HIRE_HEADING, FOOTER_HIRE_EMAIL);

      var join = root.querySelector('[data-bh-email="join us"]');
      if (!join) {
        join = hireContainer.cloneNode(true);
        join.setAttribute("data-bh-email-clone", "true");
        hireContainer.parentNode.insertBefore(
          join,
          hireContainer.nextSibling,
        );
      }
      applyEmailBlock(join, FOOTER_JOIN_HEADING, FOOTER_JOIN_EMAIL);
    });

    document
      .querySelectorAll('footer [data-framer-name="Social"] a')
      .forEach(function (a) {
        var text = (a.textContent || "").replace(/\s+/g, " ").trim();
        if (/Twitter|LinkedIn/i.test(text)) {
          a.setAttribute("href", FOOTER_LINKEDIN_URL);
          a.querySelectorAll("p.framer-text, .framer-text").forEach(
            function (el) {
              var t = (el.textContent || "").trim();
              if (/^(Twitter|LinkedIn)$/i.test(t)) el.textContent = "LinkedIn";
            },
          );
        }
        if (/Instagram/i.test(text)) {
          a.setAttribute("href", FOOTER_INSTAGRAM_URL);
        }
        if (
          /Dribbble/i.test(text) ||
          /dribbble\.com/i.test(a.getAttribute("href") || "")
        ) {
          var wrap = a.closest(".framer-1tsabm-container") || a;
          wrap.style.display = "none";
        }
      });
  }

  function fixFaq() {
    var section = document.querySelector('section[data-framer-name="FAQ"]');
    if (!section) return;

    var processed = [];
    section.querySelectorAll('[class*=":-item-0"]').forEach(function (first) {
      var parent = first.parentElement;
      if (!parent || processed.indexOf(parent) !== -1) return;
      processed.push(parent);

      FAQ_ITEMS.forEach(function (faq, index) {
        var item = parent.querySelector('[class*=":-item-' + index + '"]');
        if (!item && index > 0) {
          var prev = parent.querySelector(
            '[class*=":-item-' + (index - 1) + '"]',
          );
          if (!prev) return;
          item = prev.cloneNode(true);
          item.className = item.className.replace(
            /:-item-\d+/,
            ":-item-" + index,
          );
          parent.appendChild(item);
        }
        if (!item) return;
        var qEl = item.querySelector("span");
        var aEl = item.querySelector("p");
        if (qEl && qEl.textContent.trim() !== faq.q) qEl.textContent = faq.q;
        if (aEl && aEl.textContent.trim() !== faq.a) aEl.textContent = faq.a;
      });
    });
  }

  function findServiceCardRoot(el) {
    var node = el;
    while (node && node !== document.body) {
      if (
        node.getAttribute &&
        (node.getAttribute("data-framer-name") || "").match(
          /^(Desktop|Tablet|Phone) (open|closed)$/,
        )
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return el.closest ? el.closest("[data-framer-name]") : null;
  }

  function tagServiceCards(section) {
    section.querySelectorAll("p, span").forEach(function (el) {
      var m = el.textContent.trim().match(/^\((\d{3})\)$/);
      if (!m) return;
      var root = findServiceCardRoot(el);
      if (root) root.setAttribute("data-bh-service", m[1]);
    });
  }

  function cleanupServiceDuplicates(section) {
    section.querySelectorAll('[data-bh-service="004"]').forEach(function (card004) {
      var parent = card004.parentElement;
      if (!parent) return;
      parent.querySelectorAll('[data-bh-service="005"]').forEach(function (dup) {
        dup.remove();
      });
    });
  }

  function fixServiceCards() {
    var section = document.querySelector('section[data-framer-name="Services"]');
    if (!section) return;

    tagServiceCards(section);
    cleanupServiceDuplicates(section);
    tagServiceCards(section);

    SERVICE_CARDS.forEach(function (service) {
      var cards = section.querySelectorAll(
        '[data-bh-service="' + service.num + '"]',
      );

      Array.prototype.forEach.call(cards, function (card) {
        card.querySelectorAll("p, span").forEach(function (el) {
          if (/^\(\d{3}\)$/.test(el.textContent.trim())) {
            el.textContent = "(" + service.num + ")";
          }
        });

        var info = card.querySelector('[data-framer-name="Service Info"]');
        if (info) {
          var paragraphs = info.querySelectorAll("p");
          if (paragraphs[0]) paragraphs[0].textContent = service.title;
          if (paragraphs[1]) paragraphs[1].textContent = service.description;
        }

        var bigTitle = card.querySelector('[data-framer-name="Service Title"] p');
        if (bigTitle) bigTitle.textContent = service.title;

        // Images/categories stay CSS-hidden; stop any latent image downloads.
        card
          .querySelectorAll('[data-framer-name="Images"] img')
          .forEach(function (img) {
            img.removeAttribute("src");
            img.removeAttribute("srcset");
            img.alt = "";
          });

        card.dataset.bhServicePatched = service.num;

        // Flatten accordion: number + title only
        card.removeAttribute("tabindex");
        card.removeAttribute("data-highlight");
        card.style.removeProperty("cursor");
        card.style.removeProperty("pointer-events");

        var numWrap = card.querySelector(':scope > [data-framer-name="1"]');
        if (numWrap) {
          numWrap.style.setProperty("display", "flex", "important");
          numWrap.style.setProperty("opacity", "1", "important");
          numWrap.style.setProperty("visibility", "visible", "important");
          var numP = numWrap.querySelector("p");
          if (numP) numP.textContent = "(" + service.num + ")";
        }

        var titleNodes = card.querySelectorAll(
          '[data-framer-name="Service Title"]',
        );
        if (titleNodes.length) {
          Array.prototype.forEach.call(titleNodes, function (title) {
            title.style.setProperty("display", "block", "important");
            title.style.setProperty("opacity", "1", "important");
            title.style.setProperty("visibility", "visible", "important");
            title.style.setProperty("transform", "none", "important");
            title.style.setProperty("position", "relative", "important");
            var p = title.querySelector("p");
            if (p) p.textContent = service.title;
          });
        } else if (!card.querySelector(".bh-service-name")) {
          var fallback = document.createElement("p");
          fallback.className = "bh-service-name";
          fallback.textContent = service.title;
          card.appendChild(fallback);
        }
      });
    });

    // Kill accordion click / keyboard toggle on service rows.
    if (!section.dataset.bhServicesFlat) {
      section.dataset.bhServicesFlat = "1";
      section.addEventListener(
        "click",
        function (e) {
          var row =
            e.target && e.target.closest && e.target.closest(".framer-xJaEr");
          if (!row || !section.contains(row)) return;
          e.preventDefault();
          e.stopPropagation();
        },
        true,
      );
      section.addEventListener(
        "keydown",
        function (e) {
          var row =
            e.target && e.target.closest && e.target.closest(".framer-xJaEr");
          if (!row) return;
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true,
      );
    }

    // Remove legacy injected Enquire CTAs from service cards.
    section.querySelectorAll(".bh-enquire-btn").forEach(function (el) {
      el.remove();
    });

    // Services bottom CTA: Get started → Enquire, scroll to contact form.
    section.querySelectorAll("p, span, a").forEach(function (el) {
      if (el.childElementCount) return;
      if (el.textContent.trim() === "Get started") el.textContent = "Enquire";
    });

    section
      .querySelectorAll(
        '.framer-r9wof4-container a[href], a.framer-JO4Ez[data-reset="button"], a.framer-JO4Ez',
      )
      .forEach(function (a) {
        var plain = normalizeCtaLabel(a.textContent);
        var inEnquireSlot = !!a.closest(".framer-r9wof4-container");
        if (
          !inEnquireSlot &&
          plain.indexOf("enquire") === -1 &&
          plain.indexOf("get started") === -1
        ) {
          return;
        }
        a.setAttribute("href", "#contact");
        a.removeAttribute("target");
        a.removeAttribute("rel");
        a.setAttribute("data-bh-services-enquire", "true");
      });
  }

  function escapeWorkHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildWorkCardHtml(card, index) {
    var tags = (card.tags || [])
      .map(function (tag) {
        return (
          '<span class="bh-work-card__tag">' + escapeWorkHtml(tag) + "</span>"
        );
      })
      .join("");
    var metaHtml = card.meta
      ? '<p class="bh-work-card__meta">' + escapeWorkHtml(card.meta) + "</p>"
      : "";
    return (
      '<a class="bh-work-card" href="' +
      escapeWorkHtml(card.linkedin) +
      '" target="_blank" rel="noopener noreferrer" data-bh-work-index="' +
      index +
      '" data-bh-work-name="' +
      escapeWorkHtml(card.name) +
      '" aria-label="' +
      escapeWorkHtml(card.name) +
      ' - LinkedIn">' +
      '<div class="bh-work-card__media">' +
      '<img src="' +
      escapeWorkHtml(card.image) +
      '" alt="' +
      escapeWorkHtml(card.name) +
      '" loading="lazy" decoding="async" />' +
      "</div>" +
      '<div class="bh-work-card__body">' +
      '<div class="bh-work-card__tags">' +
      tags +
      "</div>" +
      '<h3 class="bh-work-card__title">' +
      '<span class="bh-work-card__name">' +
      escapeWorkHtml(card.name) +
      "</span>" +
      "</h3>" +
      '<p class="bh-work-card__desc">' +
      escapeWorkHtml(card.description) +
      "</p>" +
      metaHtml +
      "</div>" +
      "</a>"
    );
  }

  function ensureWorkCursor() {
    var cursor = document.getElementById("bh-work-cursor");
    if (cursor) {
      if (
        !cursor.querySelector(".bh-work-cursor__plate") ||
        !cursor.querySelector(".bh-work-cursor__cta") ||
        cursor.querySelector(".bh-work-cursor__kicker")
      ) {
        cursor.remove();
        cursor = null;
      } else {
        return cursor;
      }
    }
    cursor = document.createElement("div");
    cursor.id = "bh-work-cursor";
    cursor.className = "bh-work-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML =
      '<div class="bh-work-cursor__dot"></div>' +
      '<div class="bh-work-cursor__plate">' +
      '<span class="bh-work-cursor__name"></span>' +
      '<span class="bh-work-cursor__cta">LinkedIn</span>' +
      "</div>";
    document.body.appendChild(cursor);
    return cursor;
  }

  function initWorkCursor() {
    if (window.__bhWorkCursorBound) return;
    window.__bhWorkCursorBound = true;

    var cursor = ensureWorkCursor();
    var dot = cursor.querySelector(".bh-work-cursor__dot");
    var plate = cursor.querySelector(".bh-work-cursor__plate");
    var nameEl = cursor.querySelector(".bh-work-cursor__name");
    var active = false;
    var pressed = false;
    var x = 0;
    var y = 0;
    var dx = 0;
    var dy = 0;
    var px = 0;
    var py = 0;
    var raf = 0;

    function tick() {
      dx += (x - dx) * 0.45;
      dy += (y - dy) * 0.45;
      // Plate trails slightly for a refined drag feel.
      px += (x + 22 - px) * 0.18;
      py += (y - 18 - py) * 0.18;

      if (dot) {
        dot.style.transform =
          "translate3d(" +
          Math.round(dx) +
          "px, " +
          Math.round(dy) +
          "px, 0) translate(-50%, -50%)" +
          (pressed ? " scale(0.7)" : "");
      }
      if (plate) {
        plate.style.transform =
          "translate3d(" +
          Math.round(px) +
          "px, " +
          Math.round(py) +
          "px, 0)" +
          (pressed ? " scale(0.96)" : "");
      }
      if (active) raf = requestAnimationFrame(tick);
      else raf = 0;
    }

    function show(name, clientX, clientY) {
      if (nameEl) nameEl.textContent = name || "";
      x = clientX;
      y = clientY;
      if (!active) {
        dx = clientX;
        dy = clientY;
        px = clientX + 22;
        py = clientY - 18;
      }
      active = true;
      document.documentElement.classList.add("bh-work-cursor-on");
      cursor.classList.add("is-visible");
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function hide() {
      active = false;
      pressed = false;
      cursor.classList.remove("is-pressed");
      document.documentElement.classList.remove("bh-work-cursor-on");
      cursor.classList.remove("is-visible");
    }

    document.addEventListener(
      "pointermove",
      function (event) {
        var card =
          event.target && event.target.closest
            ? event.target.closest(".bh-work-card")
            : null;
        if (!card) {
          if (active) hide();
          return;
        }
        show(
          card.getAttribute("data-bh-work-name") || "",
          event.clientX,
          event.clientY,
        );
        },
        { passive: true },
      );

    document.addEventListener(
      "pointerdown",
      function (event) {
        if (!event.target || !event.target.closest) return;
        if (!event.target.closest(".bh-work-card")) return;
        pressed = true;
        cursor.classList.add("is-pressed");
      },
      true,
    );

    document.addEventListener(
      "pointerup",
      function () {
        pressed = false;
        cursor.classList.remove("is-pressed");
      },
      true,
    );

    document.addEventListener(
      "pointerleave",
      function () {
        hide();
      },
      true,
    );

    window.addEventListener(
      "blur",
      function () {
        hide();
      },
      true,
    );

    if (window.matchMedia) {
      var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
      var sync = function () {
        if (!fine.matches) hide();
        document.documentElement.classList.toggle(
          "bh-work-cursor-enabled",
          fine.matches,
        );
      };
      sync();
      if (fine.addEventListener) fine.addEventListener("change", sync);
      else if (fine.addListener) fine.addListener(sync);
      } else {
      document.documentElement.classList.add("bh-work-cursor-enabled");
    }
  }

  function initWorkCardReveal(grid) {
    if (!grid) return;
    var cards = grid.querySelectorAll(".bh-work-card");
    if (!cards.length) return;

    if (
      !("IntersectionObserver" in window) ||
      (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      cards.forEach(function (card) {
        card.classList.add("is-revealed");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.18,
      },
    );

    cards.forEach(function (card, index) {
      if (card.classList.contains("is-revealed")) return;
      card.style.setProperty("--bh-reveal-delay", index * 90 + "ms");
      io.observe(card);
    });
  }

  function ensureWorkGrid(section) {
    if (!section) return null;
    var existing = section.querySelector(".bh-work-grid");
    if (existing) {
      var cards = existing.querySelectorAll(".bh-work-card");
      var needsRebuild =
        existing.getAttribute("data-bh-work-rev") !== WORK_GRID_REV ||
        cards.length !== PROJECT_CARDS.length ||
        !!existing.querySelector(".bh-work-card__category") ||
        !existing.querySelector("a.bh-work-card[href]") ||
        (cards[0] &&
          cards[0].getAttribute("data-bh-work-name") !== PROJECT_CARDS[0].name) ||
        (cards[1] &&
          cards[1].getAttribute("data-bh-work-name") !== PROJECT_CARDS[1].name);
      if (!needsRebuild) {
        initWorkCardReveal(existing);
        return existing;
      }
      existing.remove();
    }

    var gridHost =
      section.querySelector(".framer-aeexdy") ||
      section.querySelector('[data-framer-name="Projects"]') ||
      section.querySelector(".framer-4olikp") ||
      section;

    // Hide Framer project cards; keep heading.
    section.querySelectorAll(".framer-aeexdy").forEach(function (el) {
      el.setAttribute("aria-hidden", "true");
      el.style.setProperty("display", "none", "important");
    });
    section.querySelectorAll("a.framer-p1ypN").forEach(function (el) {
      el.setAttribute("aria-hidden", "true");
      el.style.setProperty("display", "none", "important");
      el.style.setProperty("pointer-events", "none", "important");
    });

    var grid = document.createElement("div");
    grid.className = "bh-work-grid";
    grid.setAttribute("data-bh-work-grid", "true");
    grid.setAttribute("data-bh-work-rev", WORK_GRID_REV);
    grid.innerHTML = PROJECT_CARDS.map(buildWorkCardHtml).join("");

    var top = section.querySelector('[data-framer-name="Top"]');
    if (top && top.parentNode) {
      if (top.nextSibling) top.parentNode.insertBefore(grid, top.nextSibling);
      else top.parentNode.appendChild(grid);
    } else if (gridHost && gridHost.parentNode && gridHost !== section) {
      gridHost.parentNode.insertBefore(grid, gridHost);
    } else {
      section.appendChild(grid);
    }

    initWorkCardReveal(grid);
    return grid;
  }

  function hideFramerBlog() {
    document
      .querySelectorAll('section[data-framer-name="Blog"]')
      .forEach(function (el) {
        el.setAttribute("aria-hidden", "true");
        el.style.setProperty("display", "none", "important");
        if (el.id === "blog") el.removeAttribute("id");
      });
  }

  function fixProjects() {
    document
      .querySelectorAll('section[data-framer-name="Projects"]')
      .forEach(function (section) {
        section
          .querySelectorAll('[data-framer-name="Heading"] h2')
          .forEach(function (h2) {
            var t = (h2.textContent || "").trim();
            if (/^Projects\.?$/i.test(t) || /Projects/i.test(t)) {
              h2.textContent = "Work.";
            }
          });
        ensureWorkGrid(section);
      });
    initWorkCursor();
  }

  function fixAdvantages() {
    var section = document.querySelector(
      'section[data-framer-name="Advantages"]',
    );
    if (!section) return;

    // Heading: lead + muted span
    var heading = section.querySelector(
      '[data-framer-name="Section Description"] h2',
    );
    if (heading) {
      var muted = heading.querySelector("span");
      // Replace only the lead text node(s)
      var leadParts = [];
      heading.childNodes.forEach(function (n) {
        if (n.nodeType === 3) leadParts.push(n);
      });
      if (leadParts.length) {
        leadParts[0].nodeValue = WHY_CHOOSE.headingLead + " ";
        for (var i = 1; i < leadParts.length; i++) leadParts[i].nodeValue = "";
      } else {
        heading.insertBefore(
          document.createTextNode(WHY_CHOOSE.headingLead + " "),
          heading.firstChild,
        );
      }
      if (muted) muted.textContent = WHY_CHOOSE.headingMuted;
    }

    // CTA blurb on the image card
    section.querySelectorAll(".framer-j3uvcp p").forEach(function (p) {
      if (/digital journey|LinkedIn growth starts/i.test(p.textContent)) {
        p.textContent = WHY_CHOOSE.cta;
      }
    });

    // Supporting paragraph under Items - removed from layout
    section.querySelectorAll(".framer-1xbqwt4, .framer-k82g9i").forEach(
      function (el) {
        el.style.setProperty("display", "none", "important");
      },
    );

    // Stat cards
    section.querySelectorAll(".framer-14rc0hg p").forEach(function (p) {
      var t = p.textContent.trim();
      if (/Successful projects|LinkedIn programs/i.test(t)) {
        p.textContent = WHY_CHOOSE.card1Title;
      } else if (/Customer satisfaction|Client satisfaction/i.test(t)) {
        p.textContent = WHY_CHOOSE.card2Title;
      }
    });

    section.querySelectorAll(".framer-1fnepwh p").forEach(function (p) {
      if (/50\+|LinkedIn branding|projects that help/i.test(p.textContent)) {
        p.textContent = WHY_CHOOSE.card1Desc;
      }
      });
  }

  function isInsidePreloader(node) {
    var el = node.nodeType === 3 ? node.parentElement : node;
    return !!(
      el &&
      el.closest &&
      (el.closest('[data-framer-appear-id="1b4e3p4"]') ||
        el.closest(".framer-dMWho") ||
        el.closest(".framer-1lgjvo2-container"))
    );
  }

  function rebrandTextNode(node) {
    if (isInsidePreloader(node)) return;
    var text = node.nodeValue;
    if (!text) return;
    var next = rebrandText(text);
    if (next !== text) node.nodeValue = next;
  }

  function walk(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      rebrandTextNode(node);
    }
  }

  function fixTitle() {
    if (document.title !== DESIRED_TITLE) document.title = DESIRED_TITLE;
  }

  function fixMailtoLinks() {
    document.querySelectorAll('a[href*="mailto:"]').forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (!/fabrica\.com/i.test(href)) return;
      a.setAttribute(
        "href",
        href.replace(/fabrica\.com/gi, "brandhivesocials.com"),
      );
    });
  }

  function upsertHeadMeta(attr, key, content) {
    var selector = "meta[" + attr + '="' + key + '"]';
    var el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function fixMetaTags() {
    upsertHeadMeta("name", "description", META_DESCRIPTION);
    upsertHeadMeta("property", "og:type", "website");
    upsertHeadMeta("property", "og:site_name", BRAND);
    upsertHeadMeta("property", "og:title", DESIRED_TITLE);
    upsertHeadMeta("property", "og:description", META_DESCRIPTION);
    upsertHeadMeta("property", "og:url", SITE_ORIGIN + "/");
    upsertHeadMeta("property", "og:image", OG_IMAGE);
    upsertHeadMeta("property", "og:image:alt", BRAND);
    upsertHeadMeta("name", "twitter:card", "summary_large_image");
    upsertHeadMeta("name", "twitter:title", DESIRED_TITLE);
    upsertHeadMeta("name", "twitter:description", META_DESCRIPTION);
    upsertHeadMeta("name", "twitter:image", OG_IMAGE);

    var canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SITE_ORIGIN + "/");

    document
      .querySelectorAll(
        'meta[property="og:image"], meta[name="twitter:image"]',
      )
      .forEach(function (meta) {
        var content = meta.getAttribute("content") || "";
        if (/fabrica|meG1yXz9jqwhzC1XCm7WP0Ae9Zc/i.test(content)) {
          meta.setAttribute("content", OG_IMAGE);
        }
      });
  }

  function hardenExternalLinks() {
    var origin = "";
    try {
      origin = window.location.origin;
    } catch (e) {}
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (isInsidePreloader(a)) return;
      var href = (a.getAttribute("href") || "").trim();
      if (!/^https?:\/\//i.test(href)) return;
      var external = true;
      try {
        var parsed = new URL(href, window.location.href);
        var host = parsed.hostname.replace(/^www\./, "");
        if (origin && parsed.origin === origin) external = false;
        if (host === "brandhivesocials.com") external = false;
      } catch (err) {}
      if (!external) {
        a.removeAttribute("target");
        return;
      }
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
      });
  }

  function fixAttributes(root) {
    if (!root || !root.querySelectorAll) return;
    root
      .querySelectorAll("[alt], [title], [placeholder], [aria-label]")
      .forEach(function (el) {
        if (isInsidePreloader(el)) return;
        ["alt", "title", "placeholder", "aria-label"].forEach(function (attr) {
          if (!el.hasAttribute(attr)) return;
          var value = el.getAttribute(attr);
          var next = rebrandText(value);
          if (next !== value) el.setAttribute(attr, next);
        });
      });
  }

  function dismissStuckPreloader() {
    if (window.__bhPreloaderDone) return;
    if (typeof window.__bhMarkReady === "function") {
      window.__bhMarkReady("force");
      return;
    }
    var owned = document.getElementById("bh-preloader");
    if (owned) {
      owned.classList.add("bh-preloader-exit");
      owned.style.pointerEvents = "none";
      window.__bhPreloaderDone = true;
      document.documentElement.classList.add("bh-preloader-done");
      document.documentElement.classList.add("bh-content-ready");
      setTimeout(function () {
        if (owned.parentNode) owned.parentNode.removeChild(owned);
      }, 400);
    }
  }

  function normalizeCtaLabel(text) {
    return String(text || "")
      .replace(/[\u2018\u2019\u02BC']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function urlForCtaLabel(plain) {
    if (plain === "contact" || plain === "contact contact") {
      return "#contact";
    }
    if (plain.indexOf("discovery") !== -1) {
      return CALENDLY_URL;
    }
    if (plain.indexOf("get in touch") !== -1) {
      return CALENDLY_URL;
    }
    if (plain.indexOf("book a call") !== -1) {
      return CALENDLY_URL;
    }
    var rules = [
      ["lets talk", TOPMATE_URL],
      ["enquire", "#contact"],
      ["get started", "#contact"],
      ["book a 1:1 with saakshi", TOPMATE_URL],
    ];
    for (var i = 0; i < rules.length; i++) {
      var label = rules[i][0];
      var url = rules[i][1];
      if (
        plain === label ||
        plain === label + " " + label ||
        plain.slice(-label.length - 1) === " " + label ||
        plain.indexOf(label + " " + label) !== -1
      ) {
        return url;
      }
    }
    return null;
  }

  function fixCtaLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (isInsidePreloader(a)) return;
      var plain = normalizeCtaLabel(a.textContent);
      if (plain.indexOf("hire us") !== -1 || plain.indexOf("join us") !== -1) {
        return;
      }

      var url = null;
      // Services Enquire scrolls to the contact form.
      if (
        a.closest('section[data-framer-name="Services"]') &&
        (plain.indexOf("enquire") !== -1 ||
          plain.indexOf("get started") !== -1 ||
          a.getAttribute("data-bh-services-enquire") === "true" ||
          a.closest(".framer-r9wof4-container"))
      ) {
        url = "#contact";
      } else if (a.classList.contains("about__button--outline")) {
        url = TOPMATE_URL;
      } else if (a.classList.contains("about__button--solid")) {
        url = LINKEDIN_PROFILE_URL;
      } else if (
        a.closest('section[data-framer-name="Testimonials"]') &&
        plain.indexOf("book a call") !== -1
      ) {
        url = CALENDLY_URL;
      } else {
        url = urlForCtaLabel(plain);
        if (!url) {
          if (a.classList.contains("bh-pkg__cta")) {
            url = "#contact";
          } else if (
            a.classList.contains("strategy-call__button") ||
            a.classList.contains("framer-vAymd")
          ) {
            url = TOPMATE_URL;
          } else if (a.classList.contains("cta-banner__button")) {
            url = CALENDLY_URL;
          }
        }
      }
      if (!url) return;
      if (a.getAttribute("href") !== url) a.setAttribute("href", url);
      if (url.charAt(0) === "#") {
        a.removeAttribute("target");
        a.removeAttribute("rel");
      } else {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  /**
   * Landing-only site: rewrite leftover Framer multi-page links to in-page
   * anchors, and neutralize dead legal routes.
   */
  function stripOtherPageLinks() {
    document
      .querySelectorAll(
        'footer [data-framer-name="Legal"], [data-framer-name="Terms and Privacy Policy"]',
      )
      .forEach(function (el) {
        el.style.setProperty("display", "none", "important");
      });

    var mapExact = {
      "./Socials": "#about",
      "./socials": "#about",
      "./projects": "#projects",
      "./Projects": "#projects",
      "./contact": "#packages",
      "./Contact": "#packages",
    };

    document.querySelectorAll("a[href]").forEach(function (a) {
      if (isInsidePreloader(a)) return;
      var href = (a.getAttribute("href") || "").trim();
      if (!href) return;

      // Keep home, hash, mailto, tel, and external absolute URLs.
      if (
        href === "./" ||
        href === "/" ||
        href.charAt(0) === "#" ||
        /^mailto:/i.test(href) ||
        /^tel:/i.test(href) ||
        /^https?:\/\//i.test(href)
      ) {
        return;
      }

      if (mapExact[href]) {
        a.setAttribute("href", mapExact[href]);
        a.removeAttribute("data-framer-page-link-current");
        a.removeAttribute("target");
        return;
      }

      // Nested Framer routes that no longer exist as pages.
      if (
        /^\.\/(blog|projects|Socials|socials|contact|Contact|legal)(\/|$)/i.test(
          href,
        ) ||
        /^\/(blog|projects|Socials|socials|contact|Contact|legal)(\/|$)/i.test(
          href,
        )
      ) {
        a.setAttribute("href", "#");
        a.removeAttribute("target");
        a.removeAttribute("rel");
        a.removeAttribute("data-framer-page-link-current");
        if (!a.__bhDeadPageBound) {
          a.__bhDeadPageBound = true;
          a.addEventListener(
            "click",
            function (event) {
              event.preventDefault();
              event.stopPropagation();
            },
            true,
          );
        }
      }
    });
  }

  function fixFooterNavigation() {
    var FOOTER_NAV = [
      { label: "Home", href: "#hero" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Work", href: "#projects" },
      { label: "Packages", href: "#packages" },
    ];

    document
      .querySelectorAll(
        'footer .framer-1gzggrh[data-framer-name="Links"]',
      )
      .forEach(function (linksRoot) {
        var containers = Array.prototype.slice.call(
          linksRoot.querySelectorAll(":scope > [class*='-container']"),
        );
        while (containers.length < FOOTER_NAV.length) {
          var source = containers[containers.length - 1];
          if (!source) break;
          var clone = source.cloneNode(true);
          clone.setAttribute("data-bh-nav-clone", "1");
          linksRoot.appendChild(clone);
          containers = Array.prototype.slice.call(
            linksRoot.querySelectorAll(":scope > [class*='-container']"),
          );
        }
        containers.slice(0, FOOTER_NAV.length).forEach(function (container, index) {
          var item = FOOTER_NAV[index];
          if (!item) return;

          container.querySelectorAll("a[href]").forEach(function (a) {
            a.setAttribute("href", item.href);
            a.removeAttribute("data-framer-page-link-current");
            a.removeAttribute("target");
            a.querySelectorAll(".framer-text, p").forEach(function (el) {
              var t = (el.textContent || "").trim();
              if (
                /^(Home|Socials|About|Projects|Work|Blog|Services|Packages|Contact)$/i.test(
                  t,
                )
              ) {
                el.textContent = item.label;
              }
            });

            if (!a.__bhFooterNavBound) {
              a.__bhFooterNavBound = true;
              a.addEventListener(
                "click",
                function (event) {
                  var href = a.getAttribute("href") || "";
                  if (href.charAt(0) !== "#") return;
                  var target = document.getElementById(href.slice(1));
                  if (!target) return;
                  event.preventDefault();
                  event.stopPropagation();
                  if (window.__bhGotoHash) {
                    window.__bhGotoHash(href, { fromMenu: false });
                    return;
                  }
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                  try {
                    history.replaceState(null, "", href);
                  } catch (e) {}
                },
                true,
              );
            }
          });
        });
      });
  }

  function applyAll() {
    if (!document.body) return;
    walk(document.body);
    fixAttributes(document.body);
    fixMailtoLinks();
    fixMetaTags();
    fixTitle();
    fixFooterCopyright();
    fixFooterLogo();
    fixFooterContactAndSocial();
    fixHeroCustomCopy();
    fixFounderCard();
    fixFaq();
    fixServiceCards();
    fixProjects();
    hideFramerBlog();
    fixAdvantages();
    fixCtaLinks();
    stripOtherPageLinks();
    hardenExternalLinks();
    fixFooterNavigation();
    if (typeof window.__bhMarkReady === "function") {
      window.__bhMarkReady("rebrand");
    }
  }

  var scheduled = null;
  var projectHrefScheduled = null;
  var observer = new MutationObserver(function (mutations) {
    var relevant = false;
    var projectHrefChanged = false;
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      var target = m.target;
      if (target && isInsidePreloader(target)) continue;
      if (m.type === "attributes") {
        if (
          m.attributeName === "href" &&
          target &&
          target.closest &&
          target.closest('section[data-framer-name="Projects"]') &&
          (target.classList.contains("framer-p1ypN") ||
            (target.querySelector &&
              target.querySelector('[data-framer-name="Project name"]')))
        ) {
          projectHrefChanged = true;
        }
        // Framer Motion constantly mutates style/class - ignore to avoid layout thrash.
        continue;
      }
      if (m.type === "characterData") {
        // Ignore animation-driven text/style churn; only act on real text swaps.
        if (m.target && m.target.nodeValue && /fabrica|©|2016-25/i.test(m.target.nodeValue)) {
          relevant = true;
          break;
        }
        continue;
      }
      if (m.type === "childList") {
        if (m.addedNodes && m.addedNodes.length) {
          relevant = true;
          break;
        }
        continue;
      }
      relevant = true;
      break;
    }
    if (projectHrefChanged && !projectHrefScheduled) {
      projectHrefScheduled = setTimeout(function () {
        projectHrefScheduled = null;
        fixProjects();
      }, 50);
    }
    if (!relevant) return;
    if (scheduled) return;
    scheduled = setTimeout(function () {
      scheduled = null;
      observer.disconnect();
      try {
        applyAll();
      } finally {
        observe();
      }
    }, 700);
  });

  function observe() {
    if (!document.body) return;
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href"],
    });
  }

  // Block leftover Framer project links from navigating.
  function onProjectCardActivate(event) {
    var link =
      event.target && event.target.closest
        ? event.target.closest(
            'section[data-framer-name="Projects"] a.framer-p1ypN, section[data-framer-name="Projects"] a[href*="projects/"], section[data-framer-name="Projects"] a[href^="./projects/"]',
          )
        : null;
    if (!link) return;
    // Block leftover Framer project links from navigating.
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
  }


  ["click", "auxclick"].forEach(function (type) {
    document.addEventListener(type, onProjectCardActivate, true);
  });
  document.addEventListener("keydown", onProjectCardActivate, true);

  // Services Enquire: force #contact (Framer may restore Topmate from React props).
  document.addEventListener(
    "click",
    function (event) {
      var link =
        event.target && event.target.closest
          ? event.target.closest(
              'section[data-framer-name="Services"] a[data-bh-services-enquire="true"], section[data-framer-name="Services"] .framer-r9wof4-container a, section[data-framer-name="Services"] a.framer-JO4Ez',
            )
          : null;
      if (!link) return;
      var plain = normalizeCtaLabel(link.textContent);
      var isEnquire =
        link.getAttribute("data-bh-services-enquire") === "true" ||
        plain.indexOf("enquire") !== -1 ||
        plain.indexOf("get started") !== -1 ||
        !!link.closest(".framer-r9wof4-container");
      if (!isEnquire) return;

      event.preventDefault();
      event.stopPropagation();
      if (event.stopImmediatePropagation) event.stopImmediatePropagation();

      link.setAttribute("href", "#contact");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.setAttribute("data-bh-services-enquire", "true");

      if (typeof window.__bhGotoHash === "function") {
        window.__bhGotoHash("#contact", { updateHash: true });
      } else {
        var el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.location.hash = "contact";
      }
    },
    true,
  );

  function start() {
    var booted = false;
    function boot() {
      if (booted) return;
      booted = true;
    applyAll();
    observe();
      ensureHeroVideoPlayback();
    var titleEl = document.querySelector("title");
    if (titleEl) {
      new MutationObserver(fixTitle).observe(titleEl, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
      // Light follow-ups after hydration.
    [2000, 5000].forEach(function (delay) {
      setTimeout(applyAll, delay);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fixFooterLogo();
      });
    }
    window.addEventListener("resize", function () {
      fixFooterLogo();
      fixHeroCustomCopy();
    });
    }

    // Defer DOM patches until after Framer hydration to avoid React #418/#423.
    function scheduleBoot() {
      requestAnimationFrame(function () {
        setTimeout(boot, 150);
      });
    }
    if (document.readyState === "complete") {
      scheduleBoot();
    } else {
      window.addEventListener("load", scheduleBoot);
    }
    // Failsafe boot if load is delayed.
    setTimeout(boot, 2800);

    // Failsafe if custom preloader never dismisses.
    setTimeout(function () {
      if (window.__bhPreloaderDone) return;
      dismissStuckPreloader();
    }, 4500);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
