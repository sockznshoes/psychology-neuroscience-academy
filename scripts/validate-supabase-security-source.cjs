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

// Keep this list aligned with the learner, classroom, teacher, assessment,
// and private research-workspace tables. user_roles predates these migrations.
const expectedTables = [
  "user_roles",
  "teacher_applications",
  "user_learning_profiles",
  "classrooms",
  "classroom_memberships",
  "classroom_assignments",
  "assignment_submissions",
  "classroom_lessons",
  "classroom_announcements",
  "classroom_discussions",
  "classroom_discussion_posts",
  "corcon_assessments",
  "corcon_assessment_questions",
  "classroom_assessment_assignments",
  "corcon_assessment_attempts",
  "corcon_assessment_answers",
  "corcon_user_profiles",
  "corcon_learner_progress",
  "corcon_learner_notes",
  "corcon_student_lesson_progress",
  "corcon_student_lesson_responses",
  "corcon_pathway_progress",
  "corcon_research_projects",
  "corcon_research_evidence",
  "corcon_research_fieldnotes",
  "corcon_researcher_profiles",
  "corcon_portfolio_items",
  "corcon_publication_records"
];

const allSql = sources.map(item => item.source).join("\n");
const catalogSyncMigration = sources.find(item => item.file.startsWith("202612270017_"));
if (!catalogSyncMigration) {
  fail("Developer-only Academy assessment catalog sync migration 017 is missing.");
} else {
  if (!catalogSyncMigration.source.includes("not public.corcon_is_developer()")) {
    fail("Academy assessment catalog synchronization must require the Developer role.");
  }
  if (catalogSyncMigration.source.includes("not public.corcon_is_teacher()")) {
    fail("Teacher role must not authorize canonical Academy assessment catalog synchronization.");
  }
}

const assessmentWriteMigration = sources.find(item => item.file.startsWith("202612270018_"));
if (!assessmentWriteMigration) {
  fail("Assessment RPC write-boundary migration 018 is missing.");
} else {
  const normalized = assessmentWriteMigration.source.toLowerCase().replace(/\s+/g, " ");
  const requiredGuards = [
    "on public.classroom_assessment_assignments as restrictive for insert to authenticated with check (false)",
    "on public.classroom_assessment_assignments as restrictive for update to authenticated using (false) with check (false)",
    "on public.classroom_assessment_assignments as restrictive for delete to authenticated using (false)",
    "on public.corcon_assessment_answers as restrictive for update to authenticated using (false) with check (false)"
  ];
  for (const guard of requiredGuards) {
    if (!normalized.includes(guard)) fail("Migration 018 is missing a restrictive assessment write guard: " + guard);
  }
}

const requiredResponseMigration = sources.find(item => item.file.startsWith("202612270019_"));
if (!requiredResponseMigration) {
  fail("Required assessment response/provenance migration 019 is missing.");
} else {
  const source = requiredResponseMigration.source.toLowerCase();
  if (!source.includes("if question.required and")) {
    fail("Assessment submission must enforce required questions in the database.");
  }
  if (!source.includes("assessment.created_by = assignment_row.teacher_id")) {
    fail("Assessment start/submit must verify that a teacher-created assessment belongs to the assigning teacher.");
  }
  if (!source.includes("jsonb_array_length(p_answers) > 200")) {
    fail("Assessment submission must cap the submitted answer-array size.");
  }
  const responseGuards = [
    "jsonb_typeof(response_value) is distinct from 'boolean'",
    "jsonb_array_elements(question.options)",
    "a multiple-select response cannot repeat an option",
    "a written assessment response must be text",
    "char_length(response_value #>> '{}') > 20000"
  ];
  for (const guard of responseGuards) {
    if (!source.includes(guard)) fail("Assessment submission is missing a response-type or option-membership guard: " + guard);
  }
  if (!source.includes("revoke all on function public.corcon_start_assessment(uuid) from public, anon")) {
    fail("Migration 019 must preserve the restricted start-assessment RPC grant surface.");
  }
  if (!source.includes("revoke all on function public.corcon_submit_assessment(uuid, jsonb) from public, anon")) {
    fail("Migration 019 must preserve the restricted submit-assessment RPC grant surface.");
  }
}

