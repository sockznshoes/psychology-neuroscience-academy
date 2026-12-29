"use strict";

/*
 * CORCON ROLE EXPERIENCE
 * Distinct interfaces for classroom students, teachers, and developers.
 * Presentation and navigation only. Authorization remains enforced by
 * the existing authenticated application and Supabase policies.
 */
(() => {
  const account = () => window.CorConAccount;
  const role = () => account()?.getRole?.() || "unauthenticated";
  const $ = (selector, root = document) => root.querySelector(selector);

  const teacherDestinations = [
    ["classrooms", "My Classrooms", "Organize courses and manage classroom access."],
    ["roster", "Student Rosters", "Review enrollment and classroom membership."],
    ["assignments", "Assignments & Submissions", "Publish work and review student submissions."],
    ["grading", "Grading & Gradebook", "Evaluate student work and return feedback."],
    ["overview", "Classroom Analytics", "Monitor classroom-level progress and completion."],
    ["students", "Student Analytics", "Review individual student assignment activity."],
    ["lessons", "Lesson Studio", "Prepare and publish learning materials."],
    ["announcements", "Announcements", "Share classroom updates and reminders."],
    ["discussions", "Academic Discussions", "Create prompts and guide class discussion."]
  ];

  const teacherResources = [
    ["curriculum", "Curriculum"],
    ["library", "Learning Library"],
    ["encyclopedia", "Psychology Encyclopedia"],
    ["neuroscience", "Neuroscience Center"],
    ["brain-atlas", "Interactive Brain Atlas"],
    ["research", "Research Laboratory"],
    ["corcon-institute", "CorCon Institute"],
    ["statistics", "Statistics Laboratory"],
    ["academic-library", "Academic Library"],
    ["researchers", "Researcher Database"],
    ["case-studies", "Case Study Library"],
    ["concept-maps", "Concept Maps"],
    ["knowledge-base", "Knowledge Base"],
    ["notebook", "Academic Notebook"],
    ["research-pathway", "Research Pathway"],
    ["project-studio", "Research Project Studio"],
    ["fieldnotes", "Research Fieldnotes"],
    ["journal-center", "Journal & Publications"],
    ["researcher-profile", "Researcher Profile"],
    ["neuroscience-explorer", "Interactive Neuroscience Explorer"]
  ];

  function setHeader(label) {
    const status = $(".header-status");
    if (!status) return;
    status.replaceChildren();
    const dot = document.createElement("span");
    dot.className = "status-indicator";
    status.append(dot, document.createTextNode(label));
  }

  function makeHeading(label) {
    const heading = document.createElement("div");
    heading.className = "sidebar-heading";
    heading.textContent = label;
    return heading;
  }

  function makeLink(href, label, number, id = "") {
    let link = $('a[href="' + href + '"]');
    if (!link) link = document.createElement("a");
    link.className = "nav-link";
    link.href = href;
    if (id) link.id = id;
    link.replaceChildren();
    const index = document.createElement("span");
    index.textContent = number;
    link.append(index, document.createTextNode(label));
    link.hidden = false;
    return link;
  }

  function rebuildTeacherNavigation() {
    const nav = $(".sidebar-navigation");
    if (!nav) return;
    const fragment = document.createDocumentFragment();
    fragment.append(makeHeading("TEACHING WORKSPACE"));
    fragment.append(makeLink("#teacher-dashboard", "Teacher Workspace", "01", "corcon-teacher-dashboard-nav"));
    fragment.append(makeHeading("CLASSROOM OPERATIONS"));
    teacherDestinations.forEach((item, index) => {
      const link = makeLink("#teacher-" + ({
        classrooms: "classrooms", roster: "rosters", assignments: "assignments",
        grading: "grading", overview: "classroom-analytics", students: "student-analytics",
        lessons: "lessons", announcements: "announcements", discussions: "discussions"
      }[item[0]]), item[1], String(index + 2).padStart(2, "0"), "corcon-teacher-nav-" + item[0]);
      link.dataset.teacherDestination = item[0];
      fragment.append(link);
    });
    fragment.append(makeHeading("ACADEMIC RESOURCES"));
    teacherResources.forEach((item, index) => {
      fragment.append(makeLink("#" + item[0], item[1], String(index + 11).padStart(2, "0")));
    });
    fragment.append(makeHeading("ACCOUNT"));
    fragment.append(makeLink("#settings", "Settings", "99"));
    nav.replaceChildren(fragment);

    nav.addEventListener("click", async event => {
      const link = event.target instanceof Element
        ? event.target.closest("a[data-teacher-destination]")
        : null;
      if (!link || !nav.contains(link)) return;
      event.preventDefault();
      const destination = link.dataset.teacherDestination;
      const route = link.getAttribute("href").slice(1);
      if (typeof Router === "undefined" || !Router.navigate(route)) return;
      const hub = window.CorConTeacherClassrooms;
      if (hub?.navigateTo) {
        link.setAttribute("aria-busy", "true");
        try { await hub.navigateTo(destination); }
        catch (error) { link.title = "Unable to open this area: " + String(error?.message || error); }
        finally { link.removeAttribute("aria-busy"); }
      }
    });
  }

  function teacherDashboard() {
    const section = $("#teacher-dashboard");
    if (!section) return;
    section.innerHTML = `
      <header class="corcon-role-hero corcon-role-hero--teacher">
        <div class="corcon-role-hero-copy">
          <p class="eyebrow corcon-role-brandline"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span>EDUCATOR PORTAL</span></p>
          <p class="corcon-role-kicker">TEACHING & CLASSROOM LEADERSHIP</p>
          <h1>Your teaching workspace.</h1>
          <p>Plan instruction, guide discussion, review student work, and understand how your classrooms are progressing. Your workspace is organized around teaching, not personal study tracking.</p>
        </div>
        <div class="corcon-role-seal" aria-hidden="true"><span>CC</span><small>EDUCATOR</small></div>
      </header>

      <section class="corcon-role-section">
        <div class="corcon-role-section-heading">
          <div><p class="eyebrow">YOUR DAILY WORKFLOW</p><h2>Teaching, in one place</h2></div>
          <p>Move from course setup to instruction, assessment, and feedback without searching through learner tools.</p>
        </div>
        <div class="corcon-role-action-grid">
          <a class="corcon-role-action corcon-role-action--featured" href="#teacher-classrooms" data-teacher-destination="classrooms">
            <span class="corcon-role-action-number">01 / ORGANIZE</span><h3>My Classrooms</h3><p>Create and manage classes, enrollment, and classroom details.</p><span class="corcon-role-action-link">Manage classrooms ↗</span>
          </a>
          <a class="corcon-role-action" href="#teacher-lessons" data-teacher-destination="lessons">
            <span class="corcon-role-action-number">02 / DESIGN</span><h3>Lesson Studio</h3><p>Prepare learning materials and publish them to a classroom.</p><span class="corcon-role-action-link">Build a lesson ↗</span>
          </a>
          <a class="corcon-role-action" href="#teacher-assignments" data-teacher-destination="assignments">
            <span class="corcon-role-action-number">03 / ASSIGN</span><h3>Assignments</h3><p>Publish activities and follow student submissions.</p><span class="corcon-role-action-link">Open assignments ↗</span>
          </a>
          <a class="corcon-role-action" href="#teacher-grading" data-teacher-destination="grading">
            <span class="corcon-role-action-number">04 / RESPOND</span><h3>Grading & Feedback</h3><p>Review work, record grades, and return useful feedback.</p><span class="corcon-role-action-link">Open gradebook ↗</span>
          </a>
          <a class="corcon-role-action" href="#teacher-classroom-analytics" data-teacher-destination="overview">
            <span class="corcon-role-action-number">05 / UNDERSTAND</span><h3>Classroom Analytics</h3><p>See classroom participation and assignment completion.</p><span class="corcon-role-action-link">View class insights ↗</span>
          </a>
          <a class="corcon-role-action" href="#teacher-discussions" data-teacher-destination="discussions">
            <span class="corcon-role-action-number">06 / CONNECT</span><h3>Academic Discussions</h3><p>Open thoughtful discussions and support student inquiry.</p><span class="corcon-role-action-link">Open discussions ↗</span>
          </a>
        </div>
      </section>

      <section class="corcon-role-note">
        <div><p class="eyebrow">THE CORCON TEACHING APPROACH</p><h2>Teach beyond the answer.</h2><p>CorCon's academic resources remain available when you are preparing lessons, exploring a concept, or building a research-informed classroom activity.</p></div>
        <a href="#corcon-institute">Explore the CorCon Inquiry Cycle ↗</a>
      </section>`;
  }

  function rebuildDeveloperNavigation() {
    const nav = $(".sidebar-navigation");
    if (!nav) return;
    const fragment = document.createDocumentFragment();
    fragment.append(makeHeading("PLATFORM CONTROL"));
    fragment.append(makeLink("#developer-dashboard", "Developer Control Center", "01", "developer-dashboard-nav"));
    fragment.append(makeLink("#settings", "Platform Settings", "02"));
    fragment.append(makeHeading("ACADEMY CONTENT"));
    [
      ["curriculum", "Curriculum"],
      ["library", "Learning Library"],
      ["academic-library", "Academic Library"],
      ["corcon-institute", "CorCon Institute"],
      ["research", "Research Laboratory"],
      ["statistics", "Statistics Laboratory"],
      ["encyclopedia", "Psychology Encyclopedia"],
      ["neuroscience", "Neuroscience Center"],
      ["brain-atlas", "Interactive Brain Atlas"],
      ["researchers", "Researcher Database"],
      ["case-studies", "Case Study Library"],
      ["knowledge-base", "Knowledge Base"],
      ["research-pathway", "Research Pathway"],
      ["project-studio", "Research Project Studio"],
      ["fieldnotes", "Research Fieldnotes"],
      ["journal-center", "Journal & Publications"],
      ["researcher-profile", "Researcher Profile"],
      ["neuroscience-explorer", "Interactive Neuroscience Explorer"]
    ].forEach((item, index) => fragment.append(makeLink("#" + item[0], item[1], String(index + 3).padStart(2, "0"))));
    nav.replaceChildren(fragment);
  }

  function developerLanding() {
    const section = $("#dashboard");
    if (!section) return;
    section.innerHTML = `
      <header class="corcon-role-hero corcon-role-hero--developer">
        <div class="corcon-role-hero-copy">
          <p class="eyebrow corcon-role-brandline"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span>RESTRICTED ADMINISTRATION</span></p>
          <p class="corcon-role-kicker">PLATFORM OPERATIONS</p>
          <h1>CorCon Control Center.</h1>
          <p>Maintain the academy, oversee account access, review teacher applications, and monitor the platform's academic infrastructure.</p>
          <a class="corcon-role-primary-link" href="#developer-dashboard">Open developer administration ↗</a>
        </div>
        <div class="corcon-role-seal corcon-role-seal--developer" aria-hidden="true"><span>CC</span><small>CONTROL</small></div>
      </header>
      <section class="corcon-role-section">
        <div class="corcon-role-section-heading"><div><p class="eyebrow">PLATFORM RESPONSIBILITIES</p><h2>Administration, not coursework</h2></div><p>This account is organized around platform stewardship. Learner timers, practice exams, and personal study goals are intentionally excluded.</p></div>
        <div class="corcon-role-action-grid corcon-role-action-grid--developer">
          <a class="corcon-role-action corcon-role-action--featured" href="#developer-dashboard"><span class="corcon-role-action-number">01 / GOVERN</span><h3>Account & Role Management</h3><p>Review accounts and manage access through protected administration tools.</p><span class="corcon-role-action-link">Open control center ↗</span></a>
          <a class="corcon-role-action" href="#developer-dashboard"><span class="corcon-role-action-number">02 / REVIEW</span><h3>Teacher Applications</h3><p>Review applications and approve eligible educator access.</p><span class="corcon-role-action-link">Review applications ↗</span></a>
          <a class="corcon-role-action" href="#academic-library"><span class="corcon-role-action-number">03 / MAINTAIN</span><h3>Academic Resources</h3><p>Inspect the academy's reference and research environment.</p><span class="corcon-role-action-link">Explore resources ↗</span></a>
        </div>
      </section>`;
  }

  function setupStudent() {
    document.body.dataset.corconRole = "student";
    document.body.dataset.corconPortal = "classroom";
    document.body.classList.add("corcon-student-experience");
    setHeader("STUDENT LEARNING PORTAL");
    const nav = $(".sidebar-navigation");
    if (nav) {
      nav.querySelectorAll("a").forEach(link => { link.hidden = link.getAttribute("href") !== "#dashboard"; });
      nav.querySelectorAll(".sidebar-heading").forEach(item => { item.hidden = true; });
    }
    const dashboard = $("#dashboard");
    dashboard?.classList.add("corcon-student-dashboard");
    if (dashboard && !$(".corcon-role-hero--student", dashboard)) {
      const eyebrow = $(".eyebrow", dashboard);
      const heading = $("h1", dashboard);
      const description = $(".welcome-description", dashboard);
      const hero = document.createElement("header");
      hero.className = "corcon-role-hero corcon-role-hero--student";
      const copy = document.createElement("div");
      copy.className = "corcon-role-hero-copy";
      if (eyebrow) copy.append(eyebrow);
      const kicker = document.createElement("p");
      kicker.className = "corcon-role-kicker";
      kicker.textContent = "YOUR CLASSROOM, YOUR NEXT STEP";
      copy.append(kicker);
      if (heading) copy.append(heading);
      if (description) copy.append(description);
      const seal = document.createElement("div");
      seal.className = "corcon-role-seal";
      seal.setAttribute("aria-hidden", "true");
      seal.innerHTML = "<span>CC</span><small>STUDENT</small>";
      hero.append(copy, seal);
      dashboard.prepend(hero);
    }
  }

  function setupTeacher() {
    document.body.dataset.corconRole = "teacher";
    document.body.classList.add("corcon-teacher-experience");
    setHeader("EDUCATOR WORKSPACE");
    rebuildTeacherNavigation();
    teacherDashboard();
    const requested = window.location.hash.slice(1);
    const validTeacherRoutes = new Set([...teacherDestinations.map(item => ({
      classrooms: "teacher-classrooms", roster: "teacher-rosters", assignments: "teacher-assignments",
      grading: "teacher-grading", overview: "teacher-classroom-analytics", students: "teacher-student-analytics",
      lessons: "teacher-lessons", announcements: "teacher-announcements", discussions: "teacher-discussions"
    }[item[0]])), ...teacherResources.map(item => item[0])]);
    if (!requested || requested === "dashboard" || requested === "teacher-dashboard" || !validTeacherRoutes.has(requested)) {
      if (typeof Router !== "undefined") Router.navigate("teacher-dashboard");
    }
  }

  function setupDeveloper() {
    document.body.dataset.corconRole = "developer";
    document.body.classList.add("corcon-developer-experience");
    setHeader("PLATFORM CONTROL CENTER");
    rebuildDeveloperNavigation();
    developerLanding();
    const requested = window.location.hash.slice(1);
    const allowed = new Set(["developer-dashboard", "settings", "curriculum", "library", "academic-library", "corcon-institute", "research", "statistics", "encyclopedia", "neuroscience", "brain-atlas", "researchers", "case-studies", "knowledge-base", "research-pathway", "project-studio", "fieldnotes", "journal-center", "researcher-profile", "neuroscience-explorer"]);
    if (!allowed.has(requested) && typeof Router !== "undefined") Router.navigate("developer-dashboard");
  }

  function applyExperience() {
    if (!account()) return;
    const currentRole = role();
    if (currentRole === "student" && account()?.isClassroomStudent?.()) setupStudent();
    else if (currentRole === "teacher") setupTeacher();
    else if (currentRole === "developer") setupDeveloper();
  }

  document.addEventListener("corcon:academy-ready", () => {
    if (role() === "teacher" || role() === "developer") applyExperience();
  }, { once: true });

  document.addEventListener("corcon:portal-ready", () => {
    if (role() === "student") applyExperience();
  }, { once: true });
})();
