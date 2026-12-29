"use strict";

const fs = require("node:fs");
const errors = [];
const read = path => fs.readFileSync(path, "utf8");
const check = (ok, message) => { if (!ok) errors.push(message); };

const html = read("index.html");
const auth = read("supabase-auth.js");
const routes = read("script.js");
const navigation = read("corcon-navigation-experience.js");
const app = read("corcon-academic-expansion.js");
const css = read("corcon-academic-expansion.css");
const migration = read("supabase/migrations/202612290026_corcon_research_pathway_and_scholar_workspaces.sql").toLowerCase().replace(/\\s+/g, " ");

const pages = [
  ["research-pathway", "research-pathway-app", "Research Pathway"],
  ["project-studio", "project-studio-app", "Research Project Studio"],
  ["fieldnotes", "fieldnotes-app", "Research Fieldnotes"],
  ["journal-center", "journal-center-app", "Journal &amp; Publications"],
  ["researcher-profile", "researcher-profile-app", "Researcher Profile"],
  ["neuroscience-explorer", "neuroscience-explorer-app", "Interactive Neuroscience Explorer"]
];
const tables = [
  ["corcon_pathway_progress", "user_id"],
  ["corcon_research_projects", "owner_id"],
  ["corcon_research_evidence", "owner_id"],
  ["corcon_research_fieldnotes", "owner_id"],
  ["corcon_researcher_profiles", "user_id"],
  ["corcon_portfolio_items", "owner_id"],
  ["corcon_publication_records", "owner_id"]
];

check(auth.includes("corcon-academic-expansion.js?v="), "Research workspace module must load through a versioned authenticated script reference.");
check(html.includes("corcon-academic-expansion.css?v="), "Research workspace styles must load through a versioned stylesheet reference.");
check(html.includes('id="academy-navigation"') && html.includes('id="main-content"'), "Academy navigation and main content mounts must exist.");
for (const [page, mount, label] of pages) {
  check(html.includes('id="' + page + '"'), "Static page section is missing: " + page);
  check(html.includes('id="' + mount + '"'), "Static application mount is missing: " + mount);
  check(html.includes('href="#' + page + '"'), "Navigation link is missing: " + page);
  check(routes.includes('"' + page + '"') || routes.includes(page + ":"), "Central route registry is missing: " + page);
  check(app.includes('["' + page + '"') || app.includes('["' + page + '",'), "Workspace module does not declare page: " + page);
}
for (const [table, owner] of tables) {
  check(migration.includes("create table if not exists public." + table), "Migration 026 does not create " + table + ".");
  check(migration.includes("alter table public." + table + " enable row level security"), "RLS is not enabled for " + table + ".");
  check(migration.includes("create policy " + table + "_owner_all on public." + table), "Owner policy is missing for " + table + ".");
  check(migration.includes(owner + "=auth.uid()"), "Owner policy does not bind " + table + " to auth.uid().");
  check(app.includes('from("' + table + '")'), "Workspace client does not use " + table + ".");
}
for (const feature of [
  "function loadData()", "function renderPathway(", "function renderProjects(",
  "function renderBrain(", "function renderJournal(", "function renderProfile(",
  "function renderNotes(", "function initialize()"
]) check(app.includes(feature), "Research workspace implementation is missing " + feature + ".");
check(app.includes("Research Integrity & Open Science") && app.includes("publication bias"), "The Research Pathway must link to the separate Advanced Research Integrity and Open Science course.");
check(app.includes("data-cx-retry") && app.includes("initializing=false") && app.includes("initialized=false"), "Database setup failures must leave the research workspaces retryable without a full page reload.");
for (const action of [".upsert(", ".insert(", ".update(", ".delete(", "corcon-inquiry-cycle", "corcon:academy-ready"]) {
  check(app.includes(action), "Research workspace persistence/lifecycle action is missing " + action + ".");
}
check(migration.includes("revoke all on public.corcon_pathway_progress") &&
  migration.includes("from anon,public") &&
  migration.includes("grant select,insert,update,delete") &&
  migration.includes("to authenticated"),
  "Migration 026 must revoke anonymous/PUBLIC access and grant explicit authenticated CRUD.");
check(css.includes(".cx-hero") && css.includes(".cx-panel") && css.includes("@media"),
  "Research workspace styles must include shared components and responsive rules.");

if (errors.length) {
  errors.forEach(error => console.error("[research-workspace-audit] ERROR: " + error));
  process.exit(1);
}
console.log("[research-workspace-audit] Six research destinations, seven owner-scoped tables, persistence operations, route mounts, and responsive styles passed.");
console.log("[research-workspace-audit] This static audit does not replace live database or cross-account testing.");