const assessmentDefinitionMigration = sources.find(item => item.file.startsWith("202612270020_"));
if (!assessmentDefinitionMigration) {
  fail("Teacher assessment-definition validation migration 020 is missing.");
} else {
  const definition = assessmentDefinitionMigration.source.toLowerCase();
  const requiredValidation = [
    "if jsonb_typeof(correct_value) not in ('string', 'number')",
    "if jsonb_typeof(correct_value) is distinct from 'array'",
    "if jsonb_typeof(correct_value) is distinct from 'boolean'",
    "answer option values must be unique within a question",
    "a multiple-choice answer key must match one listed option",
    "every multiple-select answer key must match a listed option",
    "question points must be between 0.01 and 1,000",
    "options_value :=",
    '"label":"true"',
    '"label":"false"'
  ];
  for (const fragment of requiredValidation) {
    if (!definition.includes(fragment)) {
      fail("Migration 020 is missing assessment-definition validation: " + fragment);
    }
  }
}

const submissionIntegrityMigration = sources.find(item => item.file.startsWith("202612280022_"));
if (!submissionIntegrityMigration) {
  fail("Assessment submission question-ID integrity migration 022 is missing.");
} else {
  const source = submissionIntegrityMigration.source.toLowerCase();
  const requiredIntegrityChecks = [
    "every submitted answer must include a valid question id and response",
    "a question can only be answered once per submission",
    "a submitted answer references a question outside this assessment",
    "group by lower(submitted.item->>'question_id')",
    "lower(question_row.id::text) = lower(submitted.item->>'question_id')"
  ];
  for (const check of requiredIntegrityChecks) {
    if (!source.includes(check)) {
      fail("Migration 022 is missing a submitted question-ID integrity check: " + check);
    }
  }
  if (!source.includes("revoke all on function public.corcon_submit_assessment(uuid, jsonb) from public, anon")) {
    fail("Migration 022 must revoke public and anonymous execution of the submit RPC.");
  }
  if (!source.includes("grant execute on function public.corcon_submit_assessment(uuid, jsonb) to authenticated")) {
    fail("Migration 022 must grant the submit RPC to authenticated users.");
  }
}

const academyAnswerValueMigration = sources.find(item => item.file.startsWith("202612280024_"));
if (!academyAnswerValueMigration) {
  fail("Academy assessment answer-value alignment migration 024 is missing.");
} else {
  const source = academyAnswerValueMigration.source.toLowerCase();
  const requiredAnswerValueChecks = [
    "assessment.source = 'academy'",
    "question_item->'answers' -> correct_index",
    "question.correct_answer #>> '{}'",
    "the selected option's value",
    "every academy question must include a valid zero-based correct-answer index"
  ];
  for (const check of requiredAnswerValueChecks) {
    if (!source.includes(check)) {
      fail("Migration 024 is missing an Academy answer-value alignment check: " + check);
    }
  }
  if (!source.includes("revoke all on function public.corcon_sync_academy_assessments(jsonb) from public, anon")) {
    fail("Migration 024 must preserve the restricted Academy catalog sync RPC grant surface.");
  }
  if (!source.includes("grant execute on function public.corcon_sync_academy_assessments(jsonb) to authenticated")) {
    fail("Migration 024 must grant the catalog sync RPC to authenticated users; the RPC must still enforce Developer role.");
  }
}

const classroomJoinRateLimitMigration = sources.find(item => item.file.startsWith("202612280025_"));
if (!classroomJoinRateLimitMigration) {
  fail("Classroom join-code rate-limit migration 025 is missing.");
} else {
  const source = classroomJoinRateLimitMigration.source.toLowerCase().replace(/\s+/g, " ");
  const requiredJoinGuards = [
    "create table if not exists public.corcon_classroom_join_attempts",
    "alter table public.corcon_classroom_join_attempts enable row level security",
    "revoke all on table public.corcon_classroom_join_attempts from public, anon, authenticated",
    "pg_advisory_xact_lock(hashtextextended(current_user_id::text, 0))",
    "failed_attempts_value >= 5",
    "now() + interval '15 minutes'",
    "return null",
    "delete from public.corcon_classroom_join_attempts",
    "grant execute on function public.corcon_join_classroom(text) to authenticated"
  ];
  for (const guard of requiredJoinGuards) {
    if (!source.includes(guard)) {
      fail("Migration 025 is missing a classroom join-rate-limit guard: " + guard);
    }
  }
  if (!source.includes("set row_security = off")) {
    fail("Migration 025 must keep the SECURITY DEFINER enrollment function independent of recursive row policies.");
  }
  if (!source.includes("revoke all on function public.corcon_join_classroom(text) from public, anon")) {
    fail("Migration 025 must revoke public and anonymous execution of the classroom join RPC.");
  }
}

