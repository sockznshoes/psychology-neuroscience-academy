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
    .corcon-teacher-workspace{display:grid;gap:22px;margin-top:24px}
    .corcon-teacher-hero{padding:28px;background:var(--color-surface);border:1px solid var(--color-border);border-top:4px solid var(--corcon-gold,#a9824c);border-radius:10px}
    .corcon-teacher-kicker{margin:0 0 8px;color:var(--color-primary);font:700 9px/1.5 var(--font-interface,system-ui);letter-spacing:.15em}
    .corcon-teacher-hero h2{margin:0;color:var(--color-heading);font:700 clamp(23px,3vw,32px)/1.25 var(--font-heading,Georgia,serif)}
    .corcon-teacher-hero p:last-child{max-width:700px;margin:12px 0 0;color:var(--color-text-secondary);font:12px/1.8 var(--font-interface,system-ui)}
    .corcon-teacher-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    .corcon-teacher-card{min-width:0;padding:19px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:9px}
    .corcon-teacher-card-label{margin:0 0 8px;color:var(--color-primary);font:700 9px/1.5 var(--font-interface,system-ui);letter-spacing:.1em;text-transform:uppercase}
    .corcon-teacher-card h3{margin:0;color:var(--color-heading);font:700 17px/1.4 var(--font-heading,Georgia,serif)}
    .corcon-teacher-card p:last-child{margin:8px 0 0;color:var(--color-text-secondary);font:11px/1.7 var(--font-interface,system-ui)}
    .corcon-teacher-status{display:inline-flex;margin-top:13px;padding:5px 8px;border:1px solid var(--color-border);border-radius:20px;color:var(--color-text-secondary);font:700 8px/1.4 var(--font-interface,system-ui);letter-spacing:.06em;text-transform:uppercase}
    .corcon-teacher-next{padding:20px;background:var(--color-surface-secondary);border-radius:9px}
    .corcon-teacher-next h3{margin:0 0 7px;color:var(--color-heading);font:700 16px/1.4 var(--font-heading,Georgia,serif)}
    .corcon-teacher-next p{margin:0;color:var(--color-text-secondary);font:11px/1.8 var(--font-interface,system-ui)}
    @media(max-width:650px){.corcon-teacher-grid{grid-template-columns:1fr}.corcon-teacher-hero{padding:20px}}
  `;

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
      link.innerHTML = "<span>22</span> Teacher Workspace";
      const settingsLink = nav.querySelector('a[href="#settings"]');
      if (settingsLink) settingsLink.insertAdjacentElement("afterend", link);
      else nav.append(link);
    }

    let section = document.getElementById("teacher-dashboard");
    if (!section) {
      section = document.createElement("section");
      section.id = "teacher-dashboard";
      section.className = "page-section";
      section.hidden = true;
      section.innerHTML = `
        <p class="eyebrow">22 / TEACHING & CLASSROOM MANAGEMENT</p>
        <h1>Teacher Workspace</h1>
        <p>Your dedicated environment for building classrooms, teaching lessons, supporting students, and reviewing academic progress.</p>
        <div class="corcon-teacher-workspace">
          <section class="corcon-teacher-hero">
            <p class="corcon-teacher-kicker">CORTEX / CONTEXT · EDUCATOR PORTAL</p>
            <h2>Welcome to your teaching workspace.</h2>
            <p>Manage your real classrooms, enrollment codes, assignments, student submissions, and grading from this workspace. Additional teaching tools will be added as the academy grows. No sample students or performance figures are displayed here.</p>
          </section>
          <div class="corcon-teacher-grid">
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">01 · Classroom management</p><h3>My Classrooms</h3><p>Create and organize course spaces, set classroom details, and manage active or archived classes.</p><span class="corcon-teacher-status">Available now</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">02 · Student access</p><h3>Student Rosters</h3><p>Share classroom join codes and review enrolled students in each classroom roster.</p><span class="corcon-teacher-status">Available now</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">03 · Teaching & assessment</p><h3>Assignments & Submissions</h3><p>Publish classroom assignments, collect student responses, and review submitted work.</p><span class="corcon-teacher-status">Available now</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">04 · Evaluation</p><h3>Grading & Gradebook</h3><p>Review submitted responses, enter scores, and return individual feedback to students.</p><span class="corcon-teacher-status">Available now</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">05 · Instruction</p><h3>Lesson Studio</h3><p>Develop lessons and learning materials, then publish them to selected classrooms.</p><span class="corcon-teacher-status">Planned</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">06 · Communication</p><h3>Announcements & Discussions</h3><p>Share classroom updates and support structured academic discussion.</p><span class="corcon-teacher-status">Planned</span></article>
            <article class="corcon-teacher-card"><p class="corcon-teacher-card-label">07 · Learning insights</p><h3>Classroom Analytics</h3><p>Review participation, assignment completion, and learning progress.</p><span class="corcon-teacher-status">Planned</span></article>
          </div>
          <section class="corcon-teacher-next"><h3>Teaching workspace</h3><p>Classroom creation, enrollment codes, rosters, assignment publishing, student submissions, and grading are connected. Lesson Studio, announcements, discussions, and classroom analytics are the next teaching systems to build.</p></section>
        </div>`;
      main.append(section);
    }

    if (typeof Router !== "undefined" && Router.routes?.add) Router.routes.add("teacher-dashboard");
    if (typeof Router !== "undefined" && !window.location.hash) {
      Router.navigate("teacher-dashboard");
    } else if (typeof Router !== "undefined" && window.location.hash === "#dashboard") {
      Router.navigate("teacher-dashboard");
    } else if (typeof Router !== "undefined" && window.location.hash === "#teacher-dashboard") {
      Router.render("teacher-dashboard");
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
