"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const migrationDir = path.join(root, "supabase/migrations");
const existingTablesPath = path.join(
  migrationDir,
  "202612290027_corcon_revoke_unsafe_table_privileges.sql"
);
const defaultsPath = path.join(
  migrationDir,
  "202612290028_corcon_revoke_unsafe_default_table_privileges.sql"
);
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

for (const file of [existingTablesPath, defaultsPath]) {
  if (!fs.existsSync(file)) {
    console.error("[default-privilege-audit] ERROR: Missing migration " + path.basename(file));
    process.exit(1);
  }
}

const existingSql = fs.readFileSync(existingTablesPath, "utf8").toLowerCase().replace(/\s+/g, " ");
const defaultsSql = fs.readFileSync(defaultsPath, "utf8").toLowerCase().replace(/\s+/g, " ");

check(
  /revoke\s+truncate\s*,\s*trigger\s+on\s+all\s+tables\s+in\s+schema\s+public\s+from\s+anon\s*,\s*authenticated/.test(existingSql),
  "Migration 027 must revoke TRUNCATE and TRIGGER from browser roles on existing public tables."
);
check(
  /alter\s+default\s+privileges\s+for\s+role\s+postgres\s+in\s+schema\s+public\s+revoke\s+truncate\s*,\s*trigger\s+on\s+tables\s+from\s+anon\s*,\s*authenticated/.test(defaultsSql),
  "Migration 028 must remove unsafe TRUNCATE and TRIGGER defaults for future public tables created by postgres."
);
check(
  !/grant\s+(?:all|truncate|trigger)[^;]*\s+to\s+(?:anon|authenticated)/.test(existingSql + defaultsSql),
  "Migrations 027-028 must not re-grant unsafe table privileges."
);
check(
  existingSql.includes("row-level security does not constrain truncate"),
  "Migration 027 must document why TRUNCATE is explicitly revoked."
);
check(
  existingSql.includes("begin;") && existingSql.includes("commit;") &&
  defaultsSql.includes("begin;") && defaultsSql.includes("commit;"),
  "Migrations 027 and 028 must apply their permission changes transactionally and independently."
);

for (const error of errors) console.error("[default-privilege-audit] ERROR: " + error);
if (errors.length) process.exit(1);

console.log("[default-privilege-audit] Existing-table and future-table TRUNCATE/TRIGGER protections are present.");