const manualGradingMigration = sources.find(item => item.file.startsWith("202612280023_"));
if (!manualGradingMigration) {
  fail("Manual assessment grading boundary migration 023 is missing.");
} else {
  const source = manualGradingMigration.source.toLowerCase();
  const requiredGradingGuards = [
    "only submitted assessment attempts can be manually graded",
    "only written-response questions can be manually graded",
    "the answer does not belong to this assigned assessment",
    "for update",
    "question.question_type in ('short_response', 'essay')",
    "grant execute on function public.corcon_grade_assessment_answer(uuid, numeric, text) to authenticated"
  ];
  for (const guard of requiredGradingGuards) {
    if (!source.includes(guard)) {
      fail("Migration 023 is missing a manual-grading integrity check: " + guard);
    }
  }
  if (!source.includes("revoke all on function public.corcon_grade_assessment_answer(uuid, numeric, text) from public, anon")) {
    fail("Migration 023 must revoke public and anonymous execution of the manual-grading RPC.");
  }
}

const assessmentDefinitionWriteMigration = sources.find(item => item.file.startsWith("202612270021_"));
if (!assessmentDefinitionWriteMigration) {
  fail("Assessment definition RPC-only write migration 021 is missing.");
} else {
  const source = assessmentDefinitionWriteMigration.source.toLowerCase().replace(/\s+/g, " ");
  const requiredGuards = [
    "revoke insert, update, delete on public.corcon_assessments from authenticated",
    "revoke insert, update, delete on public.corcon_assessment_questions from authenticated",
    "revoke insert, update, delete on public.classroom_assessment_assignments from authenticated",
    "revoke update on public.corcon_assessment_answers from authenticated",
    "on public.corcon_assessments as restrictive for insert to authenticated with check (false)",
    "on public.corcon_assessments as restrictive for update to authenticated using (false) with check (false)",
    "on public.corcon_assessment_questions as restrictive for insert to authenticated with check (false)",
    "on public.corcon_assessment_questions as restrictive for update to authenticated using (false) with check (false)"
  ];
  for (const guard of requiredGuards) {
    if (!source.includes(guard)) fail("Migration 021 is missing an assessment-definition write guard: " + guard);
  }
}

const researchWorkspaceMigration = sources.find(item => item.file.startsWith("202612290026_"));
if (!researchWorkspaceMigration) {
  fail("Research workspace migration 026 is missing.");
} else {
  const source = researchWorkspaceMigration.source.toLowerCase().replace(/\\s+/g, " ");
  const researchPolicies = [
    ["corcon_pathway_progress", "corcon_pathway_progress_owner_all", "user_id=auth.uid()"],
    ["corcon_research_projects", "corcon_research_projects_owner_all", "owner_id=auth.uid()"],
    ["corcon_research_evidence", "corcon_research_evidence_owner_all", "owner_id=auth.uid()"],
    ["corcon_research_fieldnotes", "corcon_research_fieldnotes_owner_all", "owner_id=auth.uid()"],
    ["corcon_researcher_profiles", "corcon_researcher_profiles_owner_all", "user_id=auth.uid()"],
    ["corcon_portfolio_items", "corcon_portfolio_items_owner_all", "owner_id=auth.uid()"],
    ["corcon_publication_records", "corcon_publication_records_owner_all", "owner_id=auth.uid()"]
  ];
  for (const [table, policy, ownerExpression] of researchPolicies) {
    if (!source.includes("alter table public." + table + " enable row level security")) {
      fail("Migration 026 must enable RLS on the private research workspace table: " + table);
    }
    if (!source.includes("create policy " + policy + " on public." + table)) {
      fail("Migration 026 must create its owner-scoped policy for: " + table);
    }
    if (!source.includes("using(" + ownerExpression + ")") ||
        !source.includes("with check(" + ownerExpression + ")")) {
      fail("Migration 026 must enforce the authenticated owner in both USING and WITH CHECK for: " + table);
    }
  }
  if (!source.includes("revoke all on public.corcon_pathway_progress") ||
      !source.includes("from anon,public") ||
      !source.includes("grant select,insert,update,delete on public.corcon_pathway_progress") ||
      !source.includes("to authenticated")) {
    fail("Migration 026 must revoke anonymous/PUBLIC table access and grant explicit authenticated CRUD on research workspaces.");
  }
}

