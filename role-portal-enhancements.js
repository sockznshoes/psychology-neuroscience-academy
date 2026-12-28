"use strict";

/*
 * CORCON ROLE PORTAL ENHANCEMENTS
 * Adds a differentiated independent-learner experience and shared
 * interaction polish to the established student, teacher, and developer
 * portals. This is presentation/navigation only; Supabase remains the
 * authorization boundary.
 */
(() => {
  const account = () => window.CorConAccount;
  const $ = (selector, root = document) => root.querySelector(selector);
  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const learnerGroups = [
    ["YOUR LEARNING", [
      ["dashboard", "Learning Overview"], ["curriculum", "Curriculum"],
      ["library", "Video Library"], ["flashcards", "Flashcard Studio"],
      ["examinations", "Practice & Assessment"], ["planner", "Study Planner"],
      ["analytics", "Learning Analytics"]
    ]],
    ["RESEARCH & DISCOVERY", [
      ["corcon-institute", "CorCon Institute"], ["research", "Research Laboratory"],
      ["statistics", "Statistics Laboratory"], ["academic-library", "Academic Library"],
      ["researchers", "Researcher Database"], ["case-studies", "Case Study Library"]
    ]],
    ["REFERENCE COLLECTIONS", [
      ["encyclopedia", "Psychology Encyclopedia"], ["neuroscience", "Neuroscience Center"],
      ["brain-atlas", "Interactive Brain Atlas"], ["concept-maps", "Concept Maps"],
      ["knowledge-base", "Knowledge Base"], ["notebook", "Academic Notebook"],
      ["portfolio", "Academic Portfolio"]
    ]]
  ];

  function setHeader(label) {
    const status = $(".header-status");
    if (!status) return;
    status.replaceChildren();
    const dot = create("span", "status-indicator");
    status.append(dot, document.createTextNode(label));
  }

  function buildLearnerNavigation() {
    const nav = $(".sidebar-navigation");
    if (!nav) return;
    const fragment = document.createDocumentFragment();
    let number = 1;
    learnerGroups.forEach(([heading, links]) => {
      fragment.append(create("div", "sidebar-heading", heading));
      links.forEach(([route, label]) => {
        const link = create("a", "nav-link");
        link.href = "#" + route;
        const index = create("span", "", String(number++).padStart(2, "0"));
        link.append(index, document.createTextNode(label));
        fragment.append(link);
      });
    });
    fragment.append(create("div", "sidebar-heading", "ACCOUNT"));
    const settings = create("a", "nav-link");
    settings.href = "#settings";
    settings.append(create("span", "", "99"), document.createTextNode("Settings"));
    fragment.append(settings);
    nav.replaceChildren(fragment);
  }

  function learnerDashboard() {
    const dashboard = $("#dashboard");
    if (!dashboard || $(".corcon-role-hero--individual", dashboard)) return;
    const hero = create("header", "corcon-role-hero corcon-role-hero--individual");
    const copy = create("div", "corcon-role-hero-copy");
    copy.append(
      create("p", "corcon-role-kicker", "INDEPENDENT SCHOLARSHIP · SELF-DIRECTED LEARNING"),
      create("h1", "", "Your research journey, on your terms."),
      create("p", "", "Build a personal path through psychology and neuroscience. Explore the curriculum, develop research skills, and connect evidence across disciplines at your own pace.")
    );
    const seal = create("div", "corcon-role-seal corcon-role-seal--individual");
    seal.setAttribute("aria-hidden", "true");
    seal.append(create("span", "", "CC"), create("small", "", "SCHOLAR"));
    hero.append(copy, seal);
    dashboard.prepend(hero);

    const intro = $(".section-introduction", dashboard);
    if (intro) {
      const p = $("p:last-child", intro);
      if (p) p.textContent = "Your independent academic workspace brings together structured learning, research tools, scholarly references, and personal academic planning. Choose a direction and build your own evidence trail.";
    }
  }

  function addRoleIdentity(role) {
    const header = $(".app-header");
    if (!header || $(".corcon-account-identity", header)) return;
    const user = account()?.getUser?.() || {};
    const identity = create("div", "corcon-account-identity");
    identity.append(
      create("span", "corcon-account-identity-label",
        role === "teacher" ? "EDUCATOR" : role === "developer" ? "PLATFORM ADMIN" :
        account()?.isClassroomStudent?.() ? "CLASSROOM STUDENT" : "INDEPENDENT LEARNER"),
      create("strong", "", user.display_name || "CorCon member")
    );
    header.append(identity);
  }

  function enhanceCards() {
    document.querySelectorAll(".dashboard-card, .dashboard-stat-card, .dashboard-feature-panel, .corcon-role-action").forEach((card, index) => {
      if (card.dataset.corconMotionReady) return;
      card.dataset.corconMotionReady = "true";
      card.style.setProperty("--corcon-stagger", Math.min(index % 8, 7) * 45 + "ms");
    });
  }

  function apply() {
    const a = account();
    if (!a) return;
    const role = a.getRole?.();
    if (role === "student" && a.isIndividualLearner?.()) {
      document.body.dataset.corconRole = "individual";
      document.body.dataset.corconPortal = "individual";
      document.body.classList.add("corcon-individual-experience");
      setHeader("INDEPENDENT SCHOLAR PORTAL");
      buildLearnerNavigation();
      learnerDashboard();
      addRoleIdentity("individual");
    } else if (role === "student" && a.isClassroomStudent?.()) {
      document.body.dataset.corconRole = "student";
      document.body.dataset.corconPortal = "classroom";
      document.body.classList.add("corcon-classroom-experience");
      setHeader("CLASSROOM LEARNING PORTAL");
      addRoleIdentity("student");
    } else if (role === "teacher") {
      addRoleIdentity("teacher");
    } else if (role === "developer") {
      addRoleIdentity("developer");
    }
    enhanceCards();
  }

  document.addEventListener("corcon:academy-ready", apply);
  document.addEventListener("corcon:portal-ready", apply);
  document.addEventListener("navigation:changed", () => {
    window.requestAnimationFrame(enhanceCards);
  });
})();
