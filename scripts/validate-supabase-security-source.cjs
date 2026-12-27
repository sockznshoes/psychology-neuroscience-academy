"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const migrationDir = path.join(root, "supabase/migrations");
const files = fs.readdirSync(migrationDir).filter(file => file.endsWith(".sql")).sort();
const sources = files.map(file => ({ file, source: fs.readFileSync(path.join(migrationDir, file), "utf8") }));
const errors = [];
const report = message => console.log("[security-source-audit] " + message);
const fail = message => errors.push(message);

const allSql = sources.map(item => item.source).join("\n");
const createdTables = new Set();
for (const { file, source } of sources) {
  for (const match of source.matchAll(/create table(?: if not exists)? public\.([a-z0-9_]+)/gi)) {
    createdTables.add(match[1]);
    const table = match[1];
    const enabledInMigration = new RegExp("alter\\s+table\\s+public\\." + table + "\\s+enable\\s+row\\s+level\\s+security", "i").test(source);
    const enabledSomewhere = new RegExp("alter\\s+table\\s+public\\." + table + "\\s+enable\\s+row\\s+level\\s+security", "i").test(allSql);
    if (!enabledInMigration && !enabledSomewhere) fail(file + ": created table lacks a source-level RLS enable statement: " + table);
  }

  const functionStarts = [...source.matchAll(/create or replace function public\.([a-z0-9_]+)\s*\(/gi)];
  for (let index = 0; index < functionStarts.length; index++) {
    const match = functionStarts[index];
    const start = match.index;
    const end = source.indexOf("$function$;", start);
    const definition = source.slice(start, end < 0 ? source.length : end + "$function$;".length);
    if (!/security\s+definer/i.test(definition)) continue;
    const name = match[1];
    if (!/set\s+search_path\s*=/i.test(definition)) fail(file + ": SECURITY DEFINER function lacks a fixed search_path: " + name);
    if (!new RegExp("revoke\\s+all\\s+on\\s+function\\s+public\\." + name + "\\s*\\(", "i").test(source)) {
      fail(file + ": SECURITY DEFINER function lacks an explicit PUBLIC privilege revocation: " + name);
    }
    if (!new RegExp("grant\\s+execute\\s+on\\s+function\\s+public\\." + name + "\\s*\\(.*?\\)\\s+to\\s+(?:authenticated|service_role)", "is").test(source)) {
      fail(file + ": SECURITY DEFINER function lacks an explicit trusted-role EXECUTE grant: " + name);
    }
  }
}

const unsafePolicies = [...allSql.matchAll(/create policy\s+([a-z0-9_]+)[\s\S]*?(?:using|with check)\s*\(\s*true\s*\)/gi)];
for (const match of unsafePolicies) fail("Unconditional TRUE policy requires manual review: " + match[1]);

for (const { file, source } of sources) {
  if (/alter\s+table\s+public\.[a-z0-9_]+\s+disable\s+row\s+level\s+security/i.test(source)) {
    fail(file + ": migration disables row-level security.");
  }
}

report("Migration files reviewed: " + files.length);
report("Distinct created tables reviewed for RLS: " + createdTables.size);
const definerCount = (allSql.match(/security\s+definer/gi) || []).length;
report("SECURITY DEFINER declarations reviewed: " + definerCount);
for (const error of errors) console.error("[security-source-audit] ERROR: " + error);
if (errors.length) process.exit(1);
report("Static SQL security-source checks passed. Live database policy behavior remains unverified.");
