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
    siteUrl: "https://corconacademy.pages.dev/"
  });

  const APP_SCRIPTS = [
    "script.js?v=developer-route-20261226a",
    "dashboard.js",
    "curriculum.js",
    "lesson-experience.js",
    "lesson-application.js",
    "lesson-video-catalog.js",
    "learning-library.js",
    "lesson-video-checkpoints.js",
    "lesson-video-checkpoints-expanded.js",
    "lesson-videos.js",
    "lesson-video-timeline.js",
    "lesson-flashcards.js",
    "lesson-quizzes.js",
    "examination-center.js",
    "vocabulary.js",
    "vocabulary-expanded.js",
    "vocabulary-explorer.js",
    "vocabulary-practice.js",
    "https://unpkg.com/three@0.137.0/build/three.min.js",
    "https://unpkg.com/three@0.137.0/examples/js/loaders/GLTFLoader.js",
    "https://unpkg.com/three@0.137.0/examples/js/loaders/DRACOLoader.js",
    "brain-atlas-companion.js?v=hip-expression-map-20261226b",
    "academy-departments.js",
    "developer-dashboard.js?v=account-management-20261226",
    "teacher-application.js?v=teacher-application-20261226"
  ];

  const nativeSet = Storage.prototype.setItem;
  const nativeGet = Storage.prototype.getItem;
  const nativeRemove = Storage.prototype.removeItem;
  let client;
  let activeUser = null;
  let activeRole = "student";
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

  function setMessage(message, kind = "info") {
    const node = document.getElementById("corcon-auth-message");
    if (!node) return;
    node.textContent = message;
    node.dataset.kind = kind;
    node.hidden = !message;
  }

  function renderAuth(mode = "signin") {
    app.hidden = true;
    shell.hidden = false;
    shell.innerHTML = `
      <main class="corcon-auth-page">
        <section class="corcon-auth-card" aria-labelledby="corcon-auth-title">
          <div class="corcon-auth-brand">
            <span class="corcon-auth-monogram">C / C</span>
            <p class="corcon-auth-eyebrow">CORTEX / CONTEXT</p>
            <h1 id="corcon-auth-title">CorCon Academy</h1>
            <p class="corcon-auth-subtitle">Psychology &amp; Neuroscience Research</p>
          </div>
          <div class="corcon-auth-tabs" role="tablist" aria-label="Account access">
            <button type="button" class="corcon-auth-tab ${mode === "signin" ? "is-active" : ""}" data-mode="signin">Sign in</button>
            <button type="button" class="corcon-auth-tab ${mode === "signup" ? "is-active" : ""}" data-mode="signup">Create account</button>
          </div>
          <form id="corcon-auth-form" class="corcon-auth-form">
            <label for="corcon-auth-email">Email address</label>
            <input id="corcon-auth-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com">
            <label for="corcon-auth-password">Password</label>
            <input id="corcon-auth-password" name="password" type="password" autocomplete="${mode === "signup" ? "new-password" : "current-password"}" required minlength="8" placeholder="Create a password" spellcheck="false">
            ${mode === "signup" ? '<div class="corcon-password-guide" aria-live="polite"><p class="corcon-password-guide-title">Password requirements</p><ul class="corcon-password-rules"><li data-password-rule="length"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>At least 8 characters</li><li data-password-rule="lower"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One lowercase letter (a–z)</li><li data-password-rule="upper"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One uppercase letter (A–Z)</li><li data-password-rule="number"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One number (0–9)</li><li data-password-rule="symbol"><span class="corcon-password-rule-icon" aria-hidden="true">○</span>One symbol (such as !, #, or %)</li></ul></div><p class="corcon-auth-hint">Choose a password you do not use on another website. New accounts begin with student access.</p>' : ""}
            <button class="corcon-auth-submit" type="submit">${mode === "signup" ? "Create student account" : "Sign in to CorCon"}</button>
          </form>
          <button type="button" class="corcon-auth-reset" id="corcon-auth-reset">Forgot your password?</button>
          <p id="corcon-auth-message" class="corcon-auth-message" role="status" hidden></p>
          <p class="corcon-auth-privacy">Your learning records are saved to your account and are not shared with other students.</p>
        </section>
      </main>`;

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
          options: { emailRedirectTo: CONFIG.siteUrl }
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
      redirectTo: CONFIG.siteUrl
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
      for (const src of APP_SCRIPTS) await loadScript(src);
      document.dispatchEvent(new Event("corcon:academy-ready"));
    } catch (error) {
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
      throw new Error("Your account role could not be verified. Please contact the CorCon developer.");
    }
    const storedRole = String(roleRecord.role || "student").toLowerCase();
    activeRole = ["student", "teacher", "developer"].includes(storedRole) ? storedRole : "student";
    window.CorConAccount = Object.freeze({
      getRole: () => activeUser ? activeRole : "unauthenticated",
      isDeveloper: () => Boolean(activeUser) && activeRole === "developer",
      getUser: () => activeUser ? {
        id: activeUser.id,
        email: activeUser.email || ""
      } : null,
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

    try {
      await restorePrivateData();
      installPrivateStorageBridge();
      await loadAcademy();
    } catch (error) {
      activeUser = null;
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

    renderAuth();
    const { data, error } = await client.auth.getSession();
    if (error) {
      setMessage("We couldn't check your sign-in session: " + error.message, "error");
      return;
    }
    if (data.session) {
      try {
        await enterAcademy(data.session);
      } catch (bootError) {
        renderAuth("signin");
        setMessage(bootError.message, "error");
      }
    }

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
