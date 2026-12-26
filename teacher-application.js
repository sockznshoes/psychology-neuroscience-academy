"use strict";

(() => {
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function render() {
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

  document.addEventListener("corcon:academy-ready", render, { once: true });
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#settings") render();
  });
  window.CorConTeacherApplication = Object.freeze({ refresh: render });
})();
