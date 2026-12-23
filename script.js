// Enable progressive-enhancement reveal styles only when JS runs
document.documentElement.classList.add("js");

const PROJECT_DETAILS = {
  flashr: {
    kicker: "01 · FULL-STACK · EDTECH AI",
    title: "Flashr — AI Flashcard Study Application",
    summary:
      "A full-stack AI study platform built to turn dense lecture notes into concise, testable flashcard decks (up to 8 cards per document) with personalized AI-powered recall feedback.",
    bullets: [
      "Converted uploaded lecture documents into structured flashcards using the Gemini API.",
      "Implemented secure authentication with Google OAuth 2.0 and HttpOnly JWT cookies.",
      "Designed PostgreSQL-backed REST APIs using Prisma and Express to manage users, flashcards, and study sessions.",
      "Built learning analytics dashboards tracking 5+ study metrics and deployed via Vercel and Render.",
    ],
    arch: "React Client  →  Express.js + Prisma REST API (OAuth 2.0 / JWT)  →  PostgreSQL  +  FastAPI / Gemini API",
    stack: ["React", "Express.js", "Prisma", "PostgreSQL", "FastAPI", "Gemini API", "Vercel", "Render"],
    // TODO: Optionally replace with the specific GitHub repository URL for Flashr
    link: "https://github.com/arunima2007",
  },
  "resume-builder": {
    kicker: "02 · FULL-STACK · AI WORKFLOW",
    title: "Resume Builder with AI Analysis",
    summary:
      "A full-stack web application enabling users to craft structured resumes across 5+ customizable sections, run Gemini-powered ATS reviews, and export polished PDFs from the cloud.",
    bullets: [
      "Engineered dynamic resume authoring supporting 5+ customizable sections managed with Redux.",
      "Integrated Google Gemini API to generate ATS-focused feedback and phrasing improvements.",
      "Built 15+ JWT-secured REST API endpoints using Express.js and MongoDB for persistence.",
      "Deployed client and server on Vercel and Render with cloud-based PDF generation.",
    ],
    arch: "React + Redux Editor  →  15+ JWT-Secured Express APIs  →  MongoDB  +  Gemini API Analysis  →  PDF Export",
    stack: ["React", "Redux", "Node.js", "Express.js", "MongoDB", "Gemini API", "Vercel", "Render"],
    // TODO: Optionally replace with the specific GitHub repository URL for Resume Builder
    link: "https://github.com/arunima2007",
  },
  moodshift: {
    kicker: "03 · COMPUTER VISION · RECOMMENDER SYSTEMS",
    title: "MoodShift — Emotion Transition Music Recommender",
    summary:
      "An AI-powered music recommendation system that reads facial emotion in real time and builds gradual mood-transition playlists using content-based filtering over a 114K+ track Spotify dataset.",
    bullets: [
      "Built a real-time facial emotion detection pipeline using FER, MTCNN, OpenCV, and TensorFlow/Keras.",
      "Supported inference on both live webcam video streams and uploaded images.",
      "Processed a 114K+ track Spotify dataset to power content-based mood-transition playlists.",
      "Created an interactive React.js and FastAPI dashboard to inspect recommendations and mood analytics.",
    ],
    arch: "Webcam / Image  →  MTCNN + FER (OpenCV / TensorFlow)  →  FastAPI Filtering (114K+ Spotify Tracks)  →  React Dashboard",
    stack: ["React.js", "FastAPI", "TensorFlow / Keras", "OpenCV", "FER", "MTCNN"],
    // TODO: Optionally replace with the specific GitHub repository URL for MoodShift
    link: "https://github.com/arunima2007",
  },
};

// Keep copyright year current
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Sticky header border refinement
const header = document.getElementById("site-header");
if (header) {
  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

// Accessible mobile navigation drawer
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
if (navToggle && siteNav) {
  const setMenuOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

// Active nav highlighting via IntersectionObserver
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.nav))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === id);
        });
      });
    },
    { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));
}

// Scroll reveal animation (respecting prefers-reduced-motion)
const revealItems = document.querySelectorAll(".reveal");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (prefersReduced || !("IntersectionObserver" in window)) {
  revealItems.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
}

// Skill category filter (dims non-matching rows smoothly without layout jump)
const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
const skillRows = document.querySelectorAll(".skill-row");
skillFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.skillFilter;
    skillFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    skillRows.forEach((row) => {
      const groups = (row.dataset.group || "").split(" ");
      const match = filter === "all" || groups.includes(filter);
      row.classList.toggle("is-dimmed", !match);
    });
  });
});

// Experience tab switcher
const expTabs = document.querySelectorAll("[data-exp-tab]");
expTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.expTab;
    expTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.getElementById("panel-overview").hidden = target !== "overview";
    document.getElementById("panel-pipeline").hidden = target !== "pipeline";
  });
});

// Project filter tabs
const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll(".project-spread");
projectFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.projectFilter;
    projectFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      card.hidden = !(filter === "all" || cats.includes(filter));
    });
  });
});

// Native <dialog> case-study modal (safe DOM text assignment)
const modal = document.getElementById("project-modal");
const modalKicker = document.getElementById("modal-kicker");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalBullets = document.getElementById("modal-bullets");
const modalArch = document.getElementById("modal-arch");
const modalStack = document.getElementById("modal-stack");
const modalLink = document.getElementById("modal-link");
const modalClose = document.getElementById("modal-close");
const modalDone = document.getElementById("modal-done");
let lastTrigger = null;

function openProjectModal(key, trigger) {
  const data = PROJECT_DETAILS[key];
  if (!data || !modal) return;
  lastTrigger = trigger || null;

  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;
  modalArch.textContent = data.arch;
  modalLink.href = data.link;

  modalBullets.replaceChildren(
    ...data.bullets.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    })
  );

  modalStack.replaceChildren(
    ...data.stack.map((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      return li;
    })
  );

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal, btn));
});

function closeProjectModal() {
  if (!modal) return;
  if (typeof modal.close === "function") {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
  if (lastTrigger) lastTrigger.focus();
}

if (modalClose) modalClose.addEventListener("click", closeProjectModal);
if (modalDone) modalDone.addEventListener("click", closeProjectModal);
if (modal) {
  modal.addEventListener("click", (event) => {
    const rect = modal.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) closeProjectModal();
  });
}

// Copy-to-clipboard email button with accessible feedback
const copyBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = "arunimamohan018@gmail.com";
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
      if (copyStatus) copyStatus.textContent = "Email address copied to clipboard.";
    } catch {
      copyBtn.textContent = email;
      if (copyStatus) copyStatus.textContent = "Copy manually: " + email;
    }
    window.setTimeout(() => {
      copyBtn.textContent = original;
    }, 2200);
  });
}

// Print view button
const printBtn = document.getElementById("print-btn");
if (printBtn) {
  printBtn.addEventListener("click", () => window.print());
}
