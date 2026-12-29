"use strict";

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  let usersPage = 1;
  let usersHaveMore = false;
  let usersSearch = "";
  let searchTimer = null;
  let activeRequest = 0;

  const managementTools = [
    {
      title: "User & role management",
      description: "Search accounts, review student and teacher roles, and manage account access through the protected administration service.",
      status: "Account tools",
      state: "available",
      anchor: "corcon-dev-user-panel",
      action: "Manage accounts"
    },
    {
      title: "Teacher applications",
      description: "Review teacher applications and approve eligible applicants for teacher access.",
      status: "Account tools",
      state: "available",
      anchor: "corcon-dev-teacher-panel",
      action: "Review applications"
    },
    {
      title: "Course & lesson manager",
      description: "Create, revise, organize, and publish lessons without editing source files.",
      status: "Planned",
      state: "planned"
    },
    {
      title: "Teacher classrooms",
      description: "Oversee teacher accounts, classroom membership, assignments, and classroom settings.",
      status: "Planned",
      state: "planned"
    },
    {
      title: "Assessment manager",
      description: "Open the existing examination area and review its question-bank workspace.",
      status: "Available",
      state: "available",
      route: "examinations",
      action: "Open Examination Center"
    },
    {
      title: "Academic resources",
      description: "Open the existing academic library and research-resource workspace.",
      status: "Available",
      state: "available",
      route: "academic-library",
      action: "Open Academic Library"
    },
    {
      title: "Platform settings",
      description: "Review the existing application preferences and workspace data tools.",
      status: "Available",
      state: "available",
      route: "settings",
      action: "Open Settings"
    }
  ];

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? "—"
      : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function statusMessage(target, message, kind = "info") {
    const node = $(target);
    if (!node) return;
    node.textContent = message;
    node.dataset.kind = kind;
  }

  function buildUserRow(user, currentUserId) {
    const bannedUntil = user.banned_until ? new Date(user.banned_until) : null;
    const isSuspended = bannedUntil && bannedUntil.getTime() > Date.now();
    const isSelf = user.id === currentUserId;
    const roles = ["student", "teacher", "developer"];
    const roleOptions = roles.map(role =>
      `<option value="${role}" ${user.role === role ? "selected" : ""}>${role.charAt(0).toUpperCase() + role.slice(1)}</option>`
    ).join("");
    const status = isSuspended ? "Suspended" : "Active";
    const statusClass = isSuspended ? "suspended" : "active";
    return `
      <tr data-user-id="${escape(user.id)}">
        <td>
          <strong class="corcon-dev-user-email">${escape(user.email || "No email")}</strong>
          <small class="corcon-dev-user-id">${escape(user.id)}</small>
        </td>
        <td>
          <select class="corcon-dev-role-select" data-user-role aria-label="Role for ${escape(user.email || user.id)}" ${isSelf ? "disabled" : ""}>
            ${roleOptions}
          </select>
        </td>
        <td><span class="corcon-dev-account-status ${statusClass}">${status}</span></td>
        <td>${formatDate(user.created_at)}</td>
        <td>
          <button type="button" class="corcon-dev-small-button" data-user-status="${isSuspended ? "active" : "suspended"}" ${isSelf ? "disabled" : ""}>
            ${isSuspended ? "Restore" : "Suspend"}
          </button>
        </td>
      </tr>`;
  }

  function buildApplicationCard(application) {
    const subjects = Array.isArray(application.subject_areas) ? application.subject_areas : [];
    return `
      <article class="corcon-dev-application" data-application-id="${escape(application.id)}">
        <div class="corcon-dev-application-heading">
          <div>
            <h3>${escape(application.display_name)}</h3>
            <p>${escape(application.institution || "Institution not supplied")} · Submitted ${formatDate(application.created_at)}</p>
          </div>
          <span class="corcon-dev-status pending">Pending review</span>
        </div>
        <p class="corcon-dev-application-subjects">${subjects.length ? subjects.map(escape).join(" · ") : "No subject areas listed"}</p>
        <p class="corcon-dev-application-note">${escape(application.application_note || "No additional statement supplied.")}</p>
        <small class="corcon-dev-user-id">Account ID: ${escape(application.user_id)}</small>
        <div class="corcon-dev-application-actions">
          <button type="button" class="corcon-dev-button" data-review="approved">Approve teacher</button>
          <button type="button" class="corcon-dev-button secondary" data-review="rejected">Reject</button>
        </div>
      </article>`;
  }

  async function loadUsers(page = 1) {
    const account = window.CorConAccount;
    const requestId = ++activeRequest;
    const tbody = $("#corcon-dev-users-body");
    if (!tbody) return;
    statusMessage("#corcon-dev-users-status", "Loading accounts…");
    try {
      const result = await account.adminRequest("list_users", {
        page,
        per_page: 50,
        search: usersSearch
      });
      if (requestId !== activeRequest) return;
      usersPage = result.page || page;
      usersHaveMore = Boolean(result.has_more);
      const currentUserId = account.getUser?.()?.id;
      tbody.innerHTML = result.users?.length
        ? result.users.map(user => buildUserRow(user, currentUserId)).join("")
        : '<tr><td colspan="5" class="corcon-dev-empty-cell">No matching accounts on this page.</td></tr>';
      $("#corcon-dev-users-page").textContent = "Page " + usersPage;
      $("#corcon-dev-users-previous").disabled = usersPage <= 1;
      $("#corcon-dev-users-next").disabled = !usersHaveMore;
      statusMessage("#corcon-dev-users-status", (result.returned || 0) + " account(s) on this page.", "success");
      bindUserActions();
    } catch (error) {
      if (requestId !== activeRequest) return;
      tbody.innerHTML = '<tr><td colspan="5" class="corcon-dev-empty-cell">Account management is not connected yet.</td></tr>';
      statusMessage("#corcon-dev-users-status", error.message + " Apply the Supabase migration and deploy the corcon-admin Edge Function to enable account tools.", "error");
      $("#corcon-dev-users-previous").disabled = true;
      $("#corcon-dev-users-next").disabled = true;
      $("#corcon-dev-users-page").textContent = "Not connected";
    }
  }

  function bindUserActions() {
    const account = window.CorConAccount;
    $("#corcon-dev-users-body")?.querySelectorAll("tr[data-user-id]").forEach(row => {
      const userId = row.dataset.userId;
      const roleSelect = $("[data-user-role]", row);
      roleSelect?.addEventListener("change", async () => {
        const role = roleSelect.value;
        const previousRole = roleSelect.dataset.previousRole || roleSelect.querySelector("option[selected]")?.value;
        if (!confirm("Change this account's role to " + role + "?")) {
          roleSelect.value = previousRole || "student";
          return;
        }
        roleSelect.disabled = true;
        statusMessage("#corcon-dev-users-status", "Updating account role…");
        try {
          await account.adminRequest("set_user_role", { user_id: userId, role });
          statusMessage("#corcon-dev-users-status", "Account role updated.", "success");
          await loadUsers(usersPage);
        } catch (error) {
          statusMessage("#corcon-dev-users-status", error.message, "error");
          await loadUsers(usersPage);
        }
      });
      if (roleSelect) roleSelect.dataset.previousRole = roleSelect.value;

      $("[data-user-status]", row)?.addEventListener("click", async event => {
        const button = event.currentTarget;
        const status = button.dataset.userStatus;
        const verb = status === "suspended" ? "suspend" : "restore";
        if (!confirm("Are you sure you want to " + verb + " this account?")) return;
        button.disabled = true;
        try {
          await account.adminRequest("set_user_status", { user_id: userId, status });
          statusMessage("#corcon-dev-users-status", "Account status updated.", "success");
          await loadUsers(usersPage);
        } catch (error) {
          statusMessage("#corcon-dev-users-status", error.message, "error");
          button.disabled = false;
        }
      });
    });
  }

  async function loadTeacherApplications() {
    const container = $("#corcon-dev-teacher-applications");
    if (!container) return;
    statusMessage("#corcon-dev-teacher-status", "Loading teacher applications…");
    try {
      const result = await window.CorConAccount.adminRequest("list_teacher_applications", { status: "pending" });
      const applications = result.applications || [];
      container.innerHTML = applications.length
        ? applications.map(buildApplicationCard).join("")
        : '<p class="corcon-dev-empty-state">There are no pending teacher applications.</p>';
      statusMessage("#corcon-dev-teacher-status", applications.length + " pending application(s).", "success");
      container.querySelectorAll("[data-application-id]").forEach(card => {
        card.querySelectorAll("[data-review]").forEach(button => {
          button.addEventListener("click", async () => {
            const decision = button.dataset.review;
            const label = decision === "approved" ? "approve" : "reject";
            if (!confirm("Are you sure you want to " + label + " this teacher application?")) return;
            card.querySelectorAll("button").forEach(item => item.disabled = true);
            statusMessage("#corcon-dev-teacher-status", "Saving application decision…");
            try {
              await window.CorConAccount.adminRequest("review_teacher_application", {
                application_id: card.dataset.applicationId,
                decision
              });
              statusMessage("#corcon-dev-teacher-status", "Teacher application " + decision + ".", "success");
              await loadTeacherApplications();
              await loadUsers(usersPage);
            } catch (error) {
              statusMessage("#corcon-dev-teacher-status", error.message, "error");
              card.querySelectorAll("button").forEach(item => item.disabled = false);
            }
          });
        });
      });
    } catch (error) {
      container.innerHTML = '<p class="corcon-dev-empty-state">Teacher applications are not connected yet.</p>';
      statusMessage("#corcon-dev-teacher-status", error.message + " Apply the Supabase migration and deploy the corcon-admin Edge Function first.", "error");
    }
  }

  function render() {
    const root = $("#developer-dashboard-app");
    if (!root) return;

    const account = window.CorConAccount;
    if (!account?.isDeveloper?.()) {
      root.innerHTML = '<section class="corcon-dev-panel"><h2>Developer access required</h2><p>This workspace is available only to accounts with the Developer role.</p></section>';
      return;
    }

    const user = account.getUser?.() || {};
    const role = account.getRole?.() || "developer";
    const pageCount = [...document.querySelectorAll(".page-section")]
      .filter(section => section.id !== "developer-dashboard").length;
    const counts = window.AcademyDepartmentSuite?.getCounts?.() || {};
    const catalogEntries = Object.entries(counts)
      .filter(([, count]) => Number.isFinite(Number(count)))
      .sort(([a], [b]) => a.localeCompare(b));
    const totalRecords = catalogEntries.reduce((sum, [, count]) => sum + Number(count), 0);

    const catalogMarkup = catalogEntries.length
      ? catalogEntries.map(([name, count]) => `
          <div class="corcon-dev-catalog-row">
            <span>${escape(name.replace(/[-_]/g, " ").replace(/\b\w/g, letter => letter.toUpperCase()))}</span>
            <strong>${Number(count).toLocaleString()}</strong>
          </div>`).join("")
      : '<p class="corcon-dev-muted">Department catalogue metrics are not available in this session.</p>';

    const toolMarkup = managementTools.map(tool => `
      <article class="corcon-dev-tool">
        <div class="corcon-dev-tool-top">
          <h3>${escape(tool.title)}</h3>
          <span class="corcon-dev-status ${escape(tool.state)}">${escape(tool.status)}</span>
        </div>
        <p>${escape(tool.description)}</p>
        ${tool.route
          ? `<button class="corcon-dev-button secondary" type="button" data-route="${escape(tool.route)}">${escape(tool.action)}</button>`
          : tool.anchor
            ? `<button class="corcon-dev-button secondary" type="button" data-jump="${escape(tool.anchor)}">${escape(tool.action)}</button>`
            : '<span class="corcon-dev-muted corcon-dev-tool-note">Not enabled yet</span>'}
      </article>`).join("");

    root.innerHTML = `
      <div class="corcon-dev-shell">
        <section class="corcon-dev-hero">

          <div>
            <p class="corcon-dev-eyebrow corcon-role-brandline"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span>INTERNAL ADMINISTRATION</span></p>
            <h2>Developer Workspace</h2>
            <p class="corcon-dev-hero-copy">A central control room for maintaining CorCon Academy, its learning systems, and future classroom infrastructure.</p>
          </div>
          <div class="corcon-dev-role-mark">
            <span class="corcon-dev-role-dot"></span>
            <span>VERIFIED ${escape(role.toUpperCase())} ACCESS</span>
          </div>
        </section>

        <section class="corcon-dev-panel" id="corcon-dev-assessment-catalog">
          <div class="corcon-dev-section-heading">
            <div>
              <p class="corcon-dev-eyebrow">CANONICAL CURRICULUM CONTENT</p>
              <h2>Academy assessment catalog</h2>
            </div>
            <button class="corcon-dev-button" id="corcon-dev-assessment-sync" type="button">Sync lesson question bank</button>
          </div>
          <p class="corcon-dev-panel-intro">Refresh the shared Academy assessment library from the curriculum question banks. This is a Developer-only publishing action because it updates canonical questions and answer keys used across classrooms.</p>
          <p id="corcon-dev-assessment-status" class="corcon-dev-feedback" role="status">The catalog has not been synchronized in this session.</p>
        </section>

        <section class="corcon-dev-stats" aria-label="Academy overview">
          <article class="corcon-dev-stat">
            <span class="corcon-dev-stat-label">ACADEMY SPACES</span>
            <strong>${pageCount}</strong>
            <small>Existing application sections</small>
          </article>
          <article class="corcon-dev-stat">
            <span class="corcon-dev-stat-label">CONTENT COLLECTIONS</span>
            <strong>${catalogEntries.length}</strong>
            <small>Department catalogues currently exposed</small>
          </article>
          <article class="corcon-dev-stat">
            <span class="corcon-dev-stat-label">CATALOGUE RECORDS</span>
            <strong>${totalRecords.toLocaleString()}</strong>
            <small>Records across those catalogues</small>
          </article>
        </section>

        <section class="corcon-dev-panel" id="corcon-dev-user-panel">
          <div class="corcon-dev-section-heading">
            <div>
              <p class="corcon-dev-eyebrow">SECURE ACCOUNT ADMINISTRATION</p>
              <h2>Users & roles</h2>
            </div>
            <button class="corcon-dev-button secondary" id="corcon-dev-users-refresh" type="button">Refresh accounts</button>
          </div>
          <p class="corcon-dev-panel-intro">Review registered accounts, assign Student, Teacher, or Developer access, and suspend or restore accounts. Every change is checked by the Supabase server function.</p>
          <div class="corcon-dev-user-toolbar">
            <label for="corcon-dev-user-search">Search this account page</label>
            <input id="corcon-dev-user-search" type="search" placeholder="Email address or account ID">
            <button class="corcon-dev-button secondary" id="corcon-dev-user-search-button" type="button">Search</button>
          </div>
          <p id="corcon-dev-users-status" class="corcon-dev-feedback" role="status">Checking secure account service…</p>
          <div class="corcon-dev-table-wrap">
            <table class="corcon-dev-table">
              <thead><tr><th>Account</th><th>Role</th><th>Status</th><th>Joined</th><th>Action</th></tr></thead>
              <tbody id="corcon-dev-users-body"><tr><td colspan="5" class="corcon-dev-empty-cell">Loading accounts…</td></tr></tbody>
            </table>
          </div>
          <div class="corcon-dev-pagination">
            <button class="corcon-dev-small-button" id="corcon-dev-users-previous" type="button" disabled>Previous</button>
            <span id="corcon-dev-users-page">Page 1</span>
            <button class="corcon-dev-small-button" id="corcon-dev-users-next" type="button" disabled>Next</button>
          </div>
        </section>

        <section class="corcon-dev-panel" id="corcon-dev-teacher-panel">
          <div class="corcon-dev-section-heading">
            <div>
              <p class="corcon-dev-eyebrow">TEACHER ONBOARDING</p>
              <h2>Teacher applications</h2>
            </div>
            <button class="corcon-dev-button secondary" id="corcon-dev-teacher-refresh" type="button">Refresh applications</button>
          </div>
          <p class="corcon-dev-panel-intro">Review applications submitted by account holders. Approving an application grants the Teacher role in the same database transaction as marking the application approved.</p>
          <p id="corcon-dev-teacher-status" class="corcon-dev-feedback" role="status">Checking teacher application service…</p>
          <div id="corcon-dev-teacher-applications"><p class="corcon-dev-empty-state">Loading applications…</p></div>
        </section>

        <section class="corcon-dev-panel">
          <div class="corcon-dev-section-heading">
            <div>
              <p class="corcon-dev-eyebrow">ADMINISTRATION</p>
              <h2>Management tools</h2>
            </div>
            <span class="corcon-dev-section-caption">Availability reflects the current implementation</span>
          </div>
          <div class="corcon-dev-tool-grid">${toolMarkup}</div>
        </section>

        <div class="corcon-dev-lower-grid">
          <section class="corcon-dev-panel">
            <p class="corcon-dev-eyebrow">CURRENT SESSION</p>
            <h2>Developer account</h2>
            <dl class="corcon-dev-account-details">
              <div><dt>Signed in as</dt><dd>${escape(user.email || "Verified account")}</dd></div>
              <div><dt>Role</dt><dd>${escape(role.toUpperCase())}</dd></div>
              <div><dt>Access</dt><dd>Developer workspace enabled</dd></div>
            </dl>
          </section>
          <section class="corcon-dev-panel">
            <p class="corcon-dev-eyebrow">CONTENT INVENTORY</p>
            <h2>Department catalogues</h2>
            <div class="corcon-dev-catalog-list">${catalogMarkup}</div>
          </section>
        </div>

        <section class="corcon-dev-security-note">
          <strong>Security boundary</strong>
          <p>Account tools send requests to the protected Supabase Edge Function. The function checks the active user's real database role before using server-only account privileges. Keep the service-role key in Supabase secrets only, never in website code.</p>
        </section>
      </div>`;

    root.querySelectorAll("[data-route]").forEach(button => {
      button.addEventListener("click", () => {
        if (!window.CorConAccount?.isDeveloper?.()) return;
        const route = button.dataset.route;
        if (route) window.location.hash = route;
      });
    });
    root.querySelectorAll("[data-jump]").forEach(button => {
      button.addEventListener("click", () => {
        $( "#" + button.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    $("#corcon-dev-users-refresh")?.addEventListener("click", () => loadUsers(usersPage));
    $("#corcon-dev-assessment-sync")?.addEventListener("click", async event => {
      const button = event.currentTarget;
      if (!window.CorConAccount?.isDeveloper?.()) return;
      if (!window.CorConAssessmentUI?.syncAcademyCatalog) {
        statusMessage("#corcon-dev-assessment-status", "The assessment catalog module is not ready. Reload the page and try again.", "error");
        return;
      }
      button.disabled = true;
      statusMessage("#corcon-dev-assessment-status", "Synchronizing the Academy lesson question bank…");
      try {
        const count = await window.CorConAssessmentUI.syncAcademyCatalog($("#corcon-dev-assessment-status"));
        statusMessage("#corcon-dev-assessment-status", count + " lesson assessment(s) synchronized to the shared Academy catalog.", "success");
      } catch (error) {
        statusMessage("#corcon-dev-assessment-status", error.message || "The Academy assessment catalog could not be synchronized.", "error");
      } finally {
        button.disabled = false;
      }
    });

    $("#corcon-dev-teacher-refresh")?.addEventListener("click", loadTeacherApplications);
    $("#corcon-dev-users-previous")?.addEventListener("click", () => loadUsers(Math.max(1, usersPage - 1)));
    $("#corcon-dev-users-next")?.addEventListener("click", () => loadUsers(usersPage + 1));
    const searchInput = $("#corcon-dev-user-search");
    const runSearch = () => {
      usersSearch = searchInput?.value.trim() || "";
      loadUsers(1);
    };
    $("#corcon-dev-user-search-button")?.addEventListener("click", runSearch);
    searchInput?.addEventListener("keydown", event => {
      if (event.key === "Enter") runSearch();
    });
    searchInput?.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, 400);
    });

    loadUsers(1);
    loadTeacherApplications();
  }

  function initialize() {
    if (!window.CorConAccount?.isDeveloper?.()) return;
    render();
    console.info("[CorCon Developer Dashboard] Protected account administration initialized.");
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
  window.CorConDeveloperDashboard = Object.freeze({ refresh: render });
})();
