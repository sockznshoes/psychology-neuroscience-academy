"use strict";

/*
 * CORCON INSTITUTE
 * A signature academic research environment built around the CorCon Inquiry Cycle:
 * two lenses (Cortex and Context), one transparent evidence trail.
 *
 * All saved work uses the existing pnra_ private account-storage bridge.
 * No new database schema or Supabase migration is required for this module.
 */
(() => {
  const KEY = "pnra_corcon_institute_v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const CYCLE = [
    { id: "question", name: "Frame", title: "Frame the question", prompt: "What phenomenon, relationship, experience, or outcome needs explanation?", cue: "CORTEX LENS · What process or mechanism might be involved?", fields: ["Research problem", "Primary research question", "Specific objectives"] },
    { id: "context", name: "Context", title: "Map the context", prompt: "Who, where, when, and under what conditions does the question matter?", cue: "CONTEXT LENS · Which developmental, cultural, social, institutional, or environmental conditions shape the question?", fields: ["Population and setting", "Relevant context", "Scope and boundaries"] },
    { id: "evidence", name: "Evidence", title: "Build the evidence base", prompt: "What is already known, how strong is the evidence, and what remains uncertain?", cue: "EVIDENCE LENS · Compare findings, populations, methods, and limitations across sources.", fields: ["What the literature suggests", "Evidence gaps or disagreements", "Working theoretical framework"] },
    { id: "design", name: "Design", title: "Design the investigation", prompt: "What design and measures can answer the question responsibly?", cue: "METHOD LENS · Align design, variables, sampling, measurement, ethics, and analysis.", fields: ["Design and rationale", "Variables, measures, and sample", "Ethical and data-management considerations"] },
    { id: "analysis", name: "Analysis", title: "Analyze the evidence", prompt: "How will observations be prepared, analyzed, checked, and documented?", cue: "TRANSPARENCY LENS · Record analytic decisions, assumptions, exclusions, and uncertainty.", fields: ["Analysis plan", "Assumptions and diagnostics", "Sensitivity or robustness checks"] },
    { id: "interpretation", name: "Interpret", title: "Interpret with restraint", prompt: "What do the findings support, what do they not establish, and what alternatives remain?", cue: "CRITICAL LENS · Separate results, interpretation, causal claims, and speculation.", fields: ["Main findings", "Limitations and alternative explanations", "Generalizability and confidence"] },
    { id: "translation", name: "Translate", title: "Translate responsibly", prompt: "How might the findings inform future research, practice, or prevention?", cue: "IMPACT LENS · Consider implementation, equity, unintended effects, and sustainability.", fields: ["Implications", "Next research step", "Responsible communication plan"] }
  ];

  const SCENARIOS = {
    retrieval: {
      title: "Retrieval practice and delayed recall",
      description: "Synthetic paired observations illustrating an association between the number of low-stakes retrieval sessions and a later recall score.",
      xLabel: "Retrieval practice sessions", yLabel: "Delayed recall score (%)",
      x: [0,1,2,3,1,4,2,5,3,1,4,2,5,3,0,4,5,2],
      y: [42,48,53,62,51,72,58,78,66,45,69,57,83,64,39,75,80,55],
      caveat: "This simulated association does not establish that practice alone caused the score differences. Prior knowledge, time on task, motivation, and measurement conditions could also matter."
    },
    switching: {
      title: "Task switching and completion time",
      description: "Synthetic paired observations exploring whether more context switches are associated with longer task-completion time.",
      xLabel: "Task switches", yLabel: "Completion time (minutes)",
      x: [0,1,2,3,4,5,1,2,3,4,5,0,2,4,3,1,5,2],
      y: [18,20,23,27,29,34,21,25,28,31,38,17,24,33,30,22,36,26],
      caveat: "A positive association is not proof of a causal effect. Task difficulty, experience, interruptions, and measurement conditions may influence both variables."
    },
    sleep: {
      title: "Study schedule and self-reported alertness",
      description: "Synthetic paired observations for practicing scatterplots and correlation. The variables are illustrative and are not health advice or individual assessment.",
      xLabel: "Planned rest opportunity (hours)", yLabel: "Alertness rating (0–10)",
      x: [5,6,7,8,6,7,9,5,8,7,6,9,8,5,7,8,6,9],
      y: [4,5,6,8,5,7,9,3,7,6,5,8,8,4,7,8,5,9],
      caveat: "The data are fictional. A correlation cannot establish direction or causation, and self-reported ratings are not clinical measurements."
    }
  };

  const DEFAULT = { projects: [], evidence: [], fieldnotes: [], journalClub: [], analyses: [], selectedProject: null, importNotice: "" };
  let state = load();
  let activeTab = "overview";
  let activeProjectTab = "blueprint";
  let activeScenario = "retrieval";
  let activeSimulationProject = "";
  let activeMethod = "correlation";

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!saved || typeof saved !== "object") return structuredClone(DEFAULT);
      return {
        projects: Array.isArray(saved.projects) ? saved.projects : [],
        evidence: Array.isArray(saved.evidence) ? saved.evidence : [],
        fieldnotes: Array.isArray(saved.fieldnotes) ? saved.fieldnotes : [],
        journalClub: Array.isArray(saved.journalClub) ? saved.journalClub : [],
        analyses: Array.isArray(saved.analyses) ? saved.analyses : [],
        selectedProject: saved.selectedProject || null
      };
    } catch (error) {
      console.warn("[CorCon Institute] Saved workspace could not be read.", error);
      return structuredClone(DEFAULT);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }));
      return true;
    } catch (error) {
      console.error("[CorCon Institute] Save failed.", error);
      return false;
    }
  }

  function uid() {
    return window.crypto?.randomUUID ? window.crypto.randomUUID() : "cc-" + Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined && text !== null) item.textContent = String(text);
    return item;
  }

  function action(label, handler, secondary = false) {
    const item = node("button", secondary ? "cci-button cci-button-secondary" : "cci-button", label);
    item.type = "button";
    item.addEventListener("click", handler);
    return item;
  }

  function labelInput(labelText, name, options = {}) {
    const wrap = node("label", "cci-field");
    wrap.append(node("span", "", labelText));
    const input = options.multiline ? document.createElement("textarea") : document.createElement("input");
    input.name = name;
    input.required = !!options.required;
    input.placeholder = options.placeholder || "";
    if (options.multiline) input.rows = options.rows || 3;
    else input.type = options.type || "text";
    if (options.maxLength) input.maxLength = options.maxLength;
    if (options.value !== undefined) input.value = options.value;
    wrap.append(input);
    return wrap;
  }

  function selectField(labelText, name, choices) {
    const wrap = node("label", "cci-field");
    wrap.append(node("span", "", labelText));
    const select = document.createElement("select");
    select.name = name;
    choices.forEach(choice => {
      const option = document.createElement("option");
      option.value = choice.value;
      option.textContent = choice.label;
      select.append(option);
    });
    wrap.append(select);
    return wrap;
  }

  function panel(title, description) {
    const box = node("section", "cci-panel");
    box.append(node("p", "cci-kicker", "CORCON INSTITUTE"), node("h3", "", title));
    if (description) box.append(node("p", "cci-muted", description));
    return box;
  }

  function download(filename, content, mime) {
    const url = URL.createObjectURL(new Blob([content], { type: mime || "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function currentProject() {
    return state.projects.find(project => project.id === state.selectedProject) || null;
  }

  function projectProgress(project) {
    const done = CYCLE.filter(step => String(project.blueprint?.[step.id] || "").trim()).length;
    return Math.round(done / CYCLE.length * 100);
  }

  function render() {
    const root = $("#corcon-institute-app");
    if (!root) return;
    root.replaceChildren();

    const hero = node("section", "cci-hero");
    const heroLeft = node("div", "cci-hero-copy");
    heroLeft.append(
      node("p", "cci-kicker", "THE CORCON SIGNATURE METHOD"),
      node("h2", "", "Two lenses. One evidence trail."),
      node("p", "cci-hero-intro", "Cortex asks what may be happening within a system. Context asks how the surrounding world shapes it. CorCon brings both into one disciplined cycle of inquiry, from the first question to responsible translation.")
    );
    const mark = node("div", "cci-lens-mark");
    mark.setAttribute("aria-label", "Cortex and Context research lenses");
    mark.append(node("span", "cci-lens cortex", "CORTEX"), node("span", "cci-lens-divider", "×"), node("span", "cci-lens context", "CONTEXT"));
    hero.append(heroLeft, mark);
    root.append(hero);

    const metrics = node("div", "cci-metrics");
    [
      [state.projects.length, "Research projects"],
      [state.evidence.length, "Evidence records"],
      [state.journalClub.length, "Article appraisals"],
      [state.analyses.length, "Saved analyses"]
    ].forEach(pair => {
      const metric = node("article", "cci-metric");
      metric.append(node("strong", "", pair[0]), node("span", "", pair[1]));
      metrics.append(metric);
    });
    root.append(metrics);
    const instituteTools = node("div", "cci-workspace-actions");
    instituteTools.append(action("Export Institute workspace backup", () => window.CorConInstitute?.exportBackup?.(), true));
    root.append(instituteTools);

    const tabs = node("nav", "cci-tabs");
    tabs.setAttribute("aria-label", "CorCon Institute workspaces");
    [
      ["overview", "Institute Drafts"],
      ["journal", "Journal Club"],
      ["simulation", "Simulation Lab"],
      ["methods", "Methods Compass"]
    ].forEach(([id, title]) => {
      const button = action(title, () => { activeTab = id; render(); }, activeTab !== id);
      button.setAttribute("aria-pressed", String(activeTab === id));
      tabs.append(button);
    });
    root.append(tabs);

    const content = node("div", "cci-content");
    if (activeTab === "overview") renderOverview(content);
    if (activeTab === "journal") renderJournalClub(content);
    if (activeTab === "simulation") renderSimulation(content);
    if (activeTab === "methods") renderMethods(content);
    root.append(content);

    const foot = node("p", "cci-footnote", "Private workspace · Saved to this signed-in CorCon account when account synchronization is available. Export important work as a separate backup.");
    root.append(foot);
  }

  function renderOverview(root) {
    const intro = panel("The Inquiry Cycle", "A research workspace for independent learners, advanced students, educators, and developing scholars. Start with a question; keep the evidence trail visible at every stage.");
    const cycle = node("div", "cci-cycle");
    CYCLE.forEach((step, index) => {
      const item = node("div", "cci-cycle-step");
      item.append(node("span", "cci-step-number", String(index + 1).padStart(2, "0")), node("strong", "", step.name), node("small", "", step.title));
      cycle.append(item);
    });
    intro.append(cycle);
    root.append(intro);

    const sharedPanel = panel("Connected projects from Research Project Studio", "These are the account-backed projects used by the shared CorCon research lifecycle. Open one to continue the same project instead of creating a separate copy in Institute.");
    const sharedProjects = window.CorConAcademicExpansion?.getProjects?.() || [];
    if (!sharedProjects.length) {
      const empty = node("p", "cci-empty", "No shared research projects yet. Create a project in Research Project Studio and it will appear here automatically.");
      const openStudio = action("Create or open a shared project", () => { window.location.hash = "project-studio"; }, true);
      sharedPanel.append(empty, openStudio);
    } else {
      const sharedList = node("div", "cci-project-grid");
      sharedProjects.forEach(project => {
        const card = node("article", "cci-project-card");
        card.append(
          node("p", "cci-kicker", "SHARED PROJECT · " + String(project.stage || "frame").toUpperCase() + " · " + String(project.status || "planning")),
          node("h4", "", project.title),
          node("p", "cci-muted", project.research_question || "Research question not drafted yet.")
        );
        const summary = window.CorConAcademicExpansion?.getProjectSummary?.(project.id) || {};
        card.append(node("small", "cci-muted",
          (summary.completedStages || 0) + "/7 stages · " +
          (summary.evidence || 0) + " evidence · " +
          (summary.fieldnotes || 0) + " fieldnotes · " +
          (summary.publications || 0) + " references · " +
          (summary.portfolio || 0) + " portfolio items"
        ));
        card.append(action("Open in Research Project Studio", () => {
          window.CorConAcademicExpansion?.openProject?.(project.id);
        }));
        sharedList.append(card);
      });
      sharedPanel.append(sharedList);
    }
    root.append(sharedPanel);

    const bridge = panel("Import legacy Research Laboratory browser drafts", "This optional importer copies older browser-local project records into the Institute's local archive. It does not import or replace the current account-backed projects shown above.");
    const bridgeNote = node("p", "cci-muted", "Import is optional, copies only older pnra_suite browser-local records, and never deletes the originals. Current shared Research Project Studio records are displayed separately above.");
    const bridgeButton = action("Import legacy browser drafts", () => {
      const readCollection = key => {
        try {
          const parsed = JSON.parse(localStorage.getItem("pnra_suite_" + key) || "[]");
          return Array.isArray(parsed) ? parsed : [];
        } catch (_) { return []; }
      };
      const legacyProjects = readCollection("research_projects");
      const legacyEvidence = readCollection("research_evidence");
      const legacyJournal = readCollection("research_journal");
      const legacyMilestones = readCollection("research_milestones");
      const idMap = new Map();
      let importedProjects = 0, importedEvidence = 0, importedNotes = 0;
      legacyProjects.forEach(item => {
        const sourceId = String(item.id ?? item.projectId ?? "");
        const existing = state.projects.find(project => project.legacySourceId && project.legacySourceId === sourceId);
        if (existing) { if (sourceId) idMap.set(sourceId, existing.id); return; }
        const project = {
          id: uid(), legacySourceId: sourceId || null,
          title: String(item.title || item.name || "Imported research project"),
          discipline: String(item.discipline || item.subject || "Research Methods"),
          question: String(item.question || item.researchQuestion || item.description || "Imported project record. Review and refine the research question."),
          createdAt: item.createdAt || item.created || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          blueprint: {}, status: "Imported"
        };
        state.projects.push(project);
        if (sourceId) idMap.set(sourceId, project.id);
        importedProjects++;
      });
      const fallbackProject = state.projects[0] || null;
      legacyEvidence.forEach(item => {
        const sourceId = String(item.id ?? "");
        if (sourceId && state.evidence.some(record => record.legacySourceId === sourceId)) return;
        const targetProject = idMap.get(String(item.projectId ?? "")) || fallbackProject?.id || null;
        state.evidence.push({
          id: uid(), legacySourceId: sourceId || null, projectId: targetProject,
          title: String(item.title || item.sourceTitle || "Imported literature source"),
          citation: String(item.citation || item.reference || ""),
          type: String(item.type || item.sourceType || "Empirical study"),
          url: String(item.url || item.identifier || item.doi || ""),
          contribution: String(item.contribution || item.relevance || item.findings || ""),
          limitations: String(item.limitations || item.cautions || ""),
          createdAt: item.addedAt || item.createdAt || new Date().toISOString()
        });
        importedEvidence++;
      });
      [...legacyJournal.map(item => ({...item, legacyKind:"Research journal"})),
       ...legacyMilestones.map(item => ({...item, legacyKind:"Research milestone"}))].forEach(item => {
        const sourceId = String(item.id ?? "");
        if (sourceId && state.fieldnotes.some(note => note.legacySourceId === sourceId)) return;
        const text = String(item.entry || item.note || item.description || item.title || "").trim();
        if (!text) return;
        state.fieldnotes.push({
          id: uid(), legacySourceId: sourceId || null,
          projectId: idMap.get(String(item.projectId ?? "")) || fallbackProject?.id || null,
          type: String(item.kind || item.type || item.legacyKind || "Imported research note"),
          body: text, createdAt: item.createdAt || item.date || new Date().toISOString()
        });
        importedNotes++;
      });
      state.projects.sort((a,b)=>new Date(b.updatedAt||b.createdAt)-new Date(a.updatedAt||a.createdAt));
      save();
      bridgeStatus.textContent = "Import complete: " + importedProjects + " projects, " + importedEvidence + " evidence records, and " + importedNotes + " journal/milestone notes copied. Your original Research Laboratory records remain unchanged.";
      render();
    }, true);
    const bridgeStatus = node("p", "cci-save-status", state.importNotice || "");
    bridge.append(bridgeNote, bridgeButton, bridgeStatus);
    root.append(bridge);

    const create = panel("Create an Institute-only working draft", "These local Institute drafts are retained for compatibility with earlier work. For a project that should share the connected seven-stage lifecycle, evidence, references, fieldnotes, and portfolio, create it in Research Project Studio.");
    const form = node("form", "cci-form cci-project-form");
    form.append(
      labelInput("Working title", "title", { required: true, placeholder: "e.g., Retrieval practice and durable learning" }),
      selectField("Research area", "discipline", [
        { value: "Psychology", label: "Psychology" },
        { value: "Neuroscience", label: "Neuroscience" },
        { value: "Cognitive science", label: "Cognitive science" },
        { value: "Research methods", label: "Research methods" },
        { value: "Statistics", label: "Statistics" },
        { value: "Prevention science", label: "Prevention science" },
        { value: "Interdisciplinary", label: "Interdisciplinary" }
      ]),
      labelInput("Initial research question", "question", { required: true, multiline: true, rows: 2, placeholder: "What would you like to understand or investigate?" })
    );
    const submit = action("Create project", () => {}, false);
    submit.type = "submit";
    form.append(submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = new FormData(form);
      const title = String(values.get("title") || "").trim();
      const question = String(values.get("question") || "").trim();
      if (!title || !question) return;
      const project = {
        id: uid(), title, discipline: String(values.get("discipline") || "Interdisciplinary"), question,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), blueprint: {}, status: "Planning"
      };
      state.projects.unshift(project);
      state.selectedProject = project.id;
      activeProjectTab = "blueprint";
      save();
      render();
    });
    create.append(form);
    root.append(create);

    const projectPanel = panel("Institute-only drafts · local archive", "Earlier Institute drafts remain here and are not automatically synchronized with the account-backed projects shown above. You can continue or export old drafts without replacing them.");
    if (!state.projects.length) {
      projectPanel.append(node("div", "cci-empty", "No projects yet. Create your first project above to open a guided research workspace."));
    } else {
      const grid = node("div", "cci-project-grid");
      state.projects.forEach(project => {
        const card = node("article", "cci-project-card");
        card.append(node("p", "cci-kicker", project.discipline + " · " + project.status), node("h4", "", project.title), node("p", "cci-muted", project.question));
        const track = node("div", "cci-progress-track");
        const fill = node("span", "cci-progress-fill");
        fill.style.width = projectProgress(project) + "%";
        track.append(fill);
        card.append(track, node("small", "cci-muted", projectProgress(project) + "% of the inquiry blueprint drafted"));
        card.append(action("Open project workspace", () => { state.selectedProject = project.id; activeTab = "overview"; activeProjectTab = "blueprint"; save(); render(); }));
        grid.append(card);
      });
      projectPanel.append(grid);
    }
    root.append(projectPanel);

    const project = currentProject();
    if (project) renderProjectWorkspace(root, project);
  }

  function renderProjectWorkspace(root, project) {
    const workspace = panel(project.title, project.discipline + " · Created " + new Date(project.createdAt).toLocaleDateString());
    const header = node("div", "cci-workspace-actions");
    header.append(
      action("Export project brief", () => exportProject(project), true),
      action("Close workspace", () => { state.selectedProject = null; render(); }, true),
      action("Delete project", () => {
        if (!window.confirm("Delete this research project and its linked evidence and fieldnotes? This cannot be undone.")) return;
        state.projects = state.projects.filter(item => item.id !== project.id);
        state.evidence = state.evidence.filter(item => item.projectId !== project.id);
        state.fieldnotes = state.fieldnotes.filter(item => item.projectId !== project.id);
        state.selectedProject = null;
        save();
        render();
      }, true)
    );
    workspace.append(header);
    const progress = node("div", "cci-progress-overview");
    const track = node("div", "cci-progress-track");
    const fill = node("span", "cci-progress-fill");
    fill.style.width = projectProgress(project) + "%";
    track.append(fill);
    progress.append(node("strong", "", projectProgress(project) + "% drafted"), track, node("small", "cci-muted", "Draft completion is not a quality score or ethics approval."));
    workspace.append(progress);

    const subnav = node("nav", "cci-subtabs");
    [["blueprint","Inquiry blueprint"],["evidence","Evidence desk"],["fieldnotes","Fieldnotes"]].forEach(([id, title]) => {
      const button = action(title, () => { activeProjectTab = id; render(); }, activeProjectTab !== id);
      button.setAttribute("aria-pressed", String(activeProjectTab === id));
      subnav.append(button);
    });
    workspace.append(subnav);

    if (activeProjectTab === "blueprint") renderBlueprint(workspace, project);
    if (activeProjectTab === "evidence") renderEvidence(workspace, project);
    if (activeProjectTab === "fieldnotes") renderFieldnotes(workspace, project);
    root.append(workspace);
  }

  function renderBlueprint(root, project) {
    const stepList = node("div", "cci-blueprint-list");
    const select = node("select", "cci-step-select");
    select.setAttribute("aria-label", "Inquiry cycle stage");
    CYCLE.forEach((step, index) => {
      const option = document.createElement("option");
      option.value = step.id;
      option.textContent = String(index + 1).padStart(2, "0") + " · " + step.title;
      select.append(option);
    });
    const selectedId = project.activeStage || "question";
    select.value = selectedId;
    const details = node("section", "cci-stage-card");
    function drawStage() {
      details.replaceChildren();
      const step = CYCLE.find(item => item.id === select.value) || CYCLE[0];
      details.append(node("p", "cci-kicker", step.name.toUpperCase() + " · CORCON INQUIRY CYCLE"), node("h4", "", step.title), node("p", "cci-muted", step.prompt), node("p", "cci-lens-cue", step.cue));
      const form = node("form", "cci-form");
      const inputs = [];
      step.fields.forEach((fieldName, index) => {
        const field = labelInput(fieldName, "field-" + index, { multiline: true, rows: 3, value: (project.blueprint?.[step.id] || {})[String(index)] || "" });
        inputs.push(field);
        form.append(field);
      });
      const saveButton = action("Save stage notes", () => {}, false);
      saveButton.type = "submit";
      form.append(saveButton);
      form.addEventListener("submit", event => {
        event.preventDefault();
        const values = {};
        inputs.forEach((field, index) => { values[String(index)] = field.querySelector("textarea").value.trim(); });
        project.blueprint = project.blueprint || {};
        project.blueprint[step.id] = values;
        project.activeStage = step.id;
        project.updatedAt = new Date().toISOString();
        project.status = step.id === "translation" && Object.values(values).some(Boolean) ? "Synthesis" : "In progress";
        save();
        details.prepend(node("p", "cci-save-status", "Stage notes saved to this project."));
        renderMetricsOnly();
      });
      details.append(form);
      const completion = node("small", "cci-muted", (project.blueprint?.[step.id] && Object.values(project.blueprint[step.id]).some(Boolean)) ? "Draft notes saved for this stage." : "No notes saved for this stage yet.");
      details.append(completion);
    }
    select.addEventListener("change", drawStage);
    drawStage();
    stepList.append(select, details);
    root.append(stepList);
  }

  function renderEvidence(root, project) {
    const box = panel("Evidence desk", "Record what a source contributes and what it cannot establish. Evidence records are linked to this research project.");
    const form = node("form", "cci-form cci-evidence-form");
    form.append(
      labelInput("Source title", "title", { required: true, placeholder: "Article or book title" }),
      labelInput("Authors and year", "citation", { placeholder: "Author, A. A. (Year)" }),
      selectField("Source type", "type", [
        { value: "Empirical study", label: "Empirical study" },
        { value: "Systematic review", label: "Systematic review" },
        { value: "Meta-analysis", label: "Meta-analysis" },
        { value: "Theory or conceptual paper", label: "Theory or conceptual paper" },
        { value: "Methodological paper", label: "Methodological paper" },
        { value: "Professional guidance", label: "Professional guidance" }
      ]),
      labelInput("DOI or stable URL", "url", { placeholder: "https://doi.org/…" }),
      labelInput("Main contribution", "contribution", { multiline: true, rows: 2 }),
      labelInput("Limitations or cautions", "limitations", { multiline: true, rows: 2 })
    );
    const add = action("Add evidence record", () => {});
    add.type = "submit";
    form.append(add);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = new FormData(form);
      const title = String(values.get("title") || "").trim();
      if (!title) return;
      state.evidence.unshift({
        id: uid(), projectId: project.id, title,
        citation: String(values.get("citation") || "").trim(),
        type: String(values.get("type") || "Empirical study"),
        url: String(values.get("url") || "").trim(),
        contribution: String(values.get("contribution") || "").trim(),
        limitations: String(values.get("limitations") || "").trim(),
        createdAt: new Date().toISOString()
      });
      save();
      render();
    });
    box.append(form);
    const records = state.evidence.filter(item => item.projectId === project.id);
    const list = node("div", "cci-evidence-list");
    if (!records.length) list.append(node("p", "cci-empty", "No evidence records have been linked to this project yet."));
    records.forEach(record => {
      const card = node("article", "cci-evidence-card");
      card.append(node("p", "cci-kicker", record.type), node("h4", "", record.title));
      if (record.citation) card.append(node("p", "cci-muted", record.citation));
      if (record.contribution) card.append(node("p", "", "Contribution: " + record.contribution));
      if (record.limitations) card.append(node("p", "cci-muted", "Limitations: " + record.limitations));
      if (record.url && /^https?:\/\//i.test(record.url)) {
        const link = node("a", "", "Open source");
        link.href = record.url; link.target = "_blank"; link.rel = "noopener noreferrer";
        card.append(link);
      }
      card.append(action("Remove record", () => {
        state.evidence = state.evidence.filter(item => item.id !== record.id);
        save(); render();
      }, true));
      list.append(card);
    });
    box.append(list);
    root.append(box);
  }

  function renderFieldnotes(root, project) {
    const box = panel("Research fieldnotes", "Keep a dated record of decisions, questions, analytic changes, unexpected observations, and next actions. Use synthetic or appropriately approved material only.");
    const form = node("form", "cci-form");
    form.append(
      selectField("Entry type", "type", [
        { value: "Decision", label: "Research decision" },
        { value: "Observation", label: "Observation" },
        { value: "Question", label: "Open question" },
        { value: "Analysis", label: "Analysis note" },
        { value: "Next step", label: "Next step" }
      ]),
      labelInput("Entry", "body", { required: true, multiline: true, rows: 4, placeholder: "Record what happened, why it matters, and what should happen next." })
    );
    const add = action("Save fieldnote", () => {});
    add.type = "submit"; form.append(add);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = new FormData(form);
      const body = String(values.get("body") || "").trim();
      if (!body) return;
      state.fieldnotes.unshift({ id: uid(), projectId: project.id, type: String(values.get("type")), body, createdAt: new Date().toISOString() });
      save(); render();
    });
    box.append(form);
    const list = node("div", "cci-note-list");
    const notes = state.fieldnotes.filter(item => item.projectId === project.id);
    if (!notes.length) list.append(node("p", "cci-empty", "No fieldnotes recorded yet."));
    notes.forEach(note => {
      const item = node("article", "cci-note-card");
      item.append(node("p", "cci-kicker", note.type + " · " + new Date(note.createdAt).toLocaleString()), node("p", "", note.body));
      list.append(item);
    });
    box.append(list);
    root.append(box);
  }

