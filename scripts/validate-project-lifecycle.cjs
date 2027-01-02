"use strict";

const fs = require("node:fs");
const errors = [];
const read = path => fs.readFileSync(path, "utf8");
const check = (ok, message) => { if (!ok) errors.push(message); };

const app = read("corcon-academic-expansion.js");
const institute = read("corcon-institute.js");
const auth = read("supabase-auth.js");
const html = read("index.html");
const css = read("corcon-academic-expansion.css");
const migration = read("supabase/migrations/202701010029_corcon_research_project_lifecycle.sql")
  .toLowerCase().replace(/\s+/g, " ");

check(auth.includes('corcon-academic-expansion.js?v=project-journal-simulation-link-20270101'),
  "The authenticated bootstrap must load the connected research lifecycle module.");
check(auth.includes('corcon-institute.js?v=shared-research-workflows-v3-20270101'),
  "The authenticated bootstrap must load the Institute shared-project bridge.");
check(html.includes("corcon-academic-expansion.css?v=connected-research-lifecycle-20270101"),
  "The application shell must load the lifecycle styles.");

for (const stage of ["frame", "context", "evidence", "design", "analysis", "interpret", "translate"]) {
  check(app.includes('["' + stage + '"') || app.includes('"' + stage + '"'),
    "The project lifecycle is missing stage " + stage + ".");
  check(migration.includes("'" + stage + "'"),
    "The lifecycle database constraint is missing stage " + stage + ".");
}

for (const table of [
  "corcon_research_project_stages",
  "corcon_publication_records",
  "corcon_portfolio_items"
]) {
  check(migration.includes("public." + table), "Migration 029 is missing " + table + ".");
}
check(migration.includes("alter table public.corcon_publication_records add column if not exists project_id"),
  "Publication records must support a linked research project.");
check(migration.includes("alter table public.corcon_portfolio_items add column if not exists project_id"),
  "Portfolio artifacts must support a linked research project.");
check(migration.includes("alter table public.corcon_research_project_stages enable row level security"),
  "Project lifecycle stage records must have RLS enabled.");
check(migration.includes("owner_id=auth.uid()") && migration.includes("exists ( select 1 from public.corcon_research_projects"),
  "Lifecycle stage ownership must be checked against the owning research project.");
check(migration.includes("grant select,insert,update,delete on public.corcon_research_project_stages to authenticated"),
  "Authenticated users must receive explicit stage-record CRUD grants.");
check(migration.includes("drop policy if exists corcon_publication_records_owner_all") &&
  migration.includes("drop policy if exists corcon_portfolio_items_owner_all"),
  "Project-linked publication and portfolio policies must be replaced with project-owner-aware policies.");

for (const feature of [
  "function lifecycleMarkup(", "function bindLifecycle(", "function syncProjectSelectors(", "syncProjectSelectors();", "lifecycleSchemaAvailable",
  'from("corcon_research_project_stages")', "data-lifecycle-stage",
  "cx-lifecycle-form", "is_complete", "completed_at",
  'row.project_id=f.get("project_id")||null',
  "data-open-project", "data-open-portfolio-project",
  "central_finding", "design_sample", "project_relevance",
  "projectStages,pathway", "getProjectSummary:id=>", "getProjects:()=>", "openProject:id=>",
  "corcon:research-projects-ready"
]) check(app.includes(feature), "Project lifecycle implementation is missing " + feature + ".");
for (const feature of [
  "Connected projects from Research Project Studio",
  "Institute-only working draft",
  "Institute-only drafts · local archive",
  "getProjects?.()", "getProjectSummary?.(project.id)",
  "openProject?.(project.id)", "corcon:research-projects-ready", "async function linkJournalAppraisal(",
  "async function linkSimulationAnalysis(", "SIMULATED TEACHING DATA ONLY",
  "An appraisal can also be attached to a shared research project as a source record.", "Attach to shared research project (optional)",
  "Shared project link is not currently available."
]) check(institute.toLowerCase().includes(feature.toLowerCase()), "CorCon Institute shared-project bridge is missing " + feature + ".");
for (const feature of [
  "addProjectEvidence", "addProjectFieldnote",
  "SIMULATED TEACHING DATA ONLY", "projectLinkStatus",
  'window.location.hash === "#corcon-institute"',
  "sharedProjects.some(project => project.id === activeSimulationProject)"
]) check(institute.includes(feature), "Institute research artifacts are not connected to shared projects: " + feature + ".");
check(app.includes("addProjectEvidence:async") && app.includes("addProjectFieldnote:async"),
  "The shared research workspace is missing Institute evidence and fieldnote bridge operations.");

check(app.includes('if(stageResult.error.code!=="42P01")') && app.includes("Your existing research workspaces remain available"),
  "The application must remain usable if migration 029 has not yet been applied.");
for (const selector of [
  ".cx-lifecycle", ".cx-lifecycle-stages", ".cx-lifecycle-detail",
  ".cx-lifecycle-connections", ".cx-evidence-form", "body[data-theme$=\"-dark\"] .cx-lifecycle"
]) check(css.includes(selector), "Lifecycle responsive/theme styling is missing " + selector + ".");

if (errors.length) {
  errors.forEach(error => console.error("[project-lifecycle-audit] ERROR: " + error));
  process.exit(1);
}
console.log("[project-lifecycle-audit] Seven research stages, account-owned persistence, project-linked evidence/publications/portfolio, migration fallback, and responsive theme styles passed.");
console.log("[project-lifecycle-audit] Static checks do not replace execution of migration 029 or signed-in browser verification.");
