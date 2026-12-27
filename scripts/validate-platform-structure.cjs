"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const errors = [];
const warnings = [];
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const exists = file => fs.existsSync(path.join(root, file));
const check = (condition, message) => { if (!condition) errors.push(message); };

const html = read("index.html");
const loader = read("supabase-auth.js");
const css = read("style.css");
const authCss = read("auth.css");
const departmentCss = read("developer-dashboard.css");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
const idCounts = new Map();
for (const id of ids) idCounts.set(id, (idCounts.get(id) || 0) + 1);
for (const [id, count] of idCounts) {
  if (count > 1) errors.push("Duplicate HTML id appears " + count + " times: #" + id);
}

const targets = new Set(ids);
const anchors = [...html.matchAll(/\bhref=["']#([^"']+)["']/gi)].map(match => match[1]);
for (const target of new Set(anchors)) {
  if (!targets.has(target)) errors.push("In-page link has no matching element: #" + target);
}

const nav = html.match(/<nav\b[^>]*class=["'][^"']*sidebar-navigation[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i)?.[1] || "";
const navLinks = [...nav.matchAll(/<a\b[^>]*href=["']#([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
const navTargets = new Set();
for (const [, target] of navLinks) {
  if (navTargets.has(target)) errors.push("Duplicate sidebar destination: #" + target);
  navTargets.add(target);
  if (!targets.has(target)) errors.push("Sidebar destination does not exist: #" + target);
}
if (!navLinks.length) errors.push("Sidebar navigation could not be audited.");

const htmlScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
const loaderScripts = [...loader.matchAll(/^\s*"([^"]+\.js(?:\?[^"]*)?)",?\s*$/gm)].map(match => match[1]);
const localPath = raw => {
  const value = raw.split(/[?#]/, 1)[0].trim();
  if (!value || /^(?:https?:)?\/\//i.test(value) || value.startsWith("data:") || value.startsWith("#")) return null;
  return value.replace(/^\.\//, "");
};
for (const file of new Set([...htmlScripts, ...loaderScripts].map(localPath).filter(Boolean))) {
  if (!exists(file)) errors.push("Referenced local JavaScript file is missing: " + file);
}
const cssRefs = [...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["']/gi)].map(match => match[1]);
for (const file of new Set(cssRefs.map(localPath).filter(Boolean))) {
  if (!exists(file)) errors.push("Referenced local stylesheet is missing: " + file);
}

const sections = [...html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/gi)];
for (const [, attrs, body] of sections) {
  const sectionId = attrs.match(/\bid=["']([^"']+)["']/i)?.[1];
  if (!sectionId) {
    errors.push("A page section is missing its stable id.");
    continue;
  }
  const mounts = [...body.matchAll(/\bid=["']([^"']+-app)["']/gi)].map(match => match[1]);
  if (mounts.length > 1) errors.push("Page section #" + sectionId + " contains multiple application mounts.");
}
const mounts = [...html.matchAll(/\bid=["']([^"']+-app)["']/gi)].map(match => match[1]);
for (const mount of mounts) {
  const section = mount.slice(0, -4);
  if (!sections.some(([, attrs]) => new RegExp('\\bid=["\\']' + section.replace(/[.*+?^$^{ }()|[\\]\\\\]/g, "\\$&") + '["\\']', "i").test(attrs))) {
    errors.push("Application mount has no corresponding page section: #" + mount);
  }
}

const migrations = fs.readdirSync(path.join(root, "supabase/migrations"))
  .filter(file => file.endsWith(".sql"))
  .sort();
const migrationVersions = new Set();
for (const file of migrations) {
  const version = file.match(/^(\d{12})_/ )?.[1];
  if (!version) errors.push("Migration filename does not begin with a 12-digit timestamp: " + file);
  else if (migrationVersions.has(version)) errors.push("Duplicate migration version: " + version);
  else migrationVersions.add(version);
}

check(html.includes('id="main-content"'), "The main content landmark is missing.");
check(/<main\b/i.test(html), "The document has no main landmark.");
check(/<nav\b[^>]*aria-label=/i.test(html), "Primary navigation has no accessible label.");
check(loader.includes("supabasePublishableKey"), "Supabase browser configuration is missing its publishable-key setting.");
check(!/service_role|service-role|secret_key/i.test(loader), "A service-role or secret-key marker appears in the browser authentication loader.");
check(css.length > 1000 && authCss.length > 1000 && departmentCss.length > 1000, "A core stylesheet is unexpectedly small or empty.");

console.log("[platform-audit] Sidebar destinations: " + navLinks.length);
console.log("[platform-audit] Page sections: " + sections.length);
console.log("[platform-audit] Application mounts: " + mounts.length);
console.log("[platform-audit] Local scripts and stylesheets: " + (new Set([...htmlScripts, ...loaderScripts].map(localPath).filter(Boolean)).size + new Set(cssRefs.map(localPath).filter(Boolean)).size));
console.log("[platform-audit] SQL migrations: " + migrations.length);
for (const warning of warnings) console.warn("[platform-audit] WARNING: " + warning);
for (const error of errors) console.error("[platform-audit] ERROR: " + error);
if (errors.length) process.exit(1);
console.log("[platform-audit] Structural platform audit passed.");