async function linkJournalAppraisal(item){
    const api = window.CorConAcademicExpansion;
    if (!api?.addProjectEvidence) throw new Error("The shared research workspace is not ready yet.");
    const citation = String(item.citation || "").trim();
    const urlMatch = citation.match(/https?:\/\/\S+/i);
    const doiMatch = citation.match(/10\.\d{4,9}\/\S+/i);
    const doiUrl = urlMatch ? urlMatch[0].replace(/[),.;]+$/, "") : (doiMatch ? "https://doi.org/" + doiMatch[0].replace(/[),.;]+$/, "") : "");
    return api.addProjectEvidence(item.projectId, {
      title: item.title,
      authors: "",
      source_type: "journal article",
      doi_url: doiUrl,
      design_sample: [item.design, item.measures ? "Measures and analysis: " + item.measures : ""].filter(Boolean).join("\n\n"),
      central_finding: [
        "Main findings: " + item.findings,
        item.strengths ? "Strengths: " + item.strengths : "",
        item.generalizability ? "Generalizability and context: " + item.generalizability : ""
      ].filter(Boolean).join("\n\n"),
      limitations: item.limitations,
      project_relevance: [
        "Research question or aim: " + item.aim,
        item.nextStudy ? "Next study: " + item.nextStudy : ""
      ].filter(Boolean).join("\n\n")
    });
  }

  function renderJournalClub(root) {
    const box = panel("CorCon Journal Club", "Move beyond abstract skimming. Appraise the research question, design, sample, measures, analysis, findings, limitations, and the claims the evidence can support. An appraisal can also be attached to a shared research project as a source record.");
    const form = node("form", "cci-form cci-journal-form");
    const sharedProjects = window.CorConAcademicExpansion?.getProjects?.() || [];
    form.append(
      labelInput("Article title", "title", { required: true }),
      labelInput("Citation or DOI", "citation", {}),
      selectField("Attach to shared research project (optional)", "projectId", [
        { value: "", label: "Keep this appraisal in Journal Club only" },
        ...sharedProjects.map(project => ({ value: project.id, label: project.title }))
      ]),
      labelInput("Research question or aim", "aim", { required: true, multiline: true }),
      labelInput("Design and sample", "design", { multiline: true }),
      labelInput("Measures and analysis", "measures", { multiline: true }),
      labelInput("Main findings", "findings", { required: true, multiline: true }),
      labelInput("Strengths", "strengths", { multiline: true }),
      labelInput("Limitations and possible bias", "limitations", { required: true, multiline: true }),
      labelInput("Generalizability and context", "generalizability", { multiline: true }),
      labelInput("What should the next study investigate?", "nextStudy", { multiline: true })
    );
    const add = action("Save article appraisal", () => {});
    add.type = "submit";
    form.append(add);
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const values = new FormData(form);
      const item = { id: uid(), createdAt: new Date().toISOString() };
      ["title","citation","aim","design","measures","findings","strengths","limitations","generalizability","nextStudy"].forEach(key => item[key] = String(values.get(key) || "").trim());
      if (!item.title || !item.aim || !item.findings || !item.limitations) return;
      item.projectId = String(values.get("projectId") || "");
      if (item.projectId) {
        try {
          const linked = await linkJournalAppraisal(item);
          item.sharedEvidenceId = linked.id;
          item.projectLinkStatus = "linked";
        } catch (error) {
          box.append(node("p", "cci-save-status", "The appraisal was not saved because its shared project evidence could not be created: " + (error.message || "Unknown error")));
          return;
        }
      }
      state.journalClub.unshift(item);
      save();
      render();
    });
    box.append(form);
    const list = node("div", "cci-journal-list");
    if (!state.journalClub.length) list.append(node("p", "cci-empty", "Your article appraisals will appear here."));
    const currentProjects = window.CorConAcademicExpansion?.getProjects?.() || [];
    state.journalClub.forEach(item => {
      const card = node("article", "cci-journal-card");
      card.append(node("p", "cci-kicker", new Date(item.createdAt).toLocaleDateString()), node("h4", "", item.title));
      if (item.citation) card.append(node("p", "cci-muted", item.citation));
      card.append(node("p", "", "Main findings: " + item.findings), node("p", "cci-muted", "Limitations: " + item.limitations));
      if (item.projectId) {
        const linkedProject = currentProjects.find(project => project.id === item.projectId);
        const projectMessage = !linkedProject
          ? "The shared project was removed. This Journal Club appraisal remains preserved in Institute."
          : item.projectLinkStatus === "linked"
            ? "Saved as evidence in shared project: " + linkedProject.title
            : "The shared project evidence link is not currently available.";
        card.append(node("p", "cci-muted", projectMessage));
        if (linkedProject) card.append(action("Open shared project", () => window.CorConAcademicExpansion?.openProject?.(item.projectId), true));
      }
      card.append(action("Export appraisal", () => {
        const body = ["# " + item.title, "", item.citation, item.projectId ? "Linked project: " + (currentProjects.find(project => project.id === item.projectId)?.title || item.projectId) : "", "", "## Research question", item.aim, "", "## Design and sample", item.design, "", "## Measures and analysis", item.measures, "", "## Findings", item.findings, "", "## Strengths", item.strengths, "", "## Limitations", item.limitations, "", "## Generalizability and context", item.generalizability, "", "## Next study", item.nextStudy].join("\n");
        download("corcon-journal-appraisal.md", body, "text/markdown;charset=utf-8");
      }, true));
      card.append(action("Delete appraisal", () => {
        if (!window.confirm("Delete this article appraisal from Journal Club? A linked evidence record in Research Project Studio is kept so project history is not silently removed.")) return;
        state.journalClub = state.journalClub.filter(row => row.id !== item.id); save(); render();
      }, true));
      list.append(card);
    });
    box.append(list);
    root.append(box);
  }

    function mean(values) { return values.reduce((sum, value) => sum + value, 0) / values.length; }
  function pearson(x, y) {
    const mx = mean(x), my = mean(y);
    const numerator = x.reduce((sum, value, index) => sum + (value - mx) * (y[index] - my), 0);
    const denominator = Math.sqrt(x.reduce((sum, value) => sum + (value - mx) ** 2, 0) * y.reduce((sum, value) => sum + (value - my) ** 2, 0));
    return denominator ? numerator / denominator : NaN;
  }

