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
  var DESIRED_TITLE =
    "BrandHive Socials - Web Design, Branding & Digital Growth";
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
      a: "Three months! That's the runway a personal brand actually needs, enough time to build the strategy properly, get the content running, and let the outreach start compounding.",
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
      image: "assets/images/service-linkedin-personal-branding.jpg",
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
      image: "assets/images/service-linkedin-company-branding.jpg",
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
      image: "assets/images/service-linkedin-lead-generation.jpg",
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
      image: "assets/images/service-linkedin-workshops.jpg",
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
      image: "assets/images/service-linkedin-influencer-marketing.jpg",
    },
  ];
  var PROJECT_CARDS = [
    {
      href: "#",
      title: "Personal Branding.",
      industry: "Founders & CXOs",
      scope: ["Profile", "Content", "Positioning"],
      timeline: "8–12 weeks",
      image: "assets/images/project-linkedin-personal-branding.jpg",
      description:
        "A full LinkedIn personal brand build for founders and CXOs - profile architecture, positioning, voice, and a content system that turns visibility into inbound conversations.",
      challengesLead:
        "Most founder profiles look busy but say little. The real gaps usually include:",
      challenges: [
        "Unclear positioning and weak first impression",
        "Inconsistent voice across posts and profile",
        "No system to turn visibility into conversations",
      ],
      approach:
        "We rebuild the profile, lock a sharp narrative, and install a content cadence that compounds authority without sounding generic.",
      finalThoughts:
        "The outcome is a LinkedIn presence that feels considered, credible, and ready to open the right doors - not just another polished page.",
      liveUrl: TOPMATE_URL,
    },
    {
      href: "#",
      title: "Company Branding.",
      industry: "B2B Brands",
      scope: ["Page", "Messaging", "Presence"],
      timeline: "6–10 weeks",
      image: "assets/images/project-linkedin-company-branding.jpg",
      description:
        "Company page strategy that matches the brand’s market stance - visual system, messaging, and page experience designed to attract the right buyers and talent.",
      challengesLead:
        "Company pages often underperform because they treat LinkedIn like a brochure. Common issues:",
      challenges: [
        "Generic messaging that fails to attract buyers",
        "Weak visual identity across the page",
        "No clear content rhythm for the brand",
      ],
      approach:
        "We align page identity, audience messaging, and a presence plan so the company reads as intentional to customers and talent alike.",
      finalThoughts:
        "A strong company page becomes a quiet growth asset - consistent, on-brand, and built to earn trust before the first call.",
      liveUrl: TOPMATE_URL,
    },
    {
      href: "#",
      title: "Lead Generation.",
      industry: "B2B Pipeline",
      scope: ["Outreach", "ICP", "Funnel"],
      timeline: "8–12 weeks",
      image: "assets/images/project-linkedin-lead-generation.jpg",
      description:
        "Targeted LinkedIn outreach and funnel design for B2B teams - ICP clarity, Sales Navigator workflows, and messaging that starts real business conversations.",
      challengesLead:
        "Spray-and-pray outreach burns lists and trust. Typical friction points:",
      challenges: [
        "Fuzzy ICP and noisy prospect lists",
        "Messages that feel templated and cold",
        "No clear path from reply to qualified conversation",
      ],
      approach:
        "We tighten ICP, build Sales Navigator workflows, and write sequences designed to earn replies - then hand off conversations that matter.",
      finalThoughts:
        "Lead gen works when outreach feels human and specific. The goal is qualified pipeline, not vanity activity.",
      liveUrl: TOPMATE_URL,
    },
    {
      href: "#",
      title: "Workshops & Seminars.",
      industry: "Institutions & Teams",
      scope: ["Training", "Branding", "Networking"],
      timeline: "2–6 weeks",
      image: "assets/images/project-linkedin-workshops.jpg",
      description:
        "Interactive LinkedIn workshops for institutions and teams - practical sessions on profiles, personal branding, and networking that students and professionals can apply immediately.",
      challengesLead:
        "One-off lectures rarely change behavior. Sessions fall short when:",
      challenges: [
        "Content stays theoretical with no hands-on work",
        "Profiles and networking habits never get rebuilt",
        "Formats ignore institutional constraints",
      ],
      approach:
        "We run practical labs - profile rewrites, positioning drills, and networking exercises - formatted for campuses and teams.",
      finalThoughts:
        "Participants leave with a clearer LinkedIn system they can use the same week, not a slide deck they forget.",
      liveUrl: TOPMATE_URL,
    },
    {
      href: "#",
      title: "Influencer Marketing.",
      industry: "Creator Partnerships",
      scope: ["Matching", "Campaigns", "Reach"],
      timeline: "6–10 weeks",
      image: "assets/images/project-linkedin-influencer-marketing.jpg",
      description:
        "Creator partnerships on LinkedIn that amplify credibility - matching brands with the right voices, shaping authentic campaigns, and reaching decision-makers with intent.",
      challengesLead:
        "Creator spend wastes budget when fit is wrong. Recurring problems:",
      challenges: [
        "Mismatched creators and weak brand alignment",
        "Campaigns that feel promotional, not credible",
        "Reach without relevance to decision-makers",
      ],
      approach:
        "We match brands with the right LinkedIn voices, shape authentic campaign narratives, and prioritize reach that carries intent.",
      finalThoughts:
        "Influencer work on LinkedIn should feel like earned authority - partnerships that travel further because they are believable.",
      liveUrl: TOPMATE_URL,
    },
    {
      href: "#",
      title: "Integrated LinkedIn Growth.",
      industry: "Full-funnel Growth",
      scope: ["Brand", "Content", "Outreach"],
      timeline: "12–16 weeks",
      image: "assets/images/project-linkedin-growth-campaign.jpg",
      description:
        "An end-to-end LinkedIn growth engagement - branding, content, outreach, and measurement working together so presence compounds into authority and qualified demand.",
      challengesLead:
        "Siloed LinkedIn work rarely compounds. Growth stalls when:",
      challenges: [
        "Brand, content, and outreach run as separate threads",
        "No shared narrative across the funnel",
        "Activity is measured without business outcomes",
      ],
      approach:
        "We run brand, content, and outreach as one system - so every post, profile touch, and message reinforces the same growth plan.",
      finalThoughts:
        "Integrated growth turns LinkedIn from a channel into an operating system for authority and demand.",
      liveUrl: TOPMATE_URL,
    },
  ];
  var BLOG_POSTS = [
    {
      title: "How a strong LinkedIn profile turns visibility into conversations",
      date: "Mar 12, 2025",
      category: "Personal Branding",
      excerpt:
        "A considered profile is not decoration - it is the first sales conversation you never get to sit in on.",
      image: "assets/images/project-linkedin-personal-branding.jpg",
      description:
        "Most founder and CXO profiles look busy but say little. The people you want to attract decide in seconds whether you are worth a reply.",
      body: [
        "We rebuild LinkedIn profiles as positioning systems: headline, about, featured, and experience working together as one narrative - not a resume dump.",
        "When voice, proof, and offer are aligned, inbound conversations stop feeling random. Visibility starts converting into the right intros.",
      ],
      takeaways: [
        "Lead with a sharp positioning line, not a job title",
        "Use Featured to prove outcomes, not collect links",
        "Write About as a story buyers can place themselves in",
      ],
      ctaLabel: "Let's talk",
      ctaUrl: TOPMATE_URL,
    },
    {
      title: "Company pages that earn trust before the first call",
      date: "Feb 18, 2025",
      category: "Company Branding",
      excerpt:
        "Your company page should feel like a quiet growth asset - consistent, on-brand, and ready before the first meeting.",
      image: "assets/images/project-linkedin-company-branding.jpg",
      description:
        "Too many B2B company pages read like brochures. Buyers and talent scan for signal: who you help, why you exist, and whether the brand feels intentional.",
      body: [
        "We treat the company page as a brand surface - visual system, messaging, and a content rhythm that matches how the market should experience you.",
        "When page identity and audience messaging lock together, the brand earns trust in the scroll long before a discovery call.",
      ],
      takeaways: [
        "Replace generic taglines with buyer-facing clarity",
        "Keep visual identity consistent across banner, logo, and posts",
        "Install a content cadence the team can actually sustain",
      ],
      ctaLabel: "Let's talk",
      ctaUrl: TOPMATE_URL,
    },
    {
      title: "Outreach that feels human: building pipeline without the spam",
      date: "Jan 30, 2025",
      category: "Lead Generation",
      excerpt:
        "Qualified pipeline comes from specific outreach - not volume for its own sake.",
      image: "assets/images/project-linkedin-lead-generation.jpg",
      description:
        "Spray-and-pray sequences burn lists and trust. The teams that win on LinkedIn tighten ICP, write like humans, and design a clear path from reply to conversation.",
      body: [
        "We build outreach as a system: ICP clarity, Sales Navigator workflows, and messaging that earns replies because it is relevant - not clever.",
        "The goal is never vanity activity. It is a quieter, sharper funnel that hands sales the conversations that matter.",
      ],
      takeaways: [
        "Define ICP before you touch a list",
        "Write sequences that reference real context",
        "Measure qualified conversations, not send volume",
      ],
      ctaLabel: "Let's talk",
      ctaUrl: TOPMATE_URL,
    },
  ];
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
    image: "assets/images/service-linkedin-personal-branding.jpg",
  };
  var HERO_COPY = {
    quote:
      '"People do not buy goods and services. They buy relations, stories and magic."',
    body1:
      "That is what we build. Brandhive Socials exists for a narrow kind of client, one whose name should carry as much weight as their work. We do not run generic content mills.",
    body2:
      "We build a single, considered presence: the profile, the language, the network, and the quiet momentum that turns a LinkedIn page into a business asset.",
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

  function fixHeroCustomCopy() {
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
        if (company) {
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
        }

        // Supporting copy lives in the right column (Bottom), above the card.
        var bottom = content.querySelector(".framer-hsxobt");
        if (!bottom) return;

        // Keep a single copy block as the first child of the right column.
        content.querySelectorAll(".bh-hero-copy").forEach(function (stale) {
          if (stale.parentElement !== bottom) stale.remove();
        });

        var copy = bottom.querySelector(".bh-hero-copy");
        if (!copy) {
          copy = document.createElement("div");
          copy.className = "bh-hero-copy";
          copy.innerHTML =
            '<p class="bh-hero-copy__quote"></p>' +
            '<p class="bh-hero-copy__body"></p>' +
            '<p class="bh-hero-copy__body"></p>';
          bottom.insertBefore(copy, bottom.firstChild);
        } else if (copy !== bottom.firstElementChild) {
          bottom.insertBefore(copy, bottom.firstChild);
        }

        var parts = copy.querySelectorAll("p");
        if (parts[0]) parts[0].textContent = HERO_COPY.quote;
        if (parts[1]) parts[1].textContent = HERO_COPY.body1;
        if (parts[2]) parts[2].textContent = HERO_COPY.body2;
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

        var chipTexts = card.querySelectorAll(
          '[data-framer-name="Join Us Button Text"] p',
        );
        var items = card.querySelector('[data-framer-name="Items"]');
        // Clone chips at most once per card to avoid runaway DOM growth.
        if (
          items &&
          chipTexts.length &&
          chipTexts.length < service.categories.length &&
          card.dataset.bhChipsExpanded !== "1"
        ) {
          var template =
            chipTexts[0].closest('[class*="-container"]') ||
            chipTexts[0].parentElement;
          var guard = 0;
          while (
            items.querySelectorAll('[data-framer-name="Join Us Button Text"]')
              .length < service.categories.length &&
            guard++ < 8
          ) {
            if (!template) break;
            items.appendChild(template.cloneNode(true));
          }
          card.dataset.bhChipsExpanded = "1";
          chipTexts = card.querySelectorAll(
            '[data-framer-name="Join Us Button Text"] p',
          );
        }
        service.categories.forEach(function (label, i) {
          if (chipTexts[i]) chipTexts[i].textContent = label;
        });

        card
          .querySelectorAll('[data-framer-name="Images"] img')
          .forEach(function (img) {
            img.setAttribute("src", service.image);
            img.removeAttribute("srcset");
            img.alt = service.title;
          });

        card.dataset.bhServicePatched = service.num;

        // Flatten accordion: no expand/collapse - number + title only
        card.removeAttribute("tabindex");
        card.removeAttribute("data-highlight");
        card.style.cursor = "default";
        card.style.pointerEvents = "none";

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

    // Kill accordion click / keyboard toggle on service rows
    if (!section.dataset.bhServicesFlat) {
      section.dataset.bhServicesFlat = "1";
      section.addEventListener(
        "click",
        function (e) {
          var row = e.target && e.target.closest && e.target.closest(".framer-xJaEr");
          if (!row) return;
          e.preventDefault();
          e.stopPropagation();
        },
        true,
      );
      section.addEventListener(
        "keydown",
        function (e) {
          var row = e.target && e.target.closest && e.target.closest(".framer-xJaEr");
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

    // Services bottom CTA: Get started → Enquire, always Topmate.
    section.querySelectorAll("p, span, a").forEach(function (el) {
      if (el.childElementCount) return;
      if (el.textContent.trim() === "Get started") el.textContent = "Enquire";
    });

    section
      .querySelectorAll(
        '.framer-r9wof4-container a[href], a.framer-JO4Ez[data-reset="button"]',
      )
      .forEach(function (a) {
        var plain = normalizeCtaLabel(a.textContent);
        if (
          plain.indexOf("enquire") === -1 &&
          plain.indexOf("get started") === -1
        ) {
          return;
        }
        if (a.getAttribute("href") !== TOPMATE_URL) {
          a.setAttribute("href", TOPMATE_URL);
        }
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
        a.setAttribute("data-bh-services-enquire", "true");
      });
  }

  function formatScope(scope) {
    if (Array.isArray(scope)) {
      return (
        "/ " +
        scope
          .map(function (s) {
            return String(s || "").trim();
          })
          .filter(Boolean)
          .join(" / ")
      );
    }
    var raw = String(scope || "").trim();
    if (!raw) return "-";
    if (raw.indexOf("/") !== -1) return raw;
    return (
      "/ " +
      raw
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean)
        .join(" / ")
    );
  }

  function ensureProjectModal() {
    var existing = document.getElementById("bh-project-modal");
    if (existing && existing.querySelector(".bh-project-modal__stack")) {
      return existing;
    }
    if (existing) existing.remove();

    var modal = document.createElement("div");
    modal.id = "bh-project-modal";
    modal.className = "bh-project-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="bh-project-modal__backdrop" data-bh-project-close="true"></div>' +
      '<div class="bh-project-modal__panel" role="dialog" aria-modal="true" aria-labelledby="bh-project-modal-title">' +
      '<button type="button" class="bh-project-modal__close" data-bh-project-close="true" aria-label="Close project details">' +
      '<span aria-hidden="true">&times;</span>' +
      "</button>" +
      '<div class="bh-project-modal__body">' +
      '<div class="bh-project-modal__stack">' +
      // 1. Full-width title
      '<h3 class="bh-project-modal__title" id="bh-project-modal-title"></h3>' +
      // 2. Introduction row: label left, text right
      '<div class="bh-project-modal__split">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Introduction</span>" +
      "</div>" +
      '<p class="bh-project-modal__intro-text"></p>' +
      "</div>" +
      // 3. Meta table full width
      '<div class="bh-project-modal__table" role="list">' +
      '<div class="bh-project-modal__row" role="listitem">' +
      '<span class="bh-project-modal__row-label">Industry</span>' +
      '<span class="bh-project-modal__row-value bh-project-modal__industry"></span>' +
      "</div>" +
      '<div class="bh-project-modal__row" role="listitem">' +
      '<span class="bh-project-modal__row-label">Scope of work</span>' +
      '<span class="bh-project-modal__row-value bh-project-modal__scope"></span>' +
      "</div>" +
      '<div class="bh-project-modal__row" role="listitem">' +
      '<span class="bh-project-modal__row-label">Timeline</span>' +
      '<span class="bh-project-modal__row-value bh-project-modal__timeline"></span>' +
      "</div>" +
      "</div>" +
      // 4. Two-up gallery
      '<div class="bh-project-modal__gallery">' +
      '<div class="bh-project-modal__gallery-item">' +
      '<img class="bh-project-modal__image bh-project-modal__image--a" src="" alt="" />' +
      "</div>" +
      '<div class="bh-project-modal__gallery-item">' +
      '<img class="bh-project-modal__image bh-project-modal__image--b" src="" alt="" />' +
      "</div>" +
      "</div>" +
      // 5. Challenges: label left, content right
      '<div class="bh-project-modal__split bh-project-modal__split--block">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Challenges</span>" +
      "</div>" +
      '<div class="bh-project-modal__split-content">' +
      '<p class="bh-project-modal__challenges-lead"></p>' +
      '<p class="bh-project-modal__approach-body"></p>' +
      '<a class="bh-project-modal__live" href="#" target="_blank" rel="noopener noreferrer">' +
      "<span>Live Project</span>" +
      '<span class="bh-project-modal__live-dot" aria-hidden="true"></span>' +
      "</a>" +
      "</div>" +
      "</div>" +
      // 6. Final thoughts
      '<div class="bh-project-modal__split bh-project-modal__split--block">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Final thoughts</span>" +
      "</div>" +
      '<div class="bh-project-modal__split-content">' +
      '<p class="bh-project-modal__final"></p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    document.body.appendChild(modal);

    modal.addEventListener("click", function (event) {
      var t = event.target;
      if (t && t.closest && t.closest("[data-bh-project-close]")) {
        closeProjectModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeProjectModal();
      }
    });

    var body = modal.querySelector(".bh-project-modal__body");
    if (body && !body.__bhScrollBound) {
      body.__bhScrollBound = true;
      var hideTimer = null;
      body.addEventListener(
        "scroll",
        function () {
          body.classList.add("is-scrolling");
          if (hideTimer) window.clearTimeout(hideTimer);
          hideTimer = window.setTimeout(function () {
            body.classList.remove("is-scrolling");
          }, 850);
        },
        { passive: true },
      );
    }

    return modal;
  }

  function closeProjectModal() {
    var modal = document.getElementById("bh-project-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("bh-project-modal-open");
    var body = modal.querySelector(".bh-project-modal__body");
    if (body) {
      body.classList.remove("is-scrolling");
      body.scrollTop = 0;
    }
  }

  function openProjectModal(project) {
    if (!project) return;
    closeBlogModal();
    var modal = ensureProjectModal();
    var imgA = modal.querySelector(".bh-project-modal__image--a");
    var imgB = modal.querySelector(".bh-project-modal__image--b");
    var industry = modal.querySelector(".bh-project-modal__industry");
    var scope = modal.querySelector(".bh-project-modal__scope");
    var timeline = modal.querySelector(".bh-project-modal__timeline");
    var title = modal.querySelector(".bh-project-modal__title");
    var intro = modal.querySelector(".bh-project-modal__intro-text");
    var challengesLead = modal.querySelector(".bh-project-modal__challenges-lead");
    var approachBody = modal.querySelector(".bh-project-modal__approach-body");
    var finalEl = modal.querySelector(".bh-project-modal__final");
    var live = modal.querySelector(".bh-project-modal__live");
    var body = modal.querySelector(".bh-project-modal__body");

    var cleanTitle = project.title || "";
    var alt = cleanTitle.replace(/\.$/, "");
    var src = project.image || "";
    var srcB = project.image2 || src;
    if (imgA) {
      imgA.src = src;
      imgA.alt = alt;
    }
    if (imgB) {
      imgB.src = srcB;
      imgB.alt = alt;
    }
    if (title) title.textContent = cleanTitle;
    if (industry) industry.textContent = project.industry || project.focus || "-";
    if (scope) scope.textContent = formatScope(project.scope);
    if (timeline) timeline.textContent = project.timeline || "-";
    if (intro) intro.textContent = project.description || "";
    if (challengesLead) {
      challengesLead.textContent = project.challengesLead || "";
      challengesLead.hidden = !project.challengesLead;
    }
    if (approachBody) {
      approachBody.textContent = project.approach || "";
      approachBody.hidden = !project.approach;
    }
    if (finalEl) {
      finalEl.textContent = project.finalThoughts || "";
      finalEl.hidden = !project.finalThoughts;
    }
    if (live) {
      var liveUrl = project.liveUrl || project.href || TOPMATE_URL;
      live.setAttribute("href", liveUrl);
      if (/^https?:\/\//i.test(liveUrl)) {
        live.setAttribute("target", "_blank");
        live.setAttribute("rel", "noopener noreferrer");
      } else {
        live.removeAttribute("target");
        live.removeAttribute("rel");
      }
    }
    if (body) {
      body.scrollTop = 0;
      body.classList.remove("is-scrolling");
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("bh-project-modal-open");
    void modal.offsetWidth;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        modal.classList.add("is-open");
      });
    });

    var closeBtn = modal.querySelector(".bh-project-modal__close");
    if (closeBtn) {
      window.setTimeout(function () {
        closeBtn.focus();
      }, 120);
    }
  }

  function findProjectForCard(link) {
    if (!link) return null;
    if (link.__bhProjectData) return link.__bhProjectData;

    var section = link.closest('section[data-framer-name="Projects"]');
    if (!section) return PROJECT_CARDS[0] || null;

    var links = getProjectCardLinks(section);
    var index = links.indexOf(link);
    if (index < 0) {
      // Framer may wrap/replace nodes; match by current title text.
      var nameEl = link.querySelector('[data-framer-name="Project name"] p');
      var name = nameEl ? (nameEl.textContent || "").trim() : "";
      for (var i = 0; i < PROJECT_CARDS.length; i++) {
        if (PROJECT_CARDS[i].title === name) return PROJECT_CARDS[i];
      }
      return PROJECT_CARDS[0] || null;
    }
    return PROJECT_CARDS[index % PROJECT_CARDS.length];
  }

  function bindProjectCard(link, project) {
    if (!link || link.tagName !== "A") return;
    link.setAttribute("href", "#");
    link.removeAttribute("target");
    link.removeAttribute("rel");
    link.setAttribute("role", "button");
    link.setAttribute(
      "aria-label",
      "View details for " +
        ((project && project.title) || "project").replace(/\.$/, ""),
    );
    link.__bhProjectData = project;
    link.setAttribute(
      "data-bh-project-index",
      String(PROJECT_CARDS.indexOf(project)),
    );
  }

  function getProjectCardLinks(section) {
    var links = Array.prototype.slice.call(
      section.querySelectorAll(
        "a.framer-p1ypN, a[href*='/projects/'], a[href^='./projects/']",
      ),
    );
    if (!links.length) {
      links = Array.prototype.slice
        .call(section.querySelectorAll("a[href]"))
        .filter(function (a) {
          return !!a.querySelector('[data-framer-name="Project name"]');
        });
    }
    return links;
  }

  function fixProjects() {
    document
      .querySelectorAll('section[data-framer-name="Projects"]')
      .forEach(function (section) {
        // Heading: Projects. → Work.
        section
          .querySelectorAll('[data-framer-name="Heading"] h2')
          .forEach(function (h2) {
            var t = (h2.textContent || "").trim();
            if (/^Projects\.?$/i.test(t) || /Projects/i.test(t)) {
              h2.textContent = "Work.";
            }
          });

        var cardLinks = getProjectCardLinks(section);
        cardLinks.forEach(function (link, index) {
          var project = PROJECT_CARDS[index % PROJECT_CARDS.length];
          if (!project) return;

          bindProjectCard(link, project);

          var name = link.querySelector('[data-framer-name="Project name"] p');
          if (name) name.textContent = project.title;

          link
            .querySelectorAll('[data-framer-name="Image"] img')
            .forEach(function (img) {
              img.setAttribute("src", project.image);
              img.removeAttribute("srcset");
              img.alt = project.title.replace(/\.$/, "");
            });
        });
      });

    ensureProjectModal();
  }

  function ensureBlogSection() {
    var existing = document.getElementById("blog");
    var faq = document.querySelector('section[data-framer-name="FAQ"]');

    // Keep Framer Blog SSR hidden (do not remove) to avoid hydration mismatches.
    document
      .querySelectorAll('section[data-framer-name="Blog"]:not(.bh-blog)')
      .forEach(function (el) {
        el.setAttribute("aria-hidden", "true");
        el.style.setProperty("display", "none", "important");
        if (el.id === "blog") el.removeAttribute("id");
      });

    if (existing && !existing.classList.contains("bh-blog")) {
      existing = null;
    }

    // Rebuild if an older injected markup is missing the current card layout.
    if (
      existing &&
      existing.classList.contains("bh-blog") &&
      (!existing.querySelector(".bh-blog__label") ||
        !existing.querySelector(".bh-blog__title-block") ||
        !existing.querySelector(".bh-blog__card--feature"))
    ) {
      existing.remove();
      existing = null;
    }

    if (existing && existing.classList.contains("bh-blog")) {
      if (faq && faq.parentNode && existing.nextElementSibling !== faq) {
        faq.parentNode.insertBefore(existing, faq);
      }
      return existing;
    }

    var section = document.createElement("section");
    section.id = "blog";
    section.className = "bh-blog";
    section.setAttribute("data-framer-name", "Blog");
    section.setAttribute("aria-label", "Blog");

    var cardsHtml = BLOG_POSTS.map(function (post, index) {
      var num = String(index + 1).padStart(2, "0");
      var variant = index === 0 ? "bh-blog__card--feature" : "bh-blog__card--side";
      return (
        '<button type="button" class="bh-blog__card ' +
        variant +
        '" data-bh-blog-index="' +
        index +
        '" aria-label="Read article: ' +
        String(post.title || "").replace(/"/g, "&quot;") +
        '">' +
        '<div class="bh-blog__card-media">' +
        '<img src="' +
        post.image +
        '" alt="' +
        String(post.title || "").replace(/"/g, "&quot;") +
        '" loading="lazy" />' +
        "</div>" +
        '<span class="bh-blog__card-plus" aria-hidden="true"></span>' +
        '<div class="bh-blog__card-body">' +
        '<div class="bh-blog__card-meta">' +
        '<span class="bh-blog__card-index">' +
        num +
        "</span>" +
        '<p class="bh-blog__card-date">' +
        (post.date || "") +
        "</p>" +
        "</div>" +
        '<h3 class="bh-blog__card-title">' +
        (post.title || "") +
        "</h3>" +
        '<p class="bh-blog__card-excerpt">' +
        (post.excerpt || "") +
        "</p>" +
        "</div>" +
        "</button>"
      );
    }).join("");

    section.innerHTML =
      '<div class="bh-blog__inner">' +
      '<div class="bh-blog__top">' +
      '<div class="bh-blog__label">' +
      '<span class="bh-blog__label-plus" aria-hidden="true"></span>' +
      '<p class="bh-blog__label-text">Blog</p>' +
      "</div>" +
      '<div class="bh-blog__title-block">' +
      '<h2 class="bh-blog__heading">Insights.</h2>' +
      '<p class="bh-blog__desc">Practical notes on personal branding, company pages, and outreach that compounds.</p>' +
      "</div>" +
      "</div>" +
      '<div class="bh-blog__cards">' +
      cardsHtml +
      "</div>" +
      "</div>";

    section.querySelectorAll(".bh-blog__card").forEach(function (card) {
      var idx = parseInt(card.getAttribute("data-bh-blog-index") || "", 10);
      card.__bhBlogData = BLOG_POSTS[idx] || null;
    });

    if (faq && faq.parentNode) {
      faq.parentNode.insertBefore(section, faq);
    } else {
      var main =
        document.querySelector(".framer-8QVl3") ||
        document.querySelector("#main") ||
        document.body;
      main.appendChild(section);
    }

    return section;
  }

  function ensureBlogModal() {
    var existing = document.getElementById("bh-blog-modal");
    if (existing && existing.querySelector(".bh-project-modal__stack")) {
      return existing;
    }
    if (existing) existing.remove();

    var modal = document.createElement("div");
    modal.id = "bh-blog-modal";
    modal.className = "bh-project-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="bh-project-modal__backdrop" data-bh-blog-close="true"></div>' +
      '<div class="bh-project-modal__panel" role="dialog" aria-modal="true" aria-labelledby="bh-blog-modal-title">' +
      '<button type="button" class="bh-project-modal__close" data-bh-blog-close="true" aria-label="Close article">' +
      '<span aria-hidden="true">&times;</span>' +
      "</button>" +
      '<div class="bh-project-modal__body">' +
      '<div class="bh-project-modal__stack">' +
      '<h3 class="bh-project-modal__title" id="bh-blog-modal-title"></h3>' +
      '<div class="bh-project-modal__table" role="list">' +
      '<div class="bh-project-modal__row" role="listitem">' +
      '<span class="bh-project-modal__row-label">Published</span>' +
      '<span class="bh-project-modal__row-value bh-blog-modal__date"></span>' +
      "</div>" +
      '<div class="bh-project-modal__row" role="listitem">' +
      '<span class="bh-project-modal__row-label">Category</span>' +
      '<span class="bh-project-modal__row-value bh-blog-modal__category"></span>' +
      "</div>" +
      "</div>" +
      '<div class="bh-project-modal__gallery">' +
      '<div class="bh-project-modal__gallery-item bh-project-modal__gallery-item--full">' +
      '<img class="bh-project-modal__image bh-blog-modal__image" src="" alt="" />' +
      "</div>" +
      "</div>" +
      '<div class="bh-project-modal__split">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Introduction</span>" +
      "</div>" +
      '<p class="bh-project-modal__intro-text bh-blog-modal__intro"></p>' +
      "</div>" +
      '<div class="bh-project-modal__split bh-project-modal__split--block">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Article</span>" +
      "</div>" +
      '<div class="bh-project-modal__split-content bh-blog-modal__body-wrap"></div>' +
      "</div>" +
      '<div class="bh-project-modal__split bh-project-modal__split--block">' +
      '<div class="bh-project-modal__section-label">' +
      '<span class="bh-project-modal__plus" aria-hidden="true"></span>' +
      "<span>Key takeaways</span>" +
      "</div>" +
      '<div class="bh-project-modal__split-content">' +
      '<ul class="bh-project-modal__takeaways bh-blog-modal__takeaways"></ul>' +
      '<a class="bh-project-modal__live bh-blog-modal__cta" href="#" target="_blank" rel="noopener noreferrer">' +
      "<span>Let's talk</span>" +
      '<span class="bh-project-modal__live-dot" aria-hidden="true"></span>' +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    document.body.appendChild(modal);

    modal.addEventListener("click", function (event) {
      var t = event.target;
      if (t && t.closest && t.closest("[data-bh-blog-close]")) {
        closeBlogModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeBlogModal();
      }
    });

    var body = modal.querySelector(".bh-project-modal__body");
    if (body && !body.__bhScrollBound) {
      body.__bhScrollBound = true;
      var hideTimer = null;
      body.addEventListener(
        "scroll",
        function () {
          body.classList.add("is-scrolling");
          if (hideTimer) window.clearTimeout(hideTimer);
          hideTimer = window.setTimeout(function () {
            body.classList.remove("is-scrolling");
          }, 850);
        },
        { passive: true },
      );
    }

    return modal;
  }

  function closeBlogModal() {
    var modal = document.getElementById("bh-blog-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("bh-project-modal-open");
    var body = modal.querySelector(".bh-project-modal__body");
    if (body) {
      body.classList.remove("is-scrolling");
      body.scrollTop = 0;
    }
  }

  function openBlogModal(post) {
    if (!post) return;
    closeProjectModal();
    var modal = ensureBlogModal();
    var title = modal.querySelector("#bh-blog-modal-title");
    var date = modal.querySelector(".bh-blog-modal__date");
    var category = modal.querySelector(".bh-blog-modal__category");
    var img = modal.querySelector(".bh-blog-modal__image");
    var intro = modal.querySelector(".bh-blog-modal__intro");
    var bodyWrap = modal.querySelector(".bh-blog-modal__body-wrap");
    var takeaways = modal.querySelector(".bh-blog-modal__takeaways");
    var cta = modal.querySelector(".bh-blog-modal__cta");
    var body = modal.querySelector(".bh-project-modal__body");

    if (title) title.textContent = post.title || "";
    if (date) date.textContent = post.date || "-";
    if (category) category.textContent = post.category || "-";
    if (img) {
      img.src = post.image || "";
      img.alt = post.title || "";
    }
    if (intro) intro.textContent = post.description || "";
    if (bodyWrap) {
      bodyWrap.innerHTML = "";
      (post.body || []).forEach(function (para) {
        var p = document.createElement("p");
        p.className = "bh-project-modal__body-copy";
        p.textContent = para;
        bodyWrap.appendChild(p);
      });
    }
    if (takeaways) {
      takeaways.innerHTML = "";
      (post.takeaways || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        takeaways.appendChild(li);
      });
    }
    if (cta) {
      var ctaUrl = post.ctaUrl || TOPMATE_URL;
      var label = cta.querySelector("span:not(.bh-project-modal__live-dot)");
      if (label) label.textContent = post.ctaLabel || "Let's talk";
      cta.setAttribute("href", ctaUrl);
      cta.setAttribute("target", "_blank");
      cta.setAttribute("rel", "noopener noreferrer");
    }
    if (body) {
      body.scrollTop = 0;
      body.classList.remove("is-scrolling");
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("bh-project-modal-open");
    void modal.offsetWidth;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        modal.classList.add("is-open");
      });
    });

    var closeBtn = modal.querySelector(".bh-project-modal__close");
    if (closeBtn) {
      window.setTimeout(function () {
        closeBtn.focus();
      }, 120);
    }
  }

  function findBlogForCard(card) {
    if (!card) return null;
    if (card.__bhBlogData) return card.__bhBlogData;
    var idx = parseInt(card.getAttribute("data-bh-blog-index") || "", 10);
    if (!isNaN(idx) && BLOG_POSTS[idx]) return BLOG_POSTS[idx];
    return BLOG_POSTS[0] || null;
  }

  function fixBlog() {
    ensureBlogSection();
    ensureBlogModal();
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

    // CTA card image
    section
      .querySelectorAll('.framer-1lfeovs[data-framer-name="Image"] img')
      .forEach(function (img) {
        img.setAttribute("src", WHY_CHOOSE.image);
        img.removeAttribute("srcset");
        img.alt = "LinkedIn personal branding consultation";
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
      a.setAttribute("href", href.replace(/fabrica\.com/gi, "brandhive.com"));
    });
  }

  function fixMetaTags() {
    document
      .querySelectorAll(
        'meta[property="og:title"], meta[name="twitter:title"], meta[name="description"], meta[property="og:description"], meta[name="twitter:description"], meta[property="og:site_name"]',
      )
      .forEach(function (meta) {
        var content = meta.getAttribute("content");
        if (!content) return;
        var next = rebrandText(content);
        if (next !== content) meta.setAttribute("content", next);
      });

    document
      .querySelectorAll('link[rel="canonical"], meta[property="og:url"]')
      .forEach(function (el) {
        var attr = el.tagName === "LINK" ? "href" : "content";
        var value = el.getAttribute(attr);
        if (!value || !/fabrica/i.test(value)) return;
        el.setAttribute(
          attr,
          value.replace(/fabrica\.framer\.media/gi, "brandhivesocials.com"),
        );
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
    var owned = document.getElementById("bh-preloader");
    if (owned) {
      owned.classList.add("bh-preloader-exit");
      owned.style.pointerEvents = "none";
      window.__bhPreloaderDone = true;
      document.documentElement.classList.add("bh-preloader-done");
      setTimeout(function () {
        if (owned.parentNode) owned.parentNode.removeChild(owned);
      }, 400);
      return;
    }

    var overlay =
      document.querySelector(".framer-1lgjvo2-container") ||
      document.querySelector(".framer-1b4e3p4") ||
      document.querySelector('[data-framer-appear-id="1b4e3p4"]');
    if (!overlay) return;

    var shell = null;
    var node = overlay;
    for (var i = 0; i < 6 && node; i++) {
      try {
        var style = window.getComputedStyle(node);
        if (
          style.position === "fixed" &&
          (parseInt(style.zIndex, 10) >= 1000 || style.zIndex === "9999")
        ) {
          shell = node;
          break;
        }
      } catch (e) {}
      node = node.parentElement;
    }
    if (!shell) shell = overlay.parentElement && overlay.parentElement.parentElement;
    if (!shell) return;

    shell.style.opacity = "0";
    shell.style.pointerEvents = "none";
    shell.style.visibility = "hidden";
    setTimeout(function () {
      if (shell && shell.parentNode) shell.parentNode.removeChild(shell);
    }, 400);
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
      return "#packages";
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
      ["enquire", TOPMATE_URL],
      ["get started", TOPMATE_URL],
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
      // Services Enquire must always go to Topmate (Framer can restore a stale href).
      if (
        a.closest('section[data-framer-name="Services"]') &&
        (plain.indexOf("enquire") !== -1 ||
          plain.indexOf("get started") !== -1 ||
          a.getAttribute("data-bh-services-enquire") === "true" ||
          a.closest(".framer-r9wof4-container"))
      ) {
        url = TOPMATE_URL;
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
          if (
            a.classList.contains("strategy-call__button") ||
            a.classList.contains("bh-pkg__cta") ||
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
   * anchors, and neutralize dead legal/blog routes.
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
      "./blog": "#blog",
      "./Blog": "#blog",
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
      { label: "Blog", href: "#blog" },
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
    fixBlog();
    fixAdvantages();
    fixCtaLinks();
    stripOtherPageLinks();
    fixFooterNavigation();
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

  // Open project popup on card click (capture so Framer can't navigate away).
  function onProjectCardActivate(event) {
    if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") {
      return;
    }

    var link =
      event.target && event.target.closest
        ? event.target.closest(
            'section[data-framer-name="Projects"] a.framer-p1ypN, section[data-framer-name="Projects"] a[href*="projects/"], section[data-framer-name="Projects"] a[href^="./projects/"]',
          )
        : null;
    if (!link) return;

    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    var project = findProjectForCard(link);
    if (!project) {
      var idx = parseInt(link.getAttribute("data-bh-project-index") || "", 10);
      if (!isNaN(idx) && PROJECT_CARDS[idx]) project = PROJECT_CARDS[idx];
    }
    if (!project) project = PROJECT_CARDS[0];
    openProjectModal(project);
  }

  function onBlogCardActivate(event) {
    if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") {
      return;
    }

    var card =
      event.target && event.target.closest
        ? event.target.closest(
            "#blog .bh-blog__card, section.bh-blog .bh-blog__card, [data-bh-blog-index].bh-blog__card",
          )
        : null;
    if (!card) return;

    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    var post = findBlogForCard(card);
    if (!post) post = BLOG_POSTS[0];
    openBlogModal(post);
  }

  ["click", "auxclick"].forEach(function (type) {
    document.addEventListener(type, onProjectCardActivate, true);
    document.addEventListener(type, onBlogCardActivate, true);
  });
  document.addEventListener("keydown", onProjectCardActivate, true);
  document.addEventListener("keydown", onBlogCardActivate, true);

  // Keep Services Enquire pinned to Topmate even if Framer restores href.
  document.addEventListener(
    "click",
    function (event) {
      var link =
        event.target && event.target.closest
          ? event.target.closest(
              'section[data-framer-name="Services"] .framer-r9wof4-container a, section[data-framer-name="Services"] a[data-bh-services-enquire="true"]',
            )
          : null;
      if (!link) return;
      if (link.getAttribute("href") !== TOPMATE_URL) {
        link.setAttribute("href", TOPMATE_URL);
      }
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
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
