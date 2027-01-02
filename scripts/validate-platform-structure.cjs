"use strict";
const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
const errors = [];
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const exists = file => fs.existsSync(path.join(root, file));
const check = (condition, message) => { if (!condition) errors.push(message); };
const html = read("index.html");
const loader = read("supabase-auth.js");
const adminFunction = read("supabase/functions/corcon-admin/index.ts");
const assessmentUi = read("classroom-assessments.js");
const developerDashboard = read("developer-dashboard.js");
const navigationScript = read("corcon-navigation-experience.js");
const applicationCore = read("script.js");

const styles = ["style.css", "auth.css", "developer-dashboard.css"];
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
const idCounts = new Map();
for (const id of ids) idCounts.set(id, (idCounts.get(id) || 0) + 1);
for (const [id, count] of idCounts) if (count > 1) errors.push("Duplicate HTML id: #" + id);
const targets = new Set(ids);
const anchors = [...html.matchAll(/\bhref=["']#([^"']+)["']/gi)].map(match => match[1]);
for (const target of new Set(anchors)) if (!targets.has(target)) errors.push("In-page link has no target: #" + target);
const nav = html.match(/<nav\b[^>]*class=["'][^"']*sidebar-navigation[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i)?.[1] || "";
const navLinks = [...nav.matchAll(/<a\b[^>]*href=["']#([^"']+)["'][^>]*>/gi)].map(match => match[1]);
if (!navLinks.length) errors.push("Sidebar navigation could not be audited.");
if (new Set(navLinks).size !== navLinks.length) errors.push("Sidebar contains duplicate destinations.");
const routeList = applicationCore.match(/departments:\s*\[([\s\S]*?)\]/)?.[1] || "";
const routeRegistry = new Set([...routeList.matchAll(/"([^"]+)"/g)].map(match => match[1]));
for (const target of navLinks) {
  if (!targets.has(target)) errors.push("Sidebar destination has no target: #" + target);
  if (!routeRegistry.has(target)) errors.push("Sidebar destination is missing from the central route registry: #" + target);
}
const htmlScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
const loaderScripts = [...loader.matchAll(/^\s*"([^"]+\.js(?:\?[^"]*)?)",?\s*$/gm)].map(match => match[1]);
const localPath = raw => {
  const value = raw.split(/[?#]/, 1)[0].trim();
  if (!value || /^(?:https?:)?\/\//i.test(value) || value.startsWith("data:") || value.startsWith("#")) return null;
  return value.replace(/^\.\//, "");
};
const localScripts = new Set([...htmlScripts, ...loaderScripts].map(localPath).filter(Boolean));
for (const file of localScripts) if (!exists(file)) errors.push("Referenced local JavaScript is missing: " + file);
const cssRefs = [...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["']/gi)].map(match => match[1]);
const localStyles = new Set(cssRefs.map(localPath).filter(Boolean));
for (const file of localStyles) if (!exists(file)) errors.push("Referenced local stylesheet is missing: " + file);
const sections = [...html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/gi)];
const sectionMounts = [];
for (const [, attrs, body] of sections) {
  const id = attrs.match(/\bid=["']([^"']+)["']/i)?.[1];
  if (!id) errors.push("Page section is missing an id.");
  sectionMounts.push(...[...body.matchAll(/\bid=["']([^"']+-app)["']/gi)].map(match => match[1]));
}
const mounts = [...html.matchAll(/\bid=["']([^"']+-app)["']/gi)].map(match => match[1]);
for (const mount of mounts) {
  if (!sectionMounts.includes(mount)) errors.push("Application mount is not contained in a page section: #" + mount);
}
if (new Set(mounts).size !== mounts.length) errors.push("Duplicate application mount IDs were found.");
const migrationFiles = fs.readdirSync(path.join(root, "supabase/migrations")).filter(file => file.endsWith(".sql")).sort();
const versions = new Set();
for (const file of migrationFiles) {
  const version = file.match(/^(\d{12})_/)?.[1];
  if (!version) errors.push("Migration filename lacks a 12-digit version: " + file);
  else if (versions.has(version)) errors.push("Duplicate migration version: " + version);
  else versions.add(version);
}
check(/<main\b/i.test(html) && html.includes('id="main-content"'), "Main content landmark is missing.");
check(/<nav\b[^>]*aria-label=/i.test(html), "Primary navigation needs an accessible label.");
check(html.includes('supabase-auth.js?v=independent-case-study-routing-20270102'), "Authentication bootstrap cache version must be refreshed for the current release.");
check(html.includes('<section id="researchers"') && html.includes('id="researchers-app"') && applicationCore.includes('"researchers"'), "Researcher Database must have its own routed page and application mount.");
check(html.includes('<section id="case-studies"') && html.includes('id="case-studies-app"') && applicationCore.includes('"case-studies"'), "Case Study Library must have its own routed page and application mount.");
check(!applicationCore.includes('"researchers":"academic-library"') && !navigationScript.includes('"researchers":"academic-library"') && !navigationScript.includes('route:"researchers",label:"Researchers"'), "Researcher Database must remain an independent destination rather than being redirected into the Evidence Library hub.");
check(!navigationScript.includes('researchers:["academic-library","encyclopedia","case-studies"]'), "Researcher Database must not direct learners into a circular Case Study Library backtrack.");
check(!applicationCore.includes('"case-studies":"academic-library"') && !navigationScript.includes('"case-studies":"academic-library"') && !navigationScript.includes('route:"case-studies",label:"Case Studies"'), "Case Study Library must remain an independent destination rather than being nested inside Evidence Library.");
check(html.includes('id="learning-intelligence-app"') && html.includes('href="#learning-intelligence"'), "AI Learning Coach navigation or mount is missing.");
check(applicationCore.includes('"learning-intelligence"'), "AI Learning Coach is missing from the central route registry.");
check(loader.includes('"corcon-learning-intelligence.js?v=the-secretary-20270102"'), "AI Learning Coach module is missing from the authenticated loader.");
check(/\$\$\("#main-content div\[id\$='-app'\]"\)\.forEach/.test(navigationScript), "Integrated workspace mounts must use querySelectorAll before iteration.");
check(!/(?<!\$)\$\("#main-content div\[id\$='-app'\]"\)\.forEach/.test(navigationScript), "A single-element query must not be iterated as an app-mount collection.");
check(loader.includes('"corcon-navigation-experience.js?v=researcher-case-study-independent-routes-20270102"'), "Freeze-safe navigation script cache reference must be current.");
check(loader.includes('"role-portal-enhancements.js?v=independent-case-study-navigation-20270102"'), "Independent learner navigation cache reference must be current.");
check(!navigationScript.includes("new MutationObserver"), "Navigation must not observe the entire main-content subtree and rescan the active page on every mutation.");
check(navigationScript.includes('section.dataset.corconFlowPrepared==="true"'), "Page flow decoration must be guarded so each department is prepared only once.");
check(navigationScript.includes("details.open = true;"), "All primary navigation groups must be initially accessible.");
check(!navigationScript.includes("void section.offsetWidth"), "Route changes must not force synchronous full-page layout recalculation.");
for (const mount of ["planner-app","knowledge-base-app","concept-maps-app"]) {
  check(html.includes('id="' + mount + '"') && navigationScript.includes('root:"' + mount + '"'), "Integrated workspace mount is missing from its parent tab configuration: #" + mount);
}
check(html.includes('<section id="statistics"') && html.includes('id="statistics-app"') && html.includes('href="#statistics"') && !navigationScript.includes('"statistics":"research"') && !applicationCore.includes('"statistics":"research"') && !navigationScript.includes('root:"statistics-app"'), "Statistics Laboratory must remain a directly routable page with its own application mount.");

check(loader.includes("supabasePublishableKey"), "Supabase publishable-key configuration is missing.");
check(!/service_role|service-role|secret_key/i.test(loader), "A service-role or secret-key marker appears in browser-loaded authentication code.");
check(adminFunction.includes("await userClient.auth.getUser()"), "Admin Edge Function must verify the caller's signed-in session.");
check(/verifiedRole\s*!==\s*"developer"/.test(adminFunction), "Admin Edge Function must verify the caller's Developer role before privileged actions.");
check(/userId\s*===\s*actor\.id\s*&&\s*role\s*!==\s*"developer"/.test(adminFunction), "Admin Edge Function must prevent a Developer from demoting their own role.");
check(adminFunction.includes("CorCon must retain at least one Developer account."), "Admin Edge Function must preserve at least one Developer account when changing roles.");
check(adminFunction.includes('if (status === "suspended")') && adminFunction.includes('if (String(targetRoleForStatus?.role || "").trim().toLowerCase() === "developer")') && adminFunction.includes("A Developer account must be reassigned before it can be suspended."), "Admin Edge Function must block suspension of accounts that still have the Developer role.");

for (const file of styles) check(read(file).length > 1000, "Core stylesheet is unexpectedly small: " + file);
console.log("[platform-audit] Sidebar destinations: " + navLinks.length);
console.log("[platform-audit] Page sections: " + sections.length);
console.log("[platform-audit] Application mounts: " + mounts.length);
console.log("[platform-audit] Referenced local scripts: " + localScripts.size);
console.log("[platform-audit] Referenced local stylesheets: " + localStyles.size);
console.log("[platform-audit] SQL migration files: " + migrationFiles.length);
check(!assessmentUi.includes("data-assessment-sync"), "Teacher classroom UI must not expose a shared Academy catalog mutation control.");
check(!/from\(["']classroom_assessment_assignments["']\)\s*\.\s*(insert|update|delete)\s*\(/i.test(assessmentUi), "Teacher assessment UI must not bypass the validated assignment RPC with direct table writes.");
check(!/from\(["']corcon_assessments["']\)\s*\.\s*(insert|update|delete)\s*\(/i.test(assessmentUi), "Teacher assessment UI must not write assessment definitions outside the validated create RPC.");
check(!/from\(["']corcon_assessment_questions["']\)\s*\.\s*(insert|update|delete)\s*\(/i.test(assessmentUi), "Teacher assessment UI must not write answer-key question rows directly.");
check(!assessmentUi.includes("Sync Academy question bank above"), "Teacher assessment empty state must not refer to the removed catalog sync control.");
check(assessmentUi.includes('rpc("corcon_assign_assessment"'), "Teacher assessment assignment must use the ownership-checked assignment RPC.");
check(assessmentUi.includes("optionRows.find(option=>String(option.value)===String(value))"), "Teacher answer review must resolve correct-answer labels by stored option value.");
check(!/from\(["']corcon_assessment_answers["']\)\s*\.\s*update\s*\(/i.test(assessmentUi), "Teacher assessment UI must not directly rewrite submitted answer records.");
check(assessmentUi.includes('rpc("corcon_grade_assessment_answer"'), "Teacher grading must use the validated grading RPC.");
check(assessmentUi.includes("questions[index]?.required!==true") && assessmentUi.includes("Answer every required question before submitting."), "Student assessment form must validate required responses before submitting.");
check(assessmentUi.indexOf("const unanswered=answers.find") > assessmentUi.indexOf("const answers=questions.map") && assessmentUi.indexOf("const unanswered=answers.find") < assessmentUi.indexOf('rpc("corcon_submit_assessment"'), "Required-answer validation must run after answer collection and before the submit RPC.");
check(assessmentUi.includes('rpc("corcon_create_assessment"'), "Teacher-created assessments must be saved through the validated assessment-definition RPC.");
check(assessmentUi.includes('const requiredAttr=q.required===false?"":" required"') && assessmentUi.includes("+requiredAttr+'>"), "Student assessment controls must respect each question's required flag.");
check((assessmentUi.match(/\?\[\{value:true,label:"True"\},\{value:false,label:"False"\}\]/g) || []).length >= 2, "Assessment taking and review must both supply fallback True/False labels for legacy records.");
check(assessmentUi.includes("syncAcademyCatalog:syncCatalog"), "Assessment catalog sync must be exposed for the protected Developer workspace.");
check(developerDashboard.includes('id="corcon-dev-assessment-sync"') && developerDashboard.includes("syncAcademyCatalog"), "Developer workspace must expose the canonical Academy catalog synchronization action.");
const heroStart = developerDashboard.indexOf('<section class="corcon-dev-hero">');
const heroEnd = developerDashboard.indexOf("</section>", heroStart);
const catalogPanel = developerDashboard.indexOf('<section class="corcon-dev-panel" id="corcon-dev-assessment-catalog">');
const statsPanel = developerDashboard.indexOf('<section class="corcon-dev-stats"');
check(heroStart >= 0 && heroEnd > heroStart && catalogPanel > heroEnd && statsPanel > catalogPanel, "Academy catalog maintenance must be a standalone Developer Workspace panel outside the hero.");
check(/not public\.corcon_is_developer\(\)/.test(fs.readFileSync(path.join(root, "supabase/migrations/202612270017_corcon_developer_only_academy_catalog_sync.sql"), "utf8")), "Migration 017 must require Developer authorization for catalog writes.");
console.log("[platform-audit] Admin Edge Function security invariants: 5");
for (const error of errors) console.error("[platform-audit] ERROR: " + error);
if (errors.length) process.exit(1);
console.log("[platform-audit] Structural platform audit passed.");
