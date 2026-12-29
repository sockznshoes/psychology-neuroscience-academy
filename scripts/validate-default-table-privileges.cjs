"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const migrationPath = path.join(
  root,
  "supabase/migrations/202612290027_corcon_revoke_unsafe_default_table_privileges.sql"
);
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

if (!fs.existsSync(migrationPath)) {
  console.error("[default-privilege-audit] ERROR: Migration 027 is missing.");
  process.exit(1);
}

const sql = fs.readFileSync(migrationPath, "utf8").toLowerCase().replace(/\s+/g, " ");

check(
  /revoke\s+truncate\s*,\s*trigger\s+on\s+all\s+tables\s+in\s+schema\s+public\s+from\s+anon\s*,\s*authenticated/.test(sql),
  "Migration 027 must revoke TRUNCATE and TRIGGER from browser roles on existing public tables."
);
check(
  /alter\s+default\s+privileges\s+for\s+role\s+postgres\s+in\s+schema\s+public\s+revoke\s+truncate\s*,\s*trigger\s+on\s+tables\s+from\s+anon\s*,\s*authenticated/.test(sql),
  "Migration 027 must remove unsafe TRUNCATE and TRIGGER defaults for future public tables created by postgres."
);
check(
  !/grant\s+(?:all|truncate|trigger)[^;]*\s+to\s+(?:anon|authenticated)/.test(sql),
  "Migration 027 must not re-grant unsafe table privileges."
);
check(
  sql.includes("row-level security does not constrain truncate"),
  "Migration 027 must document why TRUNCATE is explicitly revoked."
);
check(
  sql.includes("begin;") && sql.includes("commit;"),
  "Migration 027 must apply its permission changes transactionally."
);

for (const error of errors) console.error("[default-privilege-audit] ERROR: " + error);
if (errors.length) process.exit(1);

console.log("[default-privilege-audit] Existing-table and future-table TRUNCATE/TRIGGER protections are present.");
