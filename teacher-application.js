"use strict";

(() => {
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function renderStudentApplication() {
    const account = window.CorConAccount;
    if (!account || account.getRole?.() !== "student") return;
    const root = document.getElementById("settings-app");
    if (!root || document.getElementById("corcon-teacher-application")) return;

    const panel = document.createElement("section");
    panel.id = "corcon-teacher-application";
    panel.className = "corcon-teacher-application";
    panel.innerHTML = `
      <div class="corcon-teacher-application-heading">
        <p class="corcon-teacher-application-eyebrow">ACADEMY ACCESS</p>
        <h2>Apply for a Teacher Account</h2>
        <p>Teacher access is reviewed by a CorCon Developer. An application does not automatically grant teaching permissions.</p>
      </div>
      <div class="corcon-teacher-application-status" id="corcon-teacher-application-status" role="status">Checking your application status…</div>
      <form id="corcon-teacher-application-form" class="corcon-teacher-application-form" hidden>
        <label for="corcon-teacher-display-name">Professional name</label>
        <input id="corcon-teacher-display-name" name="display_name" type="text" required minlength="2" maxlength="120" autocomplete="name">
        <label for="corcon-teacher-institution">School or institution</label>
        <input id="corcon-teacher-institution" name="institution" type="text" maxlength="180" placeholder="Optional">
        <label for="corcon-teacher-subjects">Subject areas</label>
        <input id="corcon-teacher-subjects" name="subject_areas" type="text" maxlength="500" placeholder="Psychology, neuroscience, research methods">
        <label for="corcon-teacher-note">Teaching background and reason for requesting access</label>
        <textarea id="corcon-teacher-note" name="application_note" rows="4" maxlength="3000" placeholder="Briefly describe the classes or subjects you would like to teach."></textarea>
        <button type="submit" class="corcon-teacher-application-submit">Submit teacher application</button>
      </form>`;

    root.append(panel);
    const status = panel.querySelector("#corcon-teacher-application-status");
    const form = panel.querySelector("#corcon-teacher-application-form");

    const showStatus = (message, kind = "info") => {
      status.textContent = message;
      status.dataset.kind = kind;
    };

    async function loadStatus() {
      try {
        const result = await account.adminRequest("get_my_teacher_application");
        const application = result.application;
        if (!application) {
          showStatus("You have not submitted a teacher application.", "info");
          form.hidden = false;
          return;
        }
        form.hidden = true;
        const date = application.created_at
          ? new Date(application.created_at).toLocaleDateString()
          : "recently";
        if (application.status === "pending") {
          showStatus("Your application is pending Developer review. Submitted " + date + ".", "pending");
        } else if (application.status === "approved") {
          showStatus("Your teacher application was approved. Sign out and sign back in to refresh your account permissions.", "success");
        } else {
          showStatus("Your previous application was not approved. You may revise your details and submit a new application.", "error");
          form.hidden = false;
        }
      } catch (error) {
        showStatus(error.message + " Teacher applications become available after the Supabase account migration and Edge Function are deployed.", "error");
      }
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();
      const submit = form.querySelector('[type="submit"]');
      const values = new FormData(form);
      const subjectAreas = String(values.get("subject_areas") || "")
        .split(",").map(value => value.trim()).filter(Boolean).slice(0, 12);
      submit.disabled = true;
      submit.textContent = "Submitting…";
      showStatus("Submitting your application…");
      try {
        await account.adminRequest("submit_teacher_application", {
          display_name: String(values.get("display_name") || "").trim(),
          institution: String(values.get("institution") || "").trim(),
          subject_areas: subjectAreas,
          application_note: String(values.get("application_note") || "").trim()
        });
        showStatus("Your application was submitted for Developer review.", "success");
        form.reset();
        await loadStatus();
      } catch (error) {
        showStatus(error.message, "error");
      } finally {
        submit.disabled = false;
        submit.textContent = "Submit teacher application";
      }
    });

    loadStatus();
  }

  const teacherStyles = `
    .corcon-teacher-workspace{display:grid;gap:14px;margin-top:14px}
    .corcon-teacher-hero{padding:18px 20px;background:var(--color-surface);border:1px solid var(--color-border);border-left:3px solid var(--corcon-gold,#a9824c);border-radius:9px}
    .corcon-teacher-kicker{margin:0 0 5px;color:var(--color-primary);font:700 8px/1.5 var(--font-interface,system-ui);letter-spacing:.15em}
    .corcon-teacher-hero h2{margin:0;color:var(--color-heading);font:700 clamp(19px,2.4vw,25px)/1.25 var(--font-heading,Georgia,serif)}
    .corcon-teacher-hero p:last-child{max-width:760px;margin:7px 0 0;color:var(--color-text-secondary);font:11px/1.65 var(--font-interface,system-ui)}
    .corcon-teacher-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    .corcon-teacher-card{display:flex;min-width:0;flex-direction:column;align-items:flex-start;padding:13px 14px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:8px}
    .corcon-teacher-card .corcon-teacher-status{color:var(--color-primary)}
    .corcon-teacher-card-label{margin:0 0 5px;color:var(--color-primary);font:700 8px/1.5 var(--font-interface,system-ui);letter-spacing:.08em;text-transform:uppercase}
    .corcon-teacher-card h3{margin:0;color:var(--color-heading);font:700 15px/1.35 var(--font-heading,Georgia,serif)}
    .corcon-teacher-card p:last-of-type{margin:5px 0 0;color:var(--color-text-secondary);font:10px/1.55 var(--font-interface,system-ui)}
    .corcon-teacher-status{display:inline-flex;align-items:center;justify-content:center;margin-top:10px;padding:5px 10px;border:1px solid var(--color-border-dark,var(--color-border));border-radius:999px;background:transparent;color:var(--color-primary);font:700 8px/1.4 var(--font-interface,system-ui);letter-spacing:.05em;text-transform:uppercase;cursor:pointer;text-decoration:none;transition:transform 160ms ease,background-color 160ms ease,border-color 160ms ease,box-shadow 160ms ease}
    .corcon-teacher-open-button:hover,.corcon-teacher-open-button:focus-visible{transform:scale(1.12);background:var(--color-surface-secondary,var(--color-surface));border-color:var(--corcon-gold,#a9824c);box-shadow:0 4px 12px rgba(41,35,31,.14);outline:2px solid var(--corcon-gold,#a9824c);outline-offset:2px;position:relative;z-index:2}
    .corcon-teacher-open-button:active{transform:scale(1.05)}
    .corcon-teacher-return{display:inline-flex;margin:0 0 14px;color:var(--color-primary);font:700 10px/1.5 var(--font-interface,system-ui);text-decoration:none}
    .corcon-teacher-return:hover{text-decoration:underline}
    @media(max-width:900px){.corcon-teacher-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:560px){.corcon-teacher-grid{grid-template-columns:1fr}.corcon-teacher-hero{padding:15px}}
  `;

  function configureTeacherNavigation(nav) {
    const learnerOnlyRoutes = new Set([
      "#dashboard",
      "#flashcards",
      "#examinations",
      "#planner",
      "#analytics"
    ]);

    nav.querySelectorAll("a.nav-link").forEach(item => {
      if (learnerOnlyRoutes.has(item.getAttribute("href"))) item.hidden = true;
    });

    // Hide section labels that no longer have any visible links beneath them.
    nav.querySelectorAll(".sidebar-heading").forEach(heading => {
      let sibling = heading.nextElementSibling;
      let hasVisibleLink = false;
      while (sibling && !sibling.classList.contains("sidebar-heading")) {
        if (sibling.matches("a.nav-link") && !sibling.hidden) hasVisibleLink = true;
        sibling = sibling.nextElementSibling;
      }
      heading.hidden = !hasVisibleLink;
    });
  }

  function renderTeacherWorkspace() {
    const account = window.CorConAccount;
    if (!account || account.getRole?.() !== "teacher") return;

    const main = document.getElementById("main-content");
    const nav = document.querySelector(".sidebar-navigation");
    if (!main || !nav) return;

    if (!document.getElementById("corcon-teacher-workspace-styles")) {
      const style = document.createElement("style");
      style.id = "corcon-teacher-workspace-styles";
      style.textContent = teacherStyles;
      document.head.append(style);
    }

    let link = document.getElementById("corcon-teacher-dashboard-nav");
    if (!link) {
      link = document.createElement("a");
      link.id = "corcon-teacher-dashboard-nav";
      link.className = "nav-link";
      link.href = "#teacher-dashboard";
      link.innerHTML = "<span>01</span> Teacher Workspace";
    }
    nav.insertBefore(link, nav.firstChild);
    configureTeacherNavigation(nav);

    let section = document.getElementById("teacher-dashboard");
    if (!section) {
      section = document.createElement("section");
      section.id = "teacher-dashboard";
      section.className = "page-section";
      section.hidden = true;
      section.innerHTML = `
        <p class="eyebrow">TEACHING & CLASSROOM MANAGEMENT</p>
        <h1>Teacher Workspace</h1>
        <p>Your central space for classrooms, instruction, student work, and academic progress.</p>
        <div class="corcon-teacher-workspace">
          <section class="corcon-teacher-hero">
            <p class="corcon-teacher-kicker corcon-role-brandline"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span>EDUCATOR PORTAL</span></p>
            <h2>Welcome to your teaching workspace.</h2>
            <p>Your classrooms, enrollment, assignments, submissions, and grading are gathered here. Shared academy research and reference resources remain available in the navigation.</p>
          </section>
          <div class="corcon-teacher-grid">
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">01 · Classroom management</p><h3>My Classrooms</h3><p>Create courses, set classroom details, and manage active or archived classes.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-classrooms" data-teacher-destination="classrooms">Open classrooms →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">02 · Student access</p><h3>Student Rosters</h3><p>Open a classroom and review its enrolled students.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-rosters" data-teacher-destination="roster">Open student rosters →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">03 · Teaching & assessment</p><h3>Assignments & Submissions</h3><p>Publish assignments and review student responses.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-assignments" data-teacher-destination="assignments">Open assignments →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">04 · Evaluation</p><h3>Grading & Gradebook</h3><p>Score submitted work and return individual feedback.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-grading" data-teacher-destination="grading">Open grading →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">05 · Learning insights</p><h3>Classroom Analytics</h3><p>Review enrollment, assignment completion, submissions, and class progress.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-classroom-analytics" data-teacher-destination="overview">Open classroom analytics →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">06 · Individual progress</p><h3>Student Analytics</h3><p>Review each enrolled student's recorded assignment activity and grades.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-student-analytics" data-teacher-destination="students">Open student analytics →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">07 · Instruction</p><h3>Lesson Studio</h3><p>Create, save, and publish lessons to a selected classroom.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-lessons" data-teacher-destination="lessons">Open Lesson Studio →</a></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">08 · Communication</p><h3>Announcements</h3><p>Publish classroom updates and reminders for enrolled students.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-announcements" data-teacher-destination="announcements">Open announcements →</a></article><article class="corcon-teacher-card"><p class="corcon-teacher-card-label">09 · Collaboration</p><h3>Academic Discussions</h3><p>Open discussion prompts and respond to student contributions.</p><a class="corcon-teacher-status corcon-teacher-open-button" href="#teacher-discussions" data-teacher-destination="discussions">Open discussions →</a></article>
          </div>
        </div>`;
      main.prepend(section);
    }

    const teacherDestinationPages = [{"destination":"classrooms","route":"teacher-classrooms","title":"My Classrooms","description":"Create and organize your courses, manage classroom details, and access each classroom's join code and QR code."},{"destination":"roster","route":"teacher-rosters","title":"Student Rosters","description":"Review enrollment and roster information for each of your classrooms."},{"destination":"assignments","route":"teacher-assignments","title":"Assignments & Submissions","description":"Create classroom assignments, review published work, and track submissions."},{"destination":"grading","route":"teacher-grading","title":"Grading & Gradebook","description":"Review student responses, record grades, and return feedback."},{"destination":"overview","route":"teacher-classroom-analytics","title":"Classroom Analytics","description":"Review enrollment, assignment completion, submissions, and overall classroom progress."},{"destination":"students","route":"teacher-student-analytics","title":"Student Analytics","description":"Review recorded assignment activity and grades for individual students."},{"destination":"lessons","route":"teacher-lessons","title":"Lesson Studio","description":"Create lessons, save drafts, and publish learning materials to a selected classroom."},{"destination":"announcements","route":"teacher-announcements","title":"Announcements","description":"Publish classroom updates and reminders for enrolled students."},{"destination":"discussions","route":"teacher-discussions","title":"Academic Discussions","description":"Create discussion prompts, review student contributions, and respond to your class."}];
    teacherDestinationPages.forEach(page => {
      let pageSection = document.getElementById(page.route);
      if (!pageSection) {
        pageSection = document.createElement("section");
        pageSection.id = page.route;
        pageSection.className = "page-section";
        pageSection.hidden = true;
        pageSection.innerHTML = `
          <a class="corcon-teacher-return" href="#teacher-dashboard">← Return to Teacher Workspace</a>
          <p class="eyebrow">TEACHING & CLASSROOM MANAGEMENT</p>
          <h1>${page.title}</h1>
          <p>${page.description}</p>`;
        main.append(pageSection);
      }
    });

    if (!section.dataset.corconTeacherOpenButtonsReady) {
      section.dataset.corconTeacherOpenButtonsReady = "true";
      section.addEventListener("click", async event => {
        const control = event.target instanceof Element
          ? event.target.closest("a[data-teacher-destination]")
          : null;
        if (!control || !section.contains(control)) return;

        event.preventDefault();
        const destination = control.dataset.teacherDestination;
        const routeByDestination = {"classrooms":"teacher-classrooms","roster":"teacher-rosters","assignments":"teacher-assignments","grading":"teacher-grading","overview":"teacher-classroom-analytics","students":"teacher-student-analytics","lessons":"teacher-lessons","announcements":"teacher-announcements","discussions":"teacher-discussions"};
        const route = routeByDestination[destination];
        if (!route) return;

        if (typeof Router !== "undefined" && Router.navigate) {
          const opened = Router.navigate(route);
          if (!opened) {
            control.textContent = "Page unavailable";
            return;
          }
        } else {
          window.location.hash = "#" + route;
        }

        const classroomHub = window.CorConTeacherClassrooms;
        if (!classroomHub || typeof classroomHub.navigateTo !== "function") {
          control.title = "The destination page loaded, but classroom tools are not ready. Refresh and try again.";
          return;
        }

        control.setAttribute("aria-busy", "true");
        try {
          await classroomHub.navigateTo(destination);
        } catch (error) {
          control.title = "Could not load this area: " + String(error?.message || error);
        } finally {
          control.removeAttribute("aria-busy");
        }
      });
    }

    if (typeof Router !== "undefined" && Router.routes?.add) {
      Router.routes.add("teacher-dashboard");
      teacherDestinationPages.forEach(page => Router.routes.add(page.route));
      const requestedRoute = window.location.hash.slice(1);
      const isTeacherDestination = teacherDestinationPages.some(page => page.route === requestedRoute);
      // New teacher sessions enter the workspace, while direct links to an educator area remain valid.
      Router.navigate(isTeacherDestination ? requestedRoute : "teacher-dashboard");
    }
  }

  function initialize() {
    renderStudentApplication();
    renderTeacherWorkspace();
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#settings") renderStudentApplication();
    if (window.location.hash === "#teacher-dashboard") renderTeacherWorkspace();
  });
  window.CorConTeacherApplication = Object.freeze({ refresh: initialize });
})();