const createdTables = new Set();
const enabledTables = new Set();
const policyTables = new Set();

for (const { file, source } of sources) {
  for (const match of source.matchAll(/create\s+table(?:\s+if\s+not\s+exists)?\s+public\.([a-z0-9_]+)/gi)) {
    createdTables.add(match[1].toLowerCase());
  }

  for (const match of source.matchAll(/alter\s+table\s+public\.([a-z0-9_]+)\s+enable\s+row\s+level\s+security\b/gi)) {
    enabledTables.add(match[1].toLowerCase());
  }

  for (const match of source.matchAll(/create\s+policy\s+[a-z0-9_"]+\s+on\s+public\.([a-z0-9_]+)/gi)) {
    policyTables.add(match[1].toLowerCase());
  }

  const functionStarts = [...source.matchAll(/create or replace function public\.([a-z0-9_]+)\s*\(/gi)];
  for (const match of functionStarts) {
    const start = match.index;
    const end = source.indexOf("$function$;", start);
    const definition = source.slice(start, end < 0 ? source.length : end + "$function$;".length);
    if (!/\bsecurity\s+definer\b/i.test(definition)) continue;

    const name = match[1];
    if (!/set\s+search_path\s*=\s*pg_catalog\s*,\s*public\b/i.test(definition)) {
      fail(file + ": SECURITY DEFINER function must pin search_path to pg_catalog, public: " + name);
    }

    const revokeMatch = source.match(new RegExp(
      "revoke\\s+all\\s+on\\s+function\\s+public\\." + name +
      "\\s*\\([^;]*?\\)\\s+from\\s+([^;]+);",
      "i"
    ));
    if (!revokeMatch || !revokeMatch[1].split(",").some(role => role.trim().toLowerCase() === "public")) {
      fail(file + ": SECURITY DEFINER function lacks an explicit EXECUTE privilege revocation from PUBLIC: " + name);
    }

    const grants = [...source.matchAll(new RegExp(
      "grant\\s+execute\\s+on\\s+function\\s+public\\." + name +
      "\\s*\\([^;]*?\\)\\s+to\\s+([^;]+);",
      "gi"
    ))].map(grant => grant[1].split(",").map(role => role.trim().toLowerCase())).flat();

    if (!grants.some(role => role === "authenticated" || role === "service_role")) {
      fail(file + ": SECURITY DEFINER function has no explicit trusted-role EXECUTE grant: " + name);
    }
    if (grants.some(role => role === "public" || role === "anon")) {
      fail(file + ": SECURITY DEFINER function grants EXECUTE to PUBLIC or anon: " + name);
    }
  }
}

for (const table of expectedTables) {
  if (table !== "user_roles" && !createdTables.has(table)) {
    fail("Expected application table has no CREATE TABLE statement in the migrations: " + table);
  }
  if (!enabledTables.has(table)) {
    fail("Expected application table has no source-level RLS enable statement: " + table);
  }
  if (!policyTables.has(table)) {
    fail("Expected application table has no source-level policy: " + table);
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
report("Created application tables reviewed: " + createdTables.size);
report("Expected application tables checked for RLS and policy coverage: " + expectedTables.length);
report("SECURITY DEFINER declarations reviewed: " + (allSql.match(/security\s+definer/gi) || []).length);
for (const error of errors) console.error("[security-source-audit] ERROR: " + error);
if (errors.length) process.exit(1);
report("Static SQL security-source checks passed. Live database policy behavior remains unverified.");
