/* ============================================================
   CORCON ACADEMY: AUTHENTICATION AND PRIVATE ACCOUNT STORAGE
   Supabase JS v2. The publishable key is intended for browser use.
   Row-level security on Supabase is the access-control boundary.
   ============================================================ */
(() => {
  "use strict";

  const CONFIG = Object.freeze({
    supabaseUrl: "https://kwctekfmqngnbqvbgtcp.supabase.co",
    supabasePublishableKey: "sb_publishable__XKlcrZ_cOBtuGxWxKCM7w_8fv8fh5c",
  });

  const APP_SCRIPTS = [
    "script.js?v=researcher-case-study-independent-routes-20270102",
    "dashboard.js?v=independent-learning-first-layout-20270102",
    "curriculum.js?v=corcon-research-video-resource-shelf-20261229",
    "learner-progress-sync.js?v=clear-progress-fix-20261226",
    "lesson-experience.js?v=course-overview-navigation-20261228",
    "lesson-application.js",
    "lesson-video-catalog.js?v=research-level-video-batch-3-20270101",
    "learning-library.js",
    "lesson-video-checkpoints.js?v=chapter-anchored-personality-theories-20261227",
    "lesson-video-checkpoints-expanded.js?v=research-level-video-checkpoints-batch-3-20270101",
    "lesson-videos.js?v=lighter-video-playback-tracking-20270102",
    "lesson-video-timeline.js",
    "lesson-flashcards.js?v=accessible-toggle-state-20261228",
    "lesson-quizzes.js?v=research-integrity-assessments-20261227",
    "corcon-research-assessments.js?v=research-applied-question-banks-20261229",
    "examination-center.js?v=exam-review-filters-20261226",
    "corcon-learning-intelligence.js?v=the-secretary-20270102",
    "vocabulary.js",
    "vocabulary-expanded.js?v=corcon-research-glossary-20261228",
    "vocabulary-research-expansion.js?v=corcon-research-vocabulary-20261229",
    "vocabulary-explorer.js?v=corcon-index-search-20261228",
    "vocabulary-practice.js?v=accessible-session-progress-20261227",
    "https://unpkg.com/three@0.137.0/build/three.min.js",
    "https://unpkg.com/three@0.137.0/examples/js/loaders/GLTFLoader.js",
    "https://unpkg.com/three@0.137.0/examples/js/loaders/DRACOLoader.js",
    "brain-atlas-companion.js?v=vertical-wordmark-20261229",
    "academy-departments.js?v=interactive-research-workspaces-v2-20261229",
    "corcon-institute.js?v=shared-research-workflows-v3-20270101",
    "corcon-quantitative-lab.js?v=corcon-quant-lab-20261228",
    "developer-dashboard.js?v=vertical-wordmark-20261229",
    "teacher-application.js?v=vertical-wordmark-20261229",
    "teacher-classrooms.js?v=corcon-rubric-assignment-templates-20261228",
    "classroom-assessments.js?v=academy-answer-value-match2-20261228",
    "classroom-learning.js?v=fresh-discussion-status-check-20261228",
    "corcon-academic-expansion.js?v=project-journal-simulation-link-20270101",
    "role-experience.js?v=research-development-portals-20261229",
    "role-portal-enhancements.js?v=independent-case-study-navigation-20270102",
    "corcon-navigation-experience.js?v=researcher-case-study-independent-routes-20270102"
  ];

  const nativeSet = Storage.prototype.setItem;
  const nativeGet = Storage.prototype.getItem;
  const nativeRemove = Storage.prototype.removeItem;
  let client;
  let activeUser = null;
  let activeDisplayName = "";
  let activeRole = "student";
  let activePortal = "individual";
  let portalWasSelected = false;
  let pendingSession = null;
  let appLoaded = false;
  let signingOut = false;
  const pendingWrites = new Map();

  const shell = document.getElementById("auth-shell");
  const app = document.getElementById("app");

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function getAuthRedirectUrl() {
    return new URL(window.location.pathname, window.location.origin).href;
  }

  function setMessage(message, kind = "info") {
    const node = document.getElementById("corcon-auth-message");
    if (!node) return;
    node.textContent = message;
    node.dataset.kind = kind;
    node.hidden = !message;
  }

  function installPortalStyles() {
    if (document.getElementById("corcon-portal-styles")) return;
    const style = document.createElement("style");
    style.id = "corcon-portal-styles";
    style.textContent = `
      .corcon-entry-page{min-height:100vh;display:grid;place-items:center;padding:34px 20px;background:radial-gradient(circle at 12% 12%,rgba(169,130,76,.13),transparent 32%),linear-gradient(135deg,#f4ecdf,#eee2d5 58%,#e9d8ce);color:#39272a}
      .corcon-entry-wrap{width:min(1040px,100%);margin:auto}
      .corcon-entry-brand{text-align:center;margin:0 auto 34px}
      .corcon-entry-logo{display:block;width:min(190px,42vw);max-height:190px;height:auto;object-fit:contain;margin:0 auto 17px;filter:drop-shadow(0 8px 15px rgba(66,39,35,.12))}
      .corcon-entry-eyebrow{margin:15px 0 8px;color:#987344;font:700 10px/1.5 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase}
      .corcon-entry-brand h1{margin:0;color:#581b24;font:700 clamp(28px,5vw,46px)/1.2 Georgia,serif}
      .corcon-entry-brand p:last-child{margin:12px 0 0;color:#725f5b;font:13px/1.7 system-ui,sans-serif}
      .corcon-entry-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
      .corcon-entry-option{min-height:250px;padding:30px 27px;border:1px solid rgba(169,130,76,.55);border-radius:15px;background:rgba(255,251,245,.88);box-shadow:0 12px 34px rgba(66,39,35,.08);text-align:left;color:#39272a;cursor:pointer;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}
      .corcon-entry-option:hover{transform:scale(1.035);border-color:#8c6237;box-shadow:0 19px 44px rgba(66,39,35,.15)}
      .corcon-entry-option:focus-visible{outline:3px solid #a9824c;outline-offset:4px}
      .corcon-entry-number{display:block;color:#a9824c;font:700 10px system-ui,sans-serif;letter-spacing:.16em}
      .corcon-entry-option h2{margin:19px 0 10px;color:#581b24;font:700 25px/1.25 Georgia,serif}
      .corcon-entry-option p{margin:0;color:#725f5b;font:13px/1.8 system-ui,sans-serif}
      .corcon-entry-action{display:inline-block;margin-top:25px;color:#743747;font:700 11px system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}
      .corcon-entry-footer{text-align:center;margin:27px 0 0;color:#8a7770;font:9px system-ui,sans-serif;letter-spacing:.13em}
      .corcon-portal-back{display:inline-flex;margin:0 0 15px;padding:8px 0;border:0;background:none;color:#743747;font:600 11px system-ui,sans-serif;cursor:pointer}
      .corcon-auth-portal-label{margin:0 0 15px;color:#987344;font:700 9px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}
      .corcon-student-home{display:grid;gap:18px;margin-top:20px}
      .corcon-student-welcome{padding:22px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:10px}
      .corcon-student-welcome h2{margin:0;color:var(--color-heading);font:700 23px Georgia,serif}
      .corcon-student-welcome p,.corcon-student-classroom p{color:var(--color-text-secondary);font:12px/1.7 system-ui,sans-serif}
      .corcon-student-join-form{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}
      .corcon-student-join-form input{flex:1 1 210px;min-width:0;padding:12px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-background);color:var(--color-text);font:13px system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
      .corcon-student-join-form button{padding:12px 17px;border:0;border-radius:6px;background:var(--color-primary);color:white;font:700 11px system-ui,sans-serif;cursor:pointer}
      .corcon-student-join-form button:disabled{opacity:.55;cursor:wait}
      .corcon-student-message{margin:10px 0 0;color:var(--color-text-secondary);font:11px/1.6 system-ui,sans-serif}
      .corcon-student-classroom-list{display:grid;gap:10px}
      .corcon-student-classroom{padding:15px;border:1px solid var(--color-border);border-radius:7px}
      .corcon-student-classroom h3{margin:0;color:var(--color-heading);font:700 16px Georgia,serif}
      @media(max-width:680px){.corcon-entry-options{grid-template-columns:1fr}.corcon-entry-option{min-height:210px;padding:24px}.corcon-entry-brand{margin-bottom:25px}}
      @media(prefers-reduced-motion:reduce){.corcon-entry-option{transition:none}.corcon-entry-option:hover{transform:none}}
    `;
    document.head.appendChild(style);
  }

  function renderLanding() {
    app.hidden = true;
    shell.hidden = false;
    installPortalStyles();
    shell.innerHTML = `
      <main class="corcon-entry-page">
        <div class="corcon-entry-wrap">
          <header class="corcon-entry-brand">
            <img class="corcon-entry-logo" src="corcon-cognitive-prism.webp?v=3" alt="Official CorCon Cognitive Prism emblem">
            <span class="corcon-stacked-wordmark corcon-entry-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span>
            <p class="corcon-entry-eyebrow">ACADEMIC RESEARCH ACADEMY</p>
            <h1>Welcome to CorCon Academy</h1>
            <p>Psychology, neuroscience, and the science of learning.</p>
          </header>
          <section class="corcon-entry-options" aria-label="Choose your CorCon experience">
            <button type="button" class="corcon-entry-option" data-portal="individual">
              <span class="corcon-entry-number">01 / SELF-DIRECTED LEARNING</span>
              <h2>Independent Learners</h2>
              <p>Explore the full academy, follow your curiosity, study at your own pace, and build your own academic path.</p>
              <span class="corcon-entry-action">Enter independent learning →</span>
            </button>
            <button type="button" class="corcon-entry-option" data-portal="classroom">
              <span class="corcon-entry-number">02 / CLASSROOM LEARNING</span>
              <h2>Students &amp; Educators</h2>
              <p>Students join a teacher's classroom and access only assigned lessons, activities, and assessments. Educators manage their classes and learning materials.</p>
              <span class="corcon-entry-action">Enter the classroom portal →</span>
            </button>
          </section>
          <p class="corcon-entry-footer"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span class="corcon-entry-footer-caption">CORCON ACADEMY</span></p>
        </div>
      </main>`;
    shell.querySelectorAll("[data-portal]").forEach(button => {
      button.addEventListener("click", () => {
        activePortal = button.dataset.portal;
        portalWasSelected = true;
        if (pendingSession) {
          enterAcademy(pendingSession).catch(error => {
            renderAuth("signin");
            setMessage(error.message, "error");
          });
        } else {
          renderAuth("signin");
        }
      });
    });
  }

  function renderAuth(mode = "signin") {
    app.hidden = true;
    shell.hidden = false;
    installPortalStyles();
    const portalLabel = activePortal === "individual" ? "INDEPENDENT LEARNER PORTAL" : "STUDENT & EDUCATOR PORTAL";
    shell.innerHTML = `
      <main class="corcon-auth-page">
        <section class="corcon-auth-card" aria-labelledby="corcon-auth-title">
          <button type="button" class="corcon-portal-back" id="corcon-portal-back">← Choose a different CorCon experience</button>
          <div class="corcon-auth-brand">
            <span class="corcon-stacked-wordmark corcon-auth-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span>
            <p class="corcon-auth-eyebrow">ACADEMIC RESEARCH ACADEMY</p>
            <h1 id="corcon-auth-title">CorCon Academy</h1>
            <p class="corcon-auth-subtitle">Psychology &amp; Neuroscience Research</p>
            <p class="corcon-auth-portal-label">${portalLabel}</p>
          </div>
          <div class="corcon-auth-tabs" role="tablist" aria-label="Account access">
            <button type="button" class="corcon-auth-tab ${mode === "signin" ? "is-active" : ""}" data-mode="signin">Sign in</button>
            <button type="button" class="corcon-auth-tab ${mode === "signup" ? "is-active" : ""}" data-mode="signup">Create account</button>
          </div>
          <form id="corcon-auth-form" class="corcon-auth-form">
            <label for="corcon-auth-email">Email address</label>
            <input id="corcon-auth-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com">
            <label for="corcon-auth-password">Password</label>
            <input id="corcon-auth-password" name="password" type="password" autocomplete="${mode === "signup" ? "new-password" : "current-password"}" required minlength="8" placeholder="${mode === "signup" ? "Create a password" : "Enter your password"}" spellcheck="false">
            ${mode === "signup" ? '<div class="corcon-password-guide" aria-live="polite"><p class="corcon-password-guide-title">Password requirements</p><ul class="corcon-password-rules"><li data-password-rule="length"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>At least 8 characters</li><li data-password-rule="lower"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One lowercase letter (a–z)</li><li data-password-rule="upper"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One uppercase letter (A–Z)</li><li data-password-rule="number"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One number (0–9)</li><li data-password-rule="symbol"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One symbol (such as !, #, or %)</li></ul></div><p class="corcon-auth-hint">New accounts begin with learner access. Educator permissions require approval.</p>' : ""}
            <button class="corcon-auth-submit" type="submit">${mode === "signup" ? "Create account" : "Sign in"}</button>
          </form>
          <button type="button" class="corcon-auth-reset" id="corcon-auth-reset">Forgot your password?</button>
          <p id="corcon-auth-message" class="corcon-auth-message" role="status" hidden></p>
          <p class="corcon-auth-privacy">Your learning records are saved privately to your account.</p>
        </section>
      </main>`;

    document.getElementById("corcon-portal-back").addEventListener("click", renderLanding);
    shell.querySelectorAll("[data-mode]").forEach(button => {
      button.addEventListener("click", () => renderAuth(button.dataset.mode));
    });
    document.getElementById("corcon-auth-form").addEventListener("submit", submitAuth);
    document.getElementById("corcon-auth-reset").addEventListener("click", resetPassword);
    if (mode === "signup") {
      const passwordInput = document.getElementById("corcon-auth-password");
      passwordInput.addEventListener("input", updatePasswordChecklist);
      updatePasswordChecklist();
    }
  }

  function getPasswordRequirements(password) {
    return [
      { key: "length", label: "at least 8 characters", valid: password.length >= 8 },
      { key: "lower", label: "a lowercase letter", valid: /[a-z]/.test(password) },
      { key: "upper", label: "an uppercase letter", valid: /[A-Z]/.test(password) },
      { key: "number", label: "a number", valid: /[0-9]/.test(password) },
      { key: "symbol", label: "a symbol", valid: /[^A-Za-z0-9]/.test(password) }
    ];
  }

  function updatePasswordChecklist() {
    const input = document.getElementById("corcon-auth-password");
    if (!input) return;
    const requirements = getPasswordRequirements(input.value);
    requirements.forEach(requirement => {
      const item = document.querySelector('[data-password-rule="' + requirement.key + '"]');
      if (!item) return;
      item.dataset.valid = requirement.valid ? "true" : "false";
      const icon = item.querySelector(".corcon-password-rule-icon");
      if (icon) icon.textContent = requirement.valid ? "✓" : "○";
    });
  }

  async function submitAuth(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const mode = shell.querySelector(".corcon-auth-tab.is-active")?.dataset.mode || "signin";
    const submit = form.querySelector('[type="submit"]');

    if (mode === "signup") {
      const missing = getPasswordRequirements(password).filter(requirement => !requirement.valid);
      updatePasswordChecklist();
      if (missing.length) {
        setMessage("Your password still needs " + missing.map(requirement => requirement.label).join(", ") + ".", "error");
        return;
      }
    }

    submit.disabled = true;
    submit.textContent = mode === "signup" ? "Creating account…" : "Signing in…";
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: getAuthRedirectUrl() }
        });
        if (error) throw error;

        if (data.session) {
          await enterAcademy(data.session);
        } else {
          renderAuth("signin");
          setMessage("Account created. Check your email for the verification link, then return here and sign in.", "success");
        }
      } else {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await enterAcademy(data.session);
      }
    } catch (error) {
      setMessage(error.message || "We couldn't complete that request. Please try again.", "error");
      submit.disabled = false;
      submit.textContent = mode === "signup" ? "Create student account" : "Sign in to CorCon";
    }
  }

  async function resetPassword() {
    const email = document.getElementById("corcon-auth-email")?.value.trim().toLowerCase();
    if (!email) {
      setMessage("Enter your email address first, then choose Forgot your password.", "error");
      return;
    }
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: getAuthRedirectUrl()
    });
    setMessage(error ? error.message : "If an account exists for that address, a password-reset email will be sent.", error ? "error" : "success");
  }

  function getLegacyData() {
    const result = [];
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key && key.startsWith("pnra_")) {
        const value = nativeGet.call(localStorage, key);
        if (value !== null) {
          let data = value;
          try { data = JSON.parse(value); } catch (_) {}
          result.push({ user_id: activeUser.id, storage_key: key, data });
        }
      }
    }
    return result;
  }

  function clearLocalAcademyData() {
    const keys = [];
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key && key.startsWith("pnra_")) keys.push(key);
    }
    keys.forEach(key => nativeRemove.call(localStorage, key));
  }

  async function restorePrivateData() {
    const legacy = getLegacyData();
    const { data: fetchedRows, error } = await client
      .from("user_app_data")
      .select("storage_key,data")
      .eq("user_id", activeUser.id);

    if (error) throw new Error("We couldn't load this account's private learning data: " + error.message);
    let rows = fetchedRows || [];

    if (rows.length === 0 && legacy.length > 0) {
      const shouldImport = window.confirm(
        "This browser contains learning data from before CorCon accounts were added. Would you like to import that existing browser data into this account? Choose Cancel to start with an empty account."
      );
      if (shouldImport) {
        const { error: importError } = await client.from("user_app_data").upsert(legacy, {
          onConflict: "user_id,storage_key"
        });
        if (importError) throw new Error("The existing browser data could not be imported: " + importError.message);
        rows = legacy.map(item => ({ storage_key: item.storage_key, data: item.data }));
      }
    }

    clearLocalAcademyData();
    (rows || []).forEach(row => {
      if (typeof row.storage_key === "string" && row.storage_key.startsWith("pnra_")) {
        const value = typeof row.data === "string" ? row.data : JSON.stringify(row.data);
        nativeSet.call(localStorage, row.storage_key, value);
      }
    });

  }

  function scheduleCloudSave(key, rawValue) {
    const existing = pendingWrites.get(key);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(async () => {
      pendingWrites.delete(key);
      if (!activeUser) return;
      let data = rawValue;
      try { data = JSON.parse(rawValue); } catch (_) {}
      const { error } = await client.from("user_app_data").upsert({
        user_id: activeUser.id,
        storage_key: key,
        data,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id,storage_key" });
      if (error) console.error("[CorCon sync] Save failed:", key, error.message);
    }, 650);
    pendingWrites.set(key, timer);
  }

  async function flushAccountData() {
    if (!activeUser) return;
    const records = getLegacyData();
    if (!records.length) return;
    const { error } = await client.from("user_app_data").upsert(records, {
      onConflict: "user_id,storage_key"
    });
    if (error) throw new Error("Your latest learning changes could not be synced. Please try signing out again in a moment. " + error.message);
    pendingWrites.forEach(timer => clearTimeout(timer));
    pendingWrites.clear();
  }

  function installPrivateStorageBridge() {
    Storage.prototype.setItem = function(key, value) {
      nativeSet.call(this, key, value);
      if (this === localStorage && typeof key === "string" && key.startsWith("pnra_") && activeUser) {
        scheduleCloudSave(key, String(value));
      }
    };
    Storage.prototype.removeItem = function(key) {
      nativeRemove.call(this, key);
      if (this === localStorage && typeof key === "string" && key.startsWith("pnra_") && activeUser) {
        const timer = pendingWrites.get(key);
        if (timer) clearTimeout(timer);
        pendingWrites.delete(key);
        client.from("user_app_data").delete().eq("user_id", activeUser.id).eq("storage_key", key)
          .then(({ error }) => { if (error) console.error("[CorCon sync] Delete failed:", error.message); });
      }
    };
  }

  function addAccountControls() {
    const isDeveloper = activeRole === "developer";
    const developerNav = document.getElementById("developer-dashboard-nav");
    const developerHeading = document.getElementById("developer-admin-heading");
    if (developerNav) developerNav.hidden = !isDeveloper;
    if (developerHeading) developerHeading.hidden = !isDeveloper;

    const header = document.querySelector(".header-status");
    if (!header || document.getElementById("corcon-account-control")) return;
    const control = document.createElement("div");
    control.id = "corcon-account-control";
    control.className = "corcon-account-control";
    control.innerHTML = `
      <span class="corcon-account-identity">
        <strong>${escapeHtml(activeRole.toUpperCase())}</strong>
        <small>${escapeHtml(activeUser.email || "Signed in")}</small>
      </span>
      <button type="button" id="corcon-signout" class="corcon-signout">Sign out</button>`;
    header.insertAdjacentElement("afterend", control);
    document.getElementById("corcon-signout").addEventListener("click", async () => {
      const button = document.getElementById("corcon-signout");
      button.disabled = true;
      button.textContent = "Syncing…";
      try {
        await flushAccountData();
      } catch (syncError) {
        button.disabled = false;
        button.textContent = "Sign out";
        alert(syncError.message);
        return;
      }
      button.textContent = "Signing out…";
      signingOut = true;
      const { error } = await client.auth.signOut();
      if (error) {
        signingOut = false;
        button.disabled = false;
        button.textContent = "Sign out";
        alert("Sign out failed: " + error.message);
      } else {
        clearLocalAcademyData();
        window.location.reload();
      }
    });
  }

  async function renderStudentClassroomHome() {
    const main = document.getElementById("main-content");
    const dashboard = document.getElementById("dashboard");
    const nav = document.querySelector(".sidebar-navigation");
    if (!main || !dashboard || !nav) return;
    nav.querySelectorAll("a").forEach(link => { link.hidden = link.getAttribute("href") !== "#dashboard"; });
    nav.querySelectorAll(".sidebar-heading").forEach(heading => { heading.hidden = true; });
    main.querySelectorAll(".page-section").forEach(section => { section.hidden = section.id !== "dashboard"; });
    dashboard.innerHTML = `
      <p class="eyebrow">STUDENT LEARNING PORTAL</p>
      <h1>Welcome to your classroom.</h1>
      <p class="welcome-description">Your teacher will share the learning activities, lessons, and assignments for your class here. Start by entering your classroom code.</p>
      <div class="corcon-student-home">
        <section class="corcon-student-welcome">
          <p class="eyebrow">CLASSROOM ENROLLMENT</p><h2>Join your classroom</h2>
          <p>Scan the QR code your teacher shares, or enter the eight-character classroom code.</p>
          <div class="corcon-student-join-form">
            <button type="button" id="corcon-student-scan-start">Scan teacher QR code</button>
            <button type="button" id="corcon-student-scan-stop" hidden>Stop camera</button>
          </div>
          <div id="corcon-student-scanner" hidden>
            <video id="corcon-student-camera" playsinline muted style="display:block;width:100%;max-width:360px;max-height:260px;object-fit:cover;margin:12px auto;border-radius:8px;background:#211b1b"></video>
            <p id="corcon-student-scan-status" class="corcon-student-message" role="status" aria-live="polite">Point your camera at your teacher's CorCon classroom QR code.</p>
          </div>
          <form id="corcon-student-join-form" class="corcon-student-join-form">
            <label class="sr-only" for="corcon-student-join-code">Eight-character classroom code</label>
            <input id="corcon-student-join-code" name="join_code" type="text" inputmode="text" autocomplete="off" maxlength="8" minlength="8" placeholder="ENTER CODE" required>
            <button type="submit">Join classroom</button>
          </form>
          <p id="corcon-student-join-message" class="corcon-student-message" role="status" aria-live="polite"></p>
        </section>
        <section class="corcon-student-welcome">
          <p class="eyebrow">YOUR LEARNING</p><h2>My Classrooms</h2>
          <div id="corcon-student-classrooms" class="corcon-student-classroom-list"><p class="corcon-student-message">Loading your classrooms…</p></div>
        </section>
        <section class="corcon-student-welcome">
          <p class="eyebrow">WORK FROM YOUR TEACHERS</p><h2>My Assignments</h2>
          <div id="corcon-student-assignments" class="corcon-student-classroom-list"><p class="corcon-student-message">Loading assignments…</p></div>
        </section>
      </div>`;
    const form=document.getElementById("corcon-student-join-form");
    const input=document.getElementById("corcon-student-join-code");
    const message=document.getElementById("corcon-student-join-message");
    const list=document.getElementById("corcon-student-classrooms");
    const scanStart=document.getElementById("corcon-student-scan-start");
    const scanStop=document.getElementById("corcon-student-scan-stop");
    const scanner=document.getElementById("corcon-student-scanner");
    const camera=document.getElementById("corcon-student-camera");
    const scanStatus=document.getElementById("corcon-student-scan-status");
    let cameraStream=null,scanFrame=0,scanDetector=null;
    function stopQrScanner(){
      if(scanFrame)cancelAnimationFrame(scanFrame);
      scanFrame=0;
      if(cameraStream)cameraStream.getTracks().forEach(track=>track.stop());
      cameraStream=null;
      if(camera)camera.srcObject=null;
      if(scanner)scanner.hidden=true;
      if(scanStop)scanStop.hidden=true;
      if(scanStart)scanStart.hidden=false;
    }
    function extractJoinCode(raw){
      const value=String(raw||"").trim();
      const direct=value.toUpperCase().replace(/[^A-Z0-9]/g,"");
      if(/^[A-Z0-9]{8}$/.test(direct))return direct;
      try{
        const url=new URL(value);
        const candidate=url.searchParams.get("join_code")||url.searchParams.get("code")||"";
        const normalized=candidate.toUpperCase().replace(/[^A-Z0-9]/g,"");
        if(/^[A-Z0-9]{8}$/.test(normalized))return normalized;
      }catch(_){}
      return "";
    }
    scanStop?.addEventListener("click",stopQrScanner);
    scanStart?.addEventListener("click",async()=>{
      if(!navigator.mediaDevices?.getUserMedia||!("BarcodeDetector" in window)){
        scanStatus.textContent="QR scanning is not supported by this browser. Please enter the eight-character code below.";
        scanner.hidden=false;
        return;
      }
      try{
        scanDetector=new BarcodeDetector({formats:["qr_code"]});
        cameraStream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"}}});
        camera.srcObject=cameraStream;
        scanner.hidden=false;scanStart.hidden=true;scanStop.hidden=false;
        await camera.play();
        scanStatus.textContent="Camera ready. Hold the QR code inside the camera view.";
        const detect=async()=>{
          if(!cameraStream)return;
          try{
            const codes=await scanDetector.detect(camera);
            const code=codes.map(item=>extractJoinCode(item.rawValue)).find(Boolean);
            if(code){
              input.value=code;
              stopQrScanner();
              scanStatus.textContent="QR code recognized. Joining classroom…";
              form.requestSubmit();
              return;
            }
          }catch(error){scanStatus.textContent="Unable to read that QR code. Try again or enter the code manually.";}
          if(cameraStream)scanFrame=requestAnimationFrame(detect);
        };
        scanFrame=requestAnimationFrame(detect);
      }catch(error){
        stopQrScanner();
        scanner.hidden=false;
        scanStatus.textContent=error.name==="NotAllowedError"?"Camera access was blocked. Allow camera access or enter the code manually.":"Camera unavailable. Please enter the classroom code manually.";
      }
    });
    async function loadClassrooms(){
      const {data,error}=await client.from("classroom_memberships")
        .select("classroom_id, classrooms(name, subject, academic_level)")
        .order("joined_at",{ascending:false});
      if(error){list.innerHTML='<p class="corcon-student-message">Classroom services are not available yet. Please try again after the classroom database setup is complete.</p>';return;}
      if(!data||data.length===0){list.innerHTML='<p class="corcon-student-message">You have not joined a classroom yet. Your teacher can give you a join code.</p>';return;}
      list.innerHTML=data.map(item=>{
        const c=item.classrooms;if(!c)return "";
        return '<article class="corcon-student-classroom"><h3>'+escapeHtml(c.name)+'</h3><p>'+escapeHtml([c.subject,c.academic_level].filter(Boolean).join(" · ")||"CorCon classroom")+'</p></article>';
      }).join("")||'<p class="corcon-student-message">No active classrooms were found.</p>';
    }
    async function loadAssignments(){
      const target=document.getElementById("corcon-student-assignments");
      const {data,error}=await client.from("classroom_assignments")
        .select("id,title,instructions,resource_url,due_at,classroom_id,classrooms(name)")
        .eq("published",true).order("due_at",{ascending:true});
      if(error){target.innerHTML='<p class="corcon-student-message">Assignments will appear here once classroom assignments are enabled.</p>';return;}
      if(!data||data.length===0){target.innerHTML='<p class="corcon-student-message">No assignments have been published to your classrooms yet.</p>';return;}
      const items=[];
      for(const assignment of data){
        const {data:submissions,error:submissionError}=await client.from("assignment_submissions")
          .select("id,submitted_at,grade,feedback")
          .eq("assignment_id",assignment.id)
          .eq("student_id",activeUser.id)
          .limit(1);
        if(submissionError){
          items.push(`
            <article class="corcon-student-classroom" data-student-assignment="${escapeHtml(assignment.id)}">
              <h3>${escapeHtml(assignment.title)}</h3>
              <p>${escapeHtml(assignment.classrooms?.name||"Your classroom")}</p>
              <p class="corcon-student-message" role="status">Your submission status could not be loaded. Your existing work has not been changed. Please reload this page before submitting again.</p>
            </article>`);
          continue;
        }
        const submission=submissions?.[0];
        items.push(`
          <article class="corcon-student-classroom" data-student-assignment="${escapeHtml(assignment.id)}">
            <h3>${escapeHtml(assignment.title)}</h3>
            <p>${escapeHtml(assignment.classrooms?.name||"Your classroom")}${assignment.due_at?" · Due "+escapeHtml(new Date(assignment.due_at).toLocaleString()):""}</p>
            <p>${escapeHtml(assignment.instructions)}</p>
            ${assignment.resource_url?'<p><a href="'+escapeHtml(assignment.resource_url)+'" target="_blank" rel="noopener noreferrer">Open assigned resource</a></p>':""}
            ${submission?.grade!==null&&submission?.grade!==undefined?'<p><strong>Graded: '+escapeHtml(submission.grade)+'/100</strong></p><p>'+escapeHtml(submission.feedback||"")+'</p>':submission?'<p>Submitted. Awaiting teacher feedback.</p>':`
              <form class="corcon-student-submit-form">
                <label>Your response<textarea name="response_text" rows="4" maxlength="20000" placeholder="Write your response here…"></textarea></label>
                <button type="submit">Submit assignment</button>
                <p class="corcon-student-message" role="status"></p>
              </form>`}
          </article>`);
      }
      target.innerHTML=items.join("");
      target.querySelectorAll(".corcon-student-submit-form").forEach(form=>{
        form.addEventListener("submit",async event=>{
          event.preventDefault();
          const card=form.closest("[data-student-assignment]");
          const button=form.querySelector("button");
          const feedback=form.querySelector(".corcon-student-message");
          const response=form.elements.response_text.value;
          button.disabled=true;button.textContent="Submitting…";
          const {error}=await client.rpc("corcon_submit_assignment",{
            p_assignment_id:card.dataset.studentAssignment,
            p_response_text:response
          });
          if(error){feedback.textContent=error.message;button.disabled=false;button.textContent="Submit assignment";return;}
          feedback.textContent="Your assignment has been submitted.";
          await loadAssignments();
        });
      });
    }
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      const code=input.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
      const button=form.querySelector("button");
      if(code.length!==8){message.textContent="Enter the eight-character code your teacher gave you.";return;}
      button.disabled=true;button.textContent="Joining…";message.textContent="";
      try{
        const {data,error}=await client.rpc("corcon_join_classroom",{p_join_code:code});
        if(error){message.textContent=error.message||"We couldn't join that classroom. Check the code and try again.";}
        else if(!data){message.textContent="That code could not be confirmed. Check it carefully. Repeated incorrect attempts temporarily pause enrollment for account security.";}
        else{message.textContent="You joined the classroom successfully.";input.value="";await loadClassrooms();await loadAssignments();}
      }catch(joinError){
        message.textContent=joinError?.message||"Classroom enrollment could not be completed. Please try again later.";
      }finally{
        button.disabled=false;button.textContent="Join classroom";
      }
    });
    await loadClassrooms();
    await loadAssignments();
    await window.CorConClassroomLearning?.renderStudent?.();
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error("A CorCon module could not load: " + src));
      document.body.appendChild(script);
    });
  }

  async function loadAcademy() {
    if (appLoaded) return;
    appLoaded = true;
    shell.hidden = true;
    app.hidden = false;
    addAccountControls();

    try {
      // Student accounts are forced into the restricted classroom shell.
      // Only teachers and developers receive the full academy application.
      const scriptsToLoad = activeRole === "student" && activePortal === "classroom"
        ? [
            APP_SCRIPTS[0],
            APP_SCRIPTS.find(src => src.startsWith("classroom-assessments.js")),
            APP_SCRIPTS.find(src => src.startsWith("classroom-learning.js"))
          ].filter(Boolean)
        : APP_SCRIPTS;
      for (const src of scriptsToLoad) await loadScript(src);
      document.dispatchEvent(new Event("corcon:academy-ready"));
      // Re-apply the independent learner portal after its dynamic dashboard has been built.
      if (activeRole === "student" && activePortal === "individual") {
        document.dispatchEvent(new Event("corcon:portal-ready"));
      }
      if (activeRole === "student" && activePortal === "classroom") {
        await renderStudentClassroomHome();
        document.dispatchEvent(new Event("corcon:portal-ready"));
      }
      // Reveal only after the correct account portal and its layout are ready.
      document.documentElement.classList.remove("corcon-academy-booting");
    } catch (error) {
      document.documentElement.classList.remove("corcon-academy-booting");
      appLoaded = false;
      app.hidden = true;
      shell.hidden = false;
      shell.innerHTML = '<main class="corcon-auth-page"><section class="corcon-auth-card"><h1>CorCon could not finish loading</h1><p class="corcon-auth-message" data-kind="error">' + escapeHtml(error.message) + '</p><button class="corcon-auth-submit" onclick="location.reload()">Reload CorCon</button></section></main>';
      console.error(error);
    }
  }

  async function enterAcademy(session) {
    if (!session?.user) throw new Error("Your sign-in session could not be verified.");
    activeUser = session.user;

    const { data: roleRecord, error: roleError } = await client
      .from("user_roles")
      .select("role")
      .eq("user_id", activeUser.id)
      .single();

    if (roleError || !roleRecord) {
      activeUser = null;
      activeDisplayName = "";
      throw new Error("Your account role could not be verified. Please contact the CorCon developer.");
    }
    const storedRole = String(roleRecord.role || "student").toLowerCase();
    activeRole = ["student", "teacher", "developer"].includes(storedRole) ? storedRole : "student";
    // Restore the learner's previously selected portal on returning sessions.
    // A fresh explicit portal choice takes precedence over the saved preference.
    if (activeRole === "student" && !portalWasSelected) {
      const { data: learningProfile } = await client
        .from("user_learning_profiles")
        .select("learning_mode")
        .eq("user_id", activeUser.id)
        .maybeSingle();
      activePortal = learningProfile?.learning_mode === "individual" ? "individual" : "classroom";
    }
    // Independent learners use the full self-directed academy; classroom
    // students use the restricted teacher-assigned learning environment.
    if (activePortal === "individual" && activeRole !== "student") {
      activeUser = null;
      activeDisplayName = "";
      throw new Error("Teacher and developer accounts must enter through Students & Educators.");
    }

    const userMetadata = activeUser.user_metadata || {};
    activeDisplayName = String(
      userMetadata.display_name ||
      userMetadata.full_name ||
      userMetadata.name ||
      userMetadata.preferred_name ||
      (activeUser.email || "").split("@")[0] ||
      "CorCon member"
    ).trim().slice(0, 120);

    // Profile syncing is non-blocking so sign-in still works before migration 006 is applied.
    try {
      const { error: displayProfileError } = await client.from("corcon_user_profiles").upsert({
        user_id: activeUser.id,
        display_name: activeDisplayName,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (displayProfileError) console.warn("CorCon display profile was not synced:", displayProfileError.message);
    } catch (profileSyncError) {
      console.warn("CorCon display profile was not synced:", profileSyncError);
    }
    if (activeRole === "student") {
      const selectedLearningMode = activePortal === "individual" ? "individual" : "student";
      const { error: profileError } = await client.from("user_learning_profiles").upsert({
        user_id: activeUser.id,
        learning_mode: selectedLearningMode
      }, { onConflict: "user_id" });
      if (profileError) {
        activeUser = null;
      activeDisplayName = "";
        throw new Error("CorCon could not verify this account's learning portal. Please make sure the learning-mode database migrations have been applied. " + profileError.message);
      }
    }
    window.CorConAccount = Object.freeze({
      getRole: () => activeUser ? activeRole : "unauthenticated",
      getPortal: () => activeUser ? activePortal : null,
      isIndividualLearner: () => Boolean(activeUser) && activePortal === "individual" && activeRole === "student",
      isClassroomStudent: () => Boolean(activeUser) && activePortal === "classroom" && activeRole === "student",
      isTeacher: () => Boolean(activeUser) && activeRole === "teacher",
      isDeveloper: () => Boolean(activeUser) && activeRole === "developer",
      getUser: () => activeUser ? {
        id: activeUser.id,
        email: activeUser.email || "",
        display_name: activeDisplayName
      } : null,
      getSupabase: () => activeUser ? client : null,
      adminRequest: async (action, payload = {}) => {
        if (!activeUser) throw new Error("Please sign in before requesting an account action.");
        const { data, error } = await client.functions.invoke("corcon-admin", {
          body: { action, ...payload }
        });
        if (error) {
          let message = error.message || "The secure administration service is unavailable.";
          try {
            const details = await error.context.json();
            if (details?.error) message = details.error;
          } catch (_) {}
          throw new Error(message);
        }
        if (data?.error) throw new Error(data.error);
        return data || {};
      }
    });

    if (activeRole === "student" && activePortal === "individual") {
      const learningOverviewUrl = window.location.pathname + window.location.search + "#dashboard";
      if (window.location.hash !== "#dashboard") {
        window.history.replaceState(window.history.state, "", learningOverviewUrl);
      }
    }

    try {
      await restorePrivateData();
      installPrivateStorageBridge();
      await loadAcademy();
    } catch (error) {
      activeUser = null;
      activeDisplayName = "";
      throw error;
    }
  }

  async function start() {
    if (!window.supabase?.createClient) {
      renderAuth();
      setMessage("The secure sign-in service did not load. Refresh the page and try again.", "error");
      return;
    }
    client = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabasePublishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });

    renderLanding();
    const { data, error } = await client.auth.getSession();
    if (error) {
      renderAuth("signin");
      setMessage("We couldn't check your sign-in session: " + error.message, "error");
      return;
    }
    pendingSession = data.session || null;

    client.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && !signingOut) {
        clearLocalAcademyData();
        window.location.reload();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