async function linkSimulationAnalysis(item) {
    const api = window.CorConAcademicExpansion;
    if (!api?.addProjectFieldnote) throw new Error("The shared research workspace is not ready yet.");
    const body = [
      "SIMULATED TEACHING DATA ONLY. This is a statistical practice exercise, not participant data, an empirical result, or evidence about a real population.",
      "Dataset: " + item.title,
      "Observations: " + item.observations,
      "Pearson correlation (r): " + item.r.toFixed(3),
      "Coefficient of determination (r²): " + item.r2.toFixed(3),
      "Regression slope: " + item.slope.toFixed(3),
      "Regression intercept: " + item.intercept.toFixed(3),
      "Use this note to practice interpretation and identify assumptions. Correlation does not establish causation."
    ].join("\n\n");
    return api.addProjectFieldnote(item.projectId, {
      title: "Synthetic analysis rehearsal: " + item.title,
      note_type: "observation",
      body
    });
  }

  function renderSimulation(root) {
    const box = panel("Synthetic Data Laboratory", "Practice choosing an analysis, reading a relationship, and explaining uncertainty. Every dataset is simulated for teaching. It is not participant data and must not be presented as a real study.");
    const controls = node("div", "cci-toolbar");
    const scenario = selectField("Teaching dataset", "scenario", Object.entries(SCENARIOS).map(([value, item]) => ({ value, label: item.title })));
    scenario.querySelector("select").value = activeScenario;
    scenario.querySelector("select").addEventListener("change", event => { activeScenario = event.target.value; render(); });
    const sharedProjects = window.CorConAcademicExpansion?.getProjects?.() || [];
    if (!sharedProjects.some(project => project.id === activeSimulationProject)) activeSimulationProject = "";
    const projectField = selectField("Attach the exercise to a shared project (optional)", "projectId", [
      { value: "", label: "Save in Institute only" },
      ...sharedProjects.map(project => ({ value: project.id, label: project.title }))
    ]);
    const projectSelect = projectField.querySelector("select");
    projectSelect.value = activeSimulationProject;
    projectSelect.addEventListener("change", event => { activeSimulationProject = event.target.value; });
    controls.append(scenario, projectField);
    const data = SCENARIOS[activeScenario];
    box.append(controls, node("h4", "", data.title), node("p", "cci-muted", data.description));

    const stats = node("div", "cci-analysis-stats");
    if (activeScenario === "retrieval" || activeScenario === "switching" || activeScenario === "sleep") {
      const r = pearson(data.x, data.y);
      const slope = data.x.reduce((sum, value, index) => sum + (value - mean(data.x)) * (data.y[index] - mean(data.y)), 0) /
        data.x.reduce((sum, value) => sum + (value - mean(data.x)) ** 2, 0);
      const intercept = mean(data.y) - slope * mean(data.x);
      const r2 = r * r;
      [["Observations", data.x.length], ["Pearson correlation (r)", r.toFixed(3)], ["Coefficient of determination (r²)", r2.toFixed(3)], ["Regression slope", slope.toFixed(3)], ["Regression intercept", intercept.toFixed(3)]].forEach(pair => {
        const card = node("article", "cci-analysis-stat");
        card.append(node("strong", "", pair[1]), node("span", "", pair[0]));
        stats.append(card);
      });
      box.append(stats, drawScatter(data));
      const methodNote = node("p", "cci-method-note", "Interpretation: r describes the direction and strength of a linear association. r² describes the proportion of sample variation around the mean accounted for by the fitted linear relationship. Neither statistic establishes causation.");
      box.append(methodNote);
      const saveButton = action("Save this analysis to my workspace", async () => {
        saveButton.disabled = true;
        const item = {
          id: uid(), scenario: activeScenario, title: data.title,
          observations: data.x.length, r, r2, slope, intercept,
          createdAt: new Date().toISOString(), synthetic: true,
          projectId: activeSimulationProject || null,
          projectLinkStatus: activeSimulationProject ? "pending" : "local"
        };
        state.analyses.unshift(item);
        save();
        if (item.projectId) {
          try {
            const note = await linkSimulationAnalysis(item);
            item.sharedFieldnoteId = note.id;
            item.projectLinkStatus = "linked";
            item.projectLinkError = "";
          } catch (error) {
            item.projectLinkStatus = "failed";
            item.projectLinkError = error.message || "The shared project note could not be saved.";
          }
          save();
        }
        render();
      });
      box.append(saveButton);
    }
    box.append(node("p", "cci-caution", data.caveat));
    const saved = panel("Saved simulation analyses", "Saved calculations remain labelled as synthetic teaching exercises. An optional shared-project link creates an explicitly labelled rehearsal fieldnote, never a research result.");
    if (!state.analyses.length) saved.append(node("p", "cci-empty", "No simulation analyses saved yet."));
    const currentProjects = window.CorConAcademicExpansion?.getProjects?.() || [];
    state.analyses.forEach(item => {
      const row = node("article", "cci-evidence-card");
      row.append(node("strong", "", item.title), node("p", "cci-muted", "r = " + item.r.toFixed(3) + " · r² = " + item.r2.toFixed(3) + " · " + new Date(item.createdAt).toLocaleString() + " · SYNTHETIC DATA"));
      if (item.projectId) {
        const linkedProject = currentProjects.find(project => project.id === item.projectId);
        const status = !linkedProject
          ? "The shared project was removed. This synthetic teaching analysis remains preserved in Institute only."
          : item.projectLinkStatus === "linked"
            ? "Synthetic rehearsal fieldnote saved in " + linkedProject.title
            : item.projectLinkStatus === "failed"
              ? "Shared link not saved: " + String(item.projectLinkError || "Unknown error")
              : "Shared project note is pending.";
        row.append(node("p", "cci-muted", status));
        if (linkedProject) row.append(action("Open shared project", () => window.CorConAcademicExpansion?.openProject?.(item.projectId), true));
      } else {
        row.append(node("p", "cci-muted", "Saved in Institute only; no shared project link."));
      }
      saved.append(row);
    });
    root.append(box, saved);
  }

    function drawScatter(data) {
    const wrap = node("div", "cci-chart-wrap");
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 640 310");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Scatterplot of " + data.xLabel + " and " + data.yLabel + " using synthetic data");
    const left = 58, right = 615, top = 18, bottom = 247;
    const minX = Math.min(...data.x), maxX = Math.max(...data.x), minY = Math.min(...data.y), maxY = Math.max(...data.y);
    const px = value => left + (value - minX) / ((maxX - minX) || 1) * (right - left);
    const py = value => bottom - (value - minY) / ((maxY - minY) || 1) * (bottom - top);
    const axis = document.createElementNS(svgNS, "path");
    axis.setAttribute("d", "M " + left + " " + top + " V " + bottom + " H " + right);
    axis.setAttribute("fill", "none"); axis.setAttribute("stroke", "currentColor"); axis.setAttribute("stroke-width", "1.5"); svg.append(axis);
    data.x.forEach((value, index) => {
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", px(value)); dot.setAttribute("cy", py(data.y[index])); dot.setAttribute("r", "5");
      dot.setAttribute("class", "cci-chart-dot");
      svg.append(dot);
    });
    const xLabel = document.createElementNS(svgNS, "text");
    xLabel.setAttribute("x", (left + right) / 2); xLabel.setAttribute("y", "290"); xLabel.setAttribute("text-anchor", "middle"); xLabel.textContent = data.xLabel;
    const yLabel = document.createElementNS(svgNS, "text");
    yLabel.setAttribute("x", "12"); yLabel.setAttribute("y", "12"); yLabel.textContent = data.yLabel;
    svg.append(xLabel, yLabel);
    wrap.append(svg);
    return wrap;
  }

  function renderMethods(root) {
    const box = panel("Methods Compass", "Choose a method because it fits the research question and design, not because it is familiar or available in a software menu.");
    const options = [
      ["Describe a distribution or sample", "Descriptive statistics", "Summarize central tendency, spread, shape, and missingness before inferential analysis."],
      ["Estimate a relationship between measured variables", "Correlation or regression", "Use correlation for association and regression for a specified prediction model; address confounding and model assumptions."],
      ["Compare outcomes between groups", "t-test, ANOVA, or a justified alternative", "Select independent, paired, or repeated-measures methods to match the design and dependence structure."],
      ["Investigate frequencies or categorical association", "Chi-square or exact methods", "Check expected counts, independence, sampling design, and whether categories were specified appropriately."],
      ["Understand experiences, meaning, or processes", "Qualitative methods", "Use a transparent sampling, interview or text approach, analytic framework, reflexivity, and evidence trail."],
      ["Understand a complex question from multiple angles", "Mixed-methods design", "Specify why qualitative and quantitative strands are both needed and how their results will be integrated."],
      ["Evaluate an intervention or program", "Experimental or quasi-experimental evaluation", "Define outcomes, comparison strategy, implementation context, time horizon, and plausible alternative explanations."],
      ["Synthesize a body of research", "Systematic review or meta-analysis", "Prespecify eligibility, search, screening, quality appraisal, synthesis, heterogeneity, and publication-bias considerations."]
    ];
    const grid = node("div", "cci-method-grid");
    options.forEach(item => {
      const card = node("article", "cci-method-card");
      card.append(node("p", "cci-kicker", item[0]), node("h4", "", item[1]), node("p", "cci-muted", item[2]));
      grid.append(card);
    });
    box.append(grid);
    const note = node("p", "cci-caution", "A method recommendation is a starting point, not a substitute for checking assumptions, data structure, measurement quality, ethical constraints, and specialist guidance.");
    box.append(note);
    root.append(box);
  }

  function exportProject(project) {
    const lines = [
      "# " + project.title, "",
      "**Discipline:** " + project.discipline,
      "**Status:** " + project.status,
      "**Created:** " + project.createdAt, "",
      "## Initial research question", project.question, ""
    ];
    CYCLE.forEach(step => {
      lines.push("## " + step.title, "");
      const fields = project.blueprint?.[step.id] || {};
      step.fields.forEach((label, index) => {
        lines.push("### " + label, fields[String(index)] || "_Not drafted_", "");
      });
    });
    lines.push("## Evidence records", "");
    state.evidence.filter(item => item.projectId === project.id).forEach(item => {
      lines.push("### " + item.title, item.citation || "", "- Type: " + item.type, "- Contribution: " + (item.contribution || "Not recorded"), "- Limitations: " + (item.limitations || "Not recorded"), item.url || "", "");
    });
    lines.push("## Fieldnotes", "");
    state.fieldnotes.filter(item => item.projectId === project.id).forEach(item => lines.push("- " + item.createdAt + " · " + item.type + ": " + item.body));
    lines.push("", "_Prepared in CorCon Institute. This export is a working draft, not ethics approval or a validated research finding._");
    download("corcon-research-project-" + project.id + ".md", lines.join("\n"), "text/markdown;charset=utf-8");
  }

  function renderMetricsOnly() {
    // Re-rendering the full page also refreshes derived project metrics and saved state.
    render();
  }

  let globalSearchRoot = null;
  function buildSearchIndex() {
    const records = [];
    const curriculum = window.CurriculumModule;
    (curriculum?.getCourses?.() || []).forEach(course => {
      records.push({ kind: "Course", title: course.title, detail: course.department + " · " + course.level, route: "curriculum", courseId: course.id });
      (course.modules || []).forEach(module => (module.lessons || []).forEach(lesson => {
        records.push({ kind: "Lesson", title: lesson.title, detail: course.title + " · " + module.title, route: "curriculum", courseId: course.id, lessonId: lesson.id });
      }));
    });
    (window.AcademyVocabulary?.getTerms?.() || []).forEach(term => {
      records.push({ kind: "Vocabulary", title: term.term, detail: term.category + " · " + term.level, route: "flashcards", term: term.term });
    });
    return records;
  }

  function installGlobalSearch() {
    if (globalSearchRoot || !document.querySelector(".header-status")) return;
    const launch = node("button", "cci-search-launch", "Search CorCon");
    launch.type = "button";
    launch.setAttribute("aria-keyshortcuts", "Control+K Meta+K");
    document.querySelector(".header-status").append(launch);

    const overlay = node("div", "cci-search-overlay");
    overlay.hidden = true;
    overlay.innerHTML = '<section class="cci-search-dialog" role="dialog" aria-modal="true" aria-labelledby="cci-search-title"><div class="cci-search-heading"><div><p class="cci-kicker">CORCON INDEX</p><h2 id="cci-search-title">Find a concept, course, or lesson</h2></div><button type="button" class="cci-search-close" aria-label="Close search">×</button></div><label class="cci-search-input-label" for="cci-search-input">Search the academy</label><input id="cci-search-input" type="search" autocomplete="off" placeholder="Try: memory, regression, neuroscience…" /><p class="cci-search-hint">Keyboard shortcut: Ctrl/⌘ + K · Esc closes search</p><div class="cci-search-results" id="cci-search-results" role="listbox" aria-label="Search results"></div></section>';
    document.body.append(overlay);
    globalSearchRoot = overlay;
    const input = overlay.querySelector("#cci-search-input");
    const results = overlay.querySelector("#cci-search-results");
    const close = () => { overlay.hidden = true; launch.focus(); };
    overlay.querySelector(".cci-search-close").addEventListener("click", close);
    overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
    function drawResults() {
      results.replaceChildren();
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        results.append(node("p", "cci-search-empty", "Enter at least two characters to search courses, lessons, and the academic glossary."));
        return;
      }
      const index = buildSearchIndex();
      const matches = index.filter(item => (item.title + " " + item.detail).toLowerCase().includes(query)).slice(0, 35);
      if (!matches.length) {
        results.append(node("p", "cci-search-empty", "No matching result. Try a broader scientific term or another spelling."));
        return;
      }
      matches.forEach(item => {
        const button = node("button", "cci-search-result");
        button.type = "button";
        button.setAttribute("role", "option");
        const type = node("span", "cci-search-kind", item.kind);
        const title = node("strong", "", item.title);
        const detail = node("small", "", item.detail);
        button.append(type, title, detail);
        button.addEventListener("click", () => {
          close();
          if (item.courseId) {
            document.querySelector('a[href="#curriculum"]')?.click();
            if (item.lessonId) {
              window.CurriculumModule?.openCourse(item.courseId);
              window.CurriculumModule?.openLesson(item.lessonId);
            } else window.CurriculumModule?.openCourse(item.courseId);
          } else if (item.kind === "Vocabulary") {
            window.CorConSearchSelection = { type: "vocabulary", term: item.term };
            document.querySelector('a[href="#encyclopedia"]')?.click();
            window.AcademyVocabularyExplorer?.searchTerm?.(item.term);
          }
        });
        results.append(button);
      });
    }
    input.addEventListener("input", drawResults);
    launch.addEventListener("click", () => {
      overlay.hidden = false;
      input.value = "";
      drawResults();
      input.focus();
    });
    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        launch.click();
      } else if (event.key === "Escape" && !overlay.hidden) close();
    });
    drawResults();
  }

  function initialize() {
    const root = $("#corcon-institute-app");
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";
    installGlobalSearch();
    render();
    console.info("[CorCon Institute] Research Studio, Journal Club, Simulation Lab, and Methods Compass initialized.");
  }

  window.CorConInstitute = {
    refresh: render,
    getCounts: () => ({
      projects: state.projects.length,
      evidence: state.evidence.length,
      appraisals: state.journalClub.length,
      analyses: state.analyses.length
    }),
    exportBackup: () => download("corcon-institute-backup.json", JSON.stringify(state, null, 2), "application/json;charset=utf-8")
  };

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
  document.addEventListener("corcon:research-projects-ready", () => {
    if (activeTab === "overview") render();
  });
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#corcon-institute") render();
  });
})();
