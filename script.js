(() => {
  const THEME_KEY = "sb-portfolio-theme";
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const toastEl = document.getElementById("toast");

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Storage may be disabled in private browsing contexts.
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    root.dataset.theme = resolved;
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(resolved === "light"));
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "light" ? "#f8fafc" : "#090c12");
    }
  }

  const savedTheme = safeGetStorage(THEME_KEY);
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
      safeSetStorage(THEME_KEY, next);
    });
  }

  // Mobile navigation drawer
  function closeNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNav();
      }
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Copy email with fallback
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      showToast(copied ? `Copied ${email} to clipboard` : `Email: ${email}`);
    });
  });

  // Lumen Chat (ai-faq-rag) interactive scenario switcher
  const RAG_SCENARIOS = {
    match: {
      gateTitle: "Distance ≤ 1.0",
      gateSub: "Relevance threshold passed",
      outTitle: "Grounded Gemini Reply",
      outSub: "Source-only prompt + cited IDs",
      escalate: false,
      query: '"How do I reset my workspace API key?"',
      distance: "best_distance = 0.42 (≤ 1.0 threshold — PASS)",
      action:
        "Injected top FAQ chunks into Lumen grounding prompt → Returned concise answer with FAQ source IDs (zero hallucination).",
      ticket: "No escalation needed — resolved automatically at Tier-0."
    },
    escalate: {
      gateTitle: "Distance > 1.0",
      gateSub: "Low-confidence guardrail triggered",
      outTitle: "SQLite Ticket Escalation",
      outSub: "app/tickets.py → Human Ops queue",
      escalate: true,
      query: '"Can we configure custom SAML claim mapping for multi-region payroll?"',
      distance: "best_distance = 1.28 (> 1.0 threshold — BLOCKED FROM GUESSING)",
      action:
        'Blocked LLM fabrication ("I couldn\'t find that information in the FAQ dataset.") and prompted user for enquiry escalation.',
      ticket: "INSERT INTO tickets → TKT-20261214-0001 | Status: Open | Priority: Normal"
    }
  };

  const scenarioBtns = document.querySelectorAll("[data-rag-scenario]");
  const gateNode = document.getElementById("rag-gate-node");
  const outNode = document.getElementById("rag-out-node");
  const gateTitle = document.getElementById("rag-gate-title");
  const gateSub = document.getElementById("rag-gate-sub");
  const outTitle = document.getElementById("rag-out-title");
  const outSub = document.getElementById("rag-out-sub");
  const simQuery = document.getElementById("sim-query");
  const simDistance = document.getElementById("sim-distance");
  const simAction = document.getElementById("sim-action");
  const simTicket = document.getElementById("sim-ticket");

  function setScenario(key) {
    const data = RAG_SCENARIOS[key];
    if (!data) return;

    scenarioBtns.forEach((btn) => {
      const active = btn.getAttribute("data-rag-scenario") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (gateNode && outNode) {
      gateNode.classList.toggle("is-escalate", data.escalate);
      outNode.classList.toggle("is-escalate", data.escalate);
    }

    if (gateTitle) gateTitle.textContent = data.gateTitle;
    if (gateSub) gateSub.textContent = data.gateSub;
    if (outTitle) outTitle.textContent = data.outTitle;
    if (outSub) outSub.textContent = data.outSub;
    if (simQuery) simQuery.textContent = data.query;
    if (simDistance) {
      simDistance.textContent = data.distance;
      simDistance.classList.toggle("status-ok", !data.escalate);
      simDistance.classList.toggle("status-warn", data.escalate);
    }
    if (simAction) simAction.textContent = data.action;
    if (simTicket) simTicket.textContent = data.ticket;
  }

  scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setScenario(btn.getAttribute("data-rag-scenario"));
    });
  });

  // Experience filters
  const expBtns = document.querySelectorAll("[data-exp-filter]");
  const expCards = document.querySelectorAll("[data-exp-category]");
  const compactGrid = document.querySelector(".compact-timeline-grid");

  expBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-exp-filter");
      expBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      expCards.forEach((card) => {
        const cat = card.getAttribute("data-exp-category");
        const visible = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !visible);
        card.classList.add("is-visible");
      });

      if (compactGrid) {
        const visibleCompact = compactGrid.querySelectorAll("[data-exp-category]:not(.is-hidden)").length;
        compactGrid.style.display = visibleCompact > 0 ? "" : "none";
      }
    });
  });

  // Scroll reveal
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealEls.length > 0) {
    root.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
