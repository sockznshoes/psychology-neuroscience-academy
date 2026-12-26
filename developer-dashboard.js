"use strict";

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const managementTools = [
    {
      title: "User & role management",
      description: "Search accounts, review roles, and manage account status through a protected administrative service.",
      status: "Backend required",
      state: "planned"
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
          : '<span class="corcon-dev-muted corcon-dev-tool-note">Not enabled yet</span>'}
      </article>`).join("");

    root.innerHTML = `
      <div class="corcon-dev-shell">
        <section class="corcon-dev-hero">
          <div>
            <p class="corcon-dev-eyebrow">CORTEX / CONTEXT · INTERNAL ADMINISTRATION</p>
            <h2>Developer Workspace</h2>
            <p class="corcon-dev-hero-copy">A central control room for maintaining CorCon Academy, its learning systems, and future classroom infrastructure.</p>
          </div>
          <div class="corcon-dev-role-mark">
            <span class="corcon-dev-role-dot"></span>
            <span>VERIFIED ${escape(role.toUpperCase())} ACCESS</span>
          </div>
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
          <p>This first dashboard release is a role-gated overview. User administration, role changes, and other privileged actions will be connected only after the server-side authorization and database policies are in place. No service-role secret is stored in the browser.</p>
        </section>
      </div>`;

    root.querySelectorAll("[data-route]").forEach(button => {
      button.addEventListener("click", () => {
        if (!window.CorConAccount?.isDeveloper?.()) return;
        const route = button.dataset.route;
        if (route) window.location.hash = route;
      });
    });
  }

  function initialize() {
    if (!window.CorConAccount?.isDeveloper?.()) return;
    render();
    console.info("[CorCon Developer Dashboard] Protected overview initialized.");
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
  window.CorConDeveloperDashboard = Object.freeze({ refresh: render });
})();
