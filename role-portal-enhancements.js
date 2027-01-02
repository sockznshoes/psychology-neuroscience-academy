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
    ["START HERE", [
      ["dashboard", "Learning Overview"], ["curriculum", "Curriculum"],
      ["learning-intelligence", "The Secretary", "✦"]
    ]],
    ["STUDY TOOLS", [
      ["library", "Video Library"], ["flashcards", "Flashcard Studio"],
      ["examinations", "Practice & Assessment"], ["planner", "Study Planner"],
      ["analytics", "Learning Analytics"]
    ]],
    ["RESEARCH & DISCOVERY", [
      ["corcon-institute", "CorCon Institute"], ["research", "Research Laboratory"],
      ["statistics", "Statistics Laboratory"], ["academic-library", "Academic Library"],
      ["researchers", "Researcher Database"]
    ]],
    ["REFERENCE COLLECTIONS", [
      ["encyclopedia", "Psychology Encyclopedia"], ["case-studies", "Case Study Library"], ["neuroscience", "Neuroscience Center"],
    ]],
    ["REFERENCE COLLECTIONS", [
      ["encyclopedia", "Psychology Encyclopedia"], ["case-studies", "Case Study Library"], ["neuroscience", "Neuroscience Center"],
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

    learnerGroups.forEach(([heading, links], groupIndex) => {
      const group = create("details", "corcon-nav-group");
      if (groupIndex === 0) group.open = true;
      const toggle = create("summary", "corcon-nav-group-toggle", heading);
      group.append(toggle);

      links.forEach(([route, label, marker]) => {
        const link = create("a", "nav-link");
        link.href = "#" + route;
        const indexLabel = marker || String(number).padStart(2, "0");
        if (!marker) number += 1;
        const index = create("span", marker ? "corcon-nav-link-marker" : "", indexLabel);
        link.append(index, document.createTextNode(label));
        if (route === "learning-intelligence") {
          link.classList.add("corcon-ai-coach-nav-link");
          link.setAttribute("aria-label", "The Secretary");
        }
        group.append(link);
      });

      fragment.append(group);
    });

    fragment.append(create("div", "sidebar-heading", "ACCOUNT"));
    const settings = create("a", "nav-link");
    settings.href = "#settings";
    settings.append(create("span", "", "99"), document.createTextNode("Settings"));
    fragment.append(settings);
    nav.replaceChildren(fragment);

    const openCurrentGroup = () => {
      const route = (window.location.hash || "").replace(/^#/, "");
      if (!route) return;
      nav.querySelectorAll(".corcon-nav-group").forEach(group => {
        if ([...group.querySelectorAll("a.nav-link")].some(link => link.getAttribute("href") === "#" + route)) {
          group.open = true;
        }
      });
    };

    if (nav.dataset.corconGroupEventsReady !== "true") {
      nav.addEventListener("click", event => {
        const link = event.target.closest("a.nav-link");
        const group = link?.closest(".corcon-nav-group");
        if (group) group.open = true;
      });
      document.addEventListener("navigation:changed", openCurrentGroup);
      nav.dataset.corconGroupEventsReady = "true";
    }
    openCurrentGroup();
  }
  function disclosureSummary(title, description) {
    const summary = create("summary", "corcon-dashboard-disclosure-summary");
    summary.append(
      create("span", "", title),
      create("small", "", description)
    );
    return summary;
  }

  function compactDashboard(dashboard) {
    const functional = $(".dashboard-functional-area", dashboard);
    if (functional && functional.dataset.corconCalmLayout !== "true") {
      const sectionHeading = [...functional.children].find(node => node.classList?.contains("dashboard-section-heading"));
      const statistics = [...functional.children].find(node => node.classList?.contains("dashboard-statistics-grid") &&
        !node.classList.contains("dashboard-course-grid"));

      if (sectionHeading && statistics) {
        const disclosure = create("details", "corcon-dashboard-disclosure corcon-snapshot-disclosure");
        disclosure.append(
          disclosureSummary("Academic snapshot", "Study time, lessons, objectives and modules")
        );
        const content = create("div", "corcon-dashboard-disclosure-content");
        content.append(sectionHeading, statistics);
        disclosure.append(content);
        functional.insertBefore(disclosure, functional.firstChild);
      }

      const organization = $(".dashboard-organization-workspace", functional);
      const activityPanel = organization?.querySelector(".dashboard-workspace-grid > .dashboard-feature-panel:nth-child(2)");
      if (activityPanel && activityPanel.dataset.corconCalmLayout !== "true") {
        const heading = $(".dashboard-section-heading", activityPanel);
        const activity = $(".dashboard-activity-list", activityPanel);
        if (heading && activity) {
          const disclosure = create("details", "corcon-dashboard-disclosure corcon-activity-disclosure");
          disclosure.append(
            disclosureSummary("Recent activity", "A record of your latest study actions")
          );
          const content = create("div", "corcon-dashboard-disclosure-content");
          content.append(heading, activity);
          disclosure.append(content);
          activityPanel.replaceChildren(disclosure);
          activityPanel.dataset.corconCalmLayout = "true";
        }
      }
      functional.dataset.corconCalmLayout = "true";
    }

    const overview = $(".dashboard-learning-overview", dashboard);
    if (overview && overview.dataset.corconCalmObserver !== "true") {
      const compactCourseShelf = () => {
        const shelf = $(".dashboard-course-shelf", overview);
        if (!shelf || shelf.dataset.corconCalmLayout === "true") return;
        const content = create("div", "corcon-dashboard-disclosure-content");
        while (shelf.firstChild) content.append(shelf.firstChild);
        const disclosure = create("details", "corcon-dashboard-disclosure corcon-course-disclosure");
        const count = $(".dashboard-course-grid", content)?.children.length || 0;
        disclosure.append(
          disclosureSummary("Browse all courses", count + " courses in your catalogue"),
          content
        );
        shelf.append(disclosure);
        shelf.dataset.corconCalmLayout = "true";
      };

      const observer = new MutationObserver(compactCourseShelf);
      observer.observe(overview, { childList: true });
      overview.dataset.corconCalmObserver = "true";
      compactCourseShelf();
    }
  }

  function learnerDashboard() {
    const dashboard = $("#dashboard");
    if (!dashboard) return;

    const welcome = $(".corcon-welcome-band", dashboard);
    if (welcome && welcome.dataset.corconLearningHero !== "true") {
      welcome.classList.add("corcon-learning-hero");
      const copy = $(".corcon-welcome-copy", welcome);
      const eyebrow = copy && $(".eyebrow", copy);
      const heading = copy && $("h1", copy);
      const description = copy && $("p:last-child", copy);
      if (eyebrow) eyebrow.textContent = "LEARNING OVERVIEW · INDEPENDENT SCHOLARSHIP";
      if (heading) heading.textContent = "Learning Overview";
      if (description) description.textContent = "Your courses, progress, and next steps in one place. Continue a lesson, explore a new subject, or strengthen what you have already learned.";
      const asideTitle = $(".corcon-welcome-aside strong", welcome);
      const asideCopy = $(".corcon-welcome-aside span", welcome);
      if (asideTitle) asideTitle.textContent = "A CLEAR VIEW OF YOUR ACADEMIC PATH";
      if (asideCopy) asideCopy.textContent = "Your learning space connects structured courses, active practice, research, and the ideas you collect along the way.";
      welcome.dataset.corconLearningHero = "true";
    }

    let overviewShell = $(".corcon-learning-overview-shell", dashboard);
    const overview = $(".dashboard-learning-overview", dashboard);
    if (overview && overview.dataset.corconLearningOverviewReady !== "true") {
      overviewShell = create("section", "corcon-learning-overview-shell");
      overviewShell.setAttribute("aria-labelledby", "corcon-learning-overview-title");
      const heading = create("header", "corcon-learning-overview-heading");
      heading.append(
        create("p", "eyebrow", "YOUR ACADEMIC PATH"),
        create("h2", "", "Course progress & next steps"),
        create("p", "", "Pick up where you left off, see how each course is progressing, and use review suggestions to guide what comes next.")
      );
      $("h2", heading).id = "corcon-learning-overview-title";
      overviewShell.append(heading, overview);
      overview.dataset.corconLearningOverviewReady = "true";

      if (welcome) welcome.insertAdjacentElement("afterend", overviewShell);
      else dashboard.prepend(overviewShell);
    }

    const functional = $(".dashboard-functional-area", dashboard);
    if (overviewShell && functional && functional.parentElement === dashboard) {
      overviewShell.insertAdjacentElement("afterend", functional);
    }

    const signature = $("#corcon-signature-entry", dashboard);
    const routeExplorer = $("#corcon-route-explorer", dashboard);
    const quickDestinations = $(".corcon-quick-destinations", dashboard);
    let explore = $(".dashboard-explore-section", dashboard);

    if (!explore && (signature || routeExplorer || quickDestinations)) {
      explore = create("section", "dashboard-explore-section");
      explore.setAttribute("aria-labelledby", "dashboard-explore-heading");
      const heading = create("header", "dashboard-explore-heading");
      heading.append(
        create("p", "eyebrow", "EXPLORE CORCON"),
        create("h2", "", "A wider field of inquiry"),
        create("p", "", "When you are ready to look beyond today's work, explore the academy's research approach, pathways, and specialist departments.")
      );
      $("h2", heading).id = "dashboard-explore-heading";
      explore.append(heading);
    }

    if (explore) {
      [signature, routeExplorer, quickDestinations].forEach(node => {
        if (node && node.parentElement !== explore) explore.append(node);
      });
      if (functional && functional.parentElement === dashboard) {
        functional.insertAdjacentElement("afterend", explore);
      } else if (overviewShell && overviewShell.parentElement === dashboard) {
        overviewShell.insertAdjacentElement("afterend", explore);
      } else if (explore.parentElement !== dashboard) {
        dashboard.append(explore);
      }
    }

    compactDashboard(dashboard);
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
    document.querySelectorAll(".dashboard-card, .dashboard-stat-card, .dashboard-feature-panel, .dashboard-course-card, .corcon-learning-overview-shell, .corcon-role-action").forEach((card, index) => {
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
  document.addEventListener("corcon:dashboard-ready", () => {
    if (account()?.isIndividualLearner?.()) learnerDashboard();
  });
  document.addEventListener("navigation:changed", () => {
    window.requestAnimationFrame(enhanceCards);
  });
})();
