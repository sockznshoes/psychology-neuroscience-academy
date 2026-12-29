-- CorCon Academy: read-only live Supabase security inventory
-- Run in Supabase SQL Editor after confirming the latest migrations are applied.
-- This script reads schema metadata only. It does not modify application data.
-- It checks the complete current application table set, including
-- classroom_assessment_assignments (which was omitted from the earlier inventory).
-- Assessment hardening migrations 022-024 add submission question-ID checks,
-- written-response grading boundaries, and Academy answer-key value alignment.
-- Migration 025 adds a private, per-account classroom join-code throttle table.

-- 1. Expected application tables: existence, RLS, and policy coverage.
with expected_tables(table_name) as (
  values
    ('user_roles'),
    ('teacher_applications'),
    ('user_learning_profiles'),
    ('classrooms'),
    ('classroom_memberships'),
    ('classroom_assignments'),
    ('assignment_submissions'),
    ('classroom_lessons'),
    ('classroom_announcements'),
    ('classroom_discussions'),
    ('classroom_discussion_posts'),
    ('corcon_assessments'),
    ('corcon_assessment_questions'),
    ('classroom_assessment_assignments'),
    ('corcon_assessment_attempts'),
    ('corcon_assessment_answers'),
    ('corcon_user_profiles'),
    ('corcon_learner_progress'),
    ('corcon_learner_notes'),
    ('corcon_student_lesson_progress'),
    ('corcon_student_lesson_responses'),
    ('corcon_pathway_progress'),
    ('corcon_research_projects'),
    ('corcon_research_evidence'),
    ('corcon_research_fieldnotes'),
    ('corcon_researcher_profiles'),
    ('corcon_portfolio_items'),
    ('corcon_publication_records')
)
select
  e.table_name,
  c.oid is not null as table_exists,
  coalesce(c.relrowsecurity, false) as row_level_security_enabled,
  coalesce(c.relforcerowsecurity, false) as force_row_level_security,
  (
    select count(*)
    from pg_policies p
    where p.schemaname = 'public'
      and p.tablename = e.table_name
  ) as policy_count
from expected_tables e
left join pg_class c
  on c.relnamespace = 'public'::regnamespace
  and c.relname = e.table_name
  and c.relkind in ('r', 'p')
order by e.table_name;

-- 2. Inventory any additional application tables using CorCon/classroom
-- naming conventions, so newly added tables do not silently escape review.
select
  n.nspname as schema_name,
  c.relname as table_name,
  c.relrowsecurity as row_level_security_enabled,
  c.relforcerowsecurity as force_row_level_security
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p')
  and (
    c.relname like 'corcon_%'
    or c.relname like 'classroom_%'
    or c.relname in (
      'user_roles',
      'user_learning_profiles',
      'teacher_applications',
      'assignment_submissions',
      'user_app_data'
    )
  )
order by c.relname;

-- 3. Inspect effective policy definitions for all application tables.
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual as using_expression,
  with_check as with_check_expression
from pg_policies
where schemaname = 'public'
  and (
    tablename like 'corcon_%'
    or tablename like 'classroom_%'
    or tablename in (
      'user_roles',
      'user_learning_profiles',
      'teacher_applications',
      'assignment_submissions',
      'user_app_data'
    )
  )
order by tablename, policyname;

-- 4. Inspect SECURITY DEFINER functions, pinned settings, and effective execute
-- privileges for anon/authenticated. PUBLIC execute is shown separately.
select
  n.nspname as schema_name,
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  pg_get_userbyid(p.proowner) as function_owner,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  p.proacl as function_acl,
  exists (
    select 1
    from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
    where acl.grantee = 0
      and acl.privilege_type = 'EXECUTE'
  ) as public_can_execute,
  has_function_privilege('anon', p.oid, 'EXECUTE') as anon_can_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.prosecdef = true
  and p.proname like 'corcon_%'
order by p.proname, pg_get_function_identity_arguments(p.oid);

-- 5. Verify the four student assessment RPCs have the intended effective grants.
-- These functions are SECURITY DEFINER and must not be callable by anon/PUBLIC.
select
  p.proname as function_name,
  pg_get_userbyid(p.proowner) as function_owner,
  p.prosecdef as security_definer,
  exists (
    select 1
    from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
    where acl.grantee = 0
      and acl.privilege_type = 'EXECUTE'
  ) as public_can_execute,
  has_function_privilege('anon', p.oid, 'EXECUTE') as anon_can_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'corcon_start_assessment',
    'corcon_submit_assessment',
    'corcon_student_assessment_review',
    'corcon_student_assessment_results'
  )
order by p.proname;

-- 6. Inspect effective table privileges for assessment data. After migrations
-- 018 and 021, authenticated should have SELECT but no direct INSERT/UPDATE/
-- DELETE on definitions, questions, assignments, or submitted answer rows.
select
  table_name,
  has_table_privilege('authenticated', 'public.' || table_name, 'SELECT') as authenticated_can_select,
  has_table_privilege('authenticated', 'public.' || table_name, 'INSERT') as authenticated_can_insert,
  has_table_privilege('authenticated', 'public.' || table_name, 'UPDATE') as authenticated_can_update,
  has_table_privilege('authenticated', 'public.' || table_name, 'DELETE') as authenticated_can_delete,
  has_table_privilege('anon', 'public.' || table_name, 'SELECT') as anon_can_select,
  has_table_privilege('anon', 'public.' || table_name, 'INSERT') as anon_can_insert,
  has_table_privilege('anon', 'public.' || table_name, 'UPDATE') as anon_can_update,
  has_table_privilege('anon', 'public.' || table_name, 'DELETE') as anon_can_delete
from (
  values
    ('corcon_assessments'),
    ('corcon_assessment_questions'),
    ('classroom_assessment_assignments'),
    ('corcon_assessment_answers')
) as assessment_tables(table_name)
order by table_name;

-- 7. Check that the newest assessment RPCs still contain their intended
-- role, payload, and question-type guards after migrations 022-024.
select
  p.proname as function_name,
  p.prosecdef as security_definer,
  case p.proname
    when 'corcon_submit_assessment' then
      position('a question can only be answered once' in lower(pg_get_functiondef(p.oid))) > 0
      and position('references a question outside this assessment' in lower(pg_get_functiondef(p.oid))) > 0
    when 'corcon_grade_assessment_answer' then
      position('only submitted assessment attempts' in lower(pg_get_functiondef(p.oid))) > 0
      and position('only written-response questions' in lower(pg_get_functiondef(p.oid))) > 0
    when 'corcon_sync_academy_assessments' then
      position('corcon_is_developer' in lower(pg_get_functiondef(p.oid))) > 0
      and position('correct_index' in lower(pg_get_functiondef(p.oid))) > 0
    else false
  end as expected_guard_present
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'corcon_submit_assessment',
    'corcon_grade_assessment_answer',
    'corcon_sync_academy_assessments'
  )
order by p.proname;

-- 8. Check table-level privileges for the private browser/account-data bridge.
-- Authenticated users need the operations used by their own account sync; RLS
-- must still scope each row to auth.uid(). Anonymous access should be false.
select
  has_table_privilege('authenticated', 'public.user_app_data', 'SELECT') as authenticated_can_select,
  has_table_privilege('authenticated', 'public.user_app_data', 'INSERT') as authenticated_can_insert,
  has_table_privilege('authenticated', 'public.user_app_data', 'UPDATE') as authenticated_can_update,
  has_table_privilege('authenticated', 'public.user_app_data', 'DELETE') as authenticated_can_delete,
  has_table_privilege('anon', 'public.user_app_data', 'SELECT') as anon_can_select,
  has_table_privilege('anon', 'public.user_app_data', 'INSERT') as anon_can_insert,
  has_table_privilege('anon', 'public.user_app_data', 'UPDATE') as anon_can_update,
  has_table_privilege('anon', 'public.user_app_data', 'DELETE') as anon_can_delete;

-- Review output for:
-- - The four student assessment RPCs should be SECURITY DEFINER, owned by
--   the trusted database owner, with PUBLIC/anon execution false and
--   authenticated execution true.
-- - Any expected table where table_exists is false.
-- - user_app_data should exist with RLS enabled, owner-scoped policies, and no anon privileges.
-- - Any expected table where row_level_security_enabled is false.
-- - Unexpected application tables that have RLS disabled.
-- - Tables with no policies, or policies broader than their intended audience.
-- - SECURITY DEFINER functions without a fixed search_path.
-- - Any function with public_can_execute or anon_can_execute = true unless
--   a separately documented public/anonymous use is intentional.
--
-- This inventory is not a substitute for cross-account authorization tests
-- using separate student, teacher, and developer test accounts. Catalog
-- inspection alone cannot prove that users cannot access another account's data.


-- 9. Verify the private classroom join-code throttle boundary introduced by
-- migration 025. The throttle table intentionally has RLS enabled and no
-- policies; browser roles must have no direct table privileges.
select
  c.oid is not null as throttle_table_exists,
  coalesce(c.relrowsecurity, false) as row_level_security_enabled,
  (
    select count(*) from pg_policies p
    where p.schemaname = 'public'
      and p.tablename = 'corcon_classroom_join_attempts'
  ) as policy_count,
  has_table_privilege('authenticated', 'public.corcon_classroom_join_attempts', 'SELECT') as authenticated_can_select,
  has_table_privilege('authenticated', 'public.corcon_classroom_join_attempts', 'INSERT') as authenticated_can_insert,
  has_table_privilege('authenticated', 'public.corcon_classroom_join_attempts', 'UPDATE') as authenticated_can_update,
  has_table_privilege('authenticated', 'public.corcon_classroom_join_attempts', 'DELETE') as authenticated_can_delete,
  has_table_privilege('anon', 'public.corcon_classroom_join_attempts', 'SELECT') as anon_can_select,
  has_table_privilege('anon', 'public.corcon_classroom_join_attempts', 'INSERT') as anon_can_insert,
  has_table_privilege('anon', 'public.corcon_classroom_join_attempts', 'UPDATE') as anon_can_update,
  has_table_privilege('anon', 'public.corcon_classroom_join_attempts', 'DELETE') as anon_can_delete
from pg_class c
where c.relnamespace = 'public'::regnamespace
  and c.relname = 'corcon_classroom_join_attempts'
  and c.relkind in ('r', 'p');

-- 10. Verify the rate-limited classroom enrollment RPC remains protected.
select
  p.proname as function_name,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  has_function_privilege('anon', p.oid, 'EXECUTE') as anon_can_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_can_execute,
  position('pg_advisory_xact_lock' in pg_get_functiondef(p.oid)) > 0 as serializes_account_attempts,
  position('failed_attempts_value >= 5' in pg_get_functiondef(p.oid)) > 0 as five_failure_threshold_present,
  position('15 minutes' in pg_get_functiondef(p.oid)) > 0 as cooldown_present,
  position('return null' in pg_get_functiondef(p.oid)) > 0 as failed_attempt_counter_can_commit
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'corcon_join_classroom';

-- The throttle table should exist, have RLS enabled, have zero direct-access
-- policies, and show false for every anon/authenticated table privilege.
-- The enrollment RPC should be SECURITY DEFINER, callable by authenticated,
-- not callable by anon/PUBLIC, and contain the per-account serialized
-- five-failure / 15-minute cooldown logic.


-- 11. Verify that browser roles cannot TRUNCATE or create triggers on any
-- existing public table. TRUNCATE is not filtered by row-level security.
select
  n.nspname as schema_name,
  c.relname as table_name,
  has_table_privilege('anon', c.oid, 'TRUNCATE') as anon_can_truncate,
  has_table_privilege('authenticated', c.oid, 'TRUNCATE') as authenticated_can_truncate,
  has_table_privilege('anon', c.oid, 'TRIGGER') as anon_can_create_triggers,
  has_table_privilege('authenticated', c.oid, 'TRIGGER') as authenticated_can_create_triggers
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p')
  and (
    has_table_privilege('anon', c.oid, 'TRUNCATE')
    or has_table_privilege('authenticated', c.oid, 'TRUNCATE')
    or has_table_privilege('anon', c.oid, 'TRIGGER')
    or has_table_privilege('authenticated', c.oid, 'TRIGGER')
  )
order by c.relname;

-- 12. Inspect unsafe default privileges for future public tables created by
-- the postgres migration owner. After migration 028, this query should return
-- zero rows for anon/authenticated TRUNCATE and TRIGGER grants.
select
  pg_get_userbyid(d.defaclrole) as creator_role,
  n.nspname as schema_name,
  d.defaclobjtype as object_type,
  case acl.grantee
    when 0 then 'PUBLIC'
    else pg_get_userbyid(acl.grantee)
  end as grantee,
  acl.privilege_type
from pg_default_acl d
join pg_namespace n on n.oid = d.defaclnamespace
cross join lateral aclexplode(d.defaclacl) as acl
where n.nspname = 'public'
  and d.defaclobjtype = 'r'
  and acl.grantee in ('anon'::regrole, 'authenticated'::regrole)
  and acl.privilege_type in ('TRUNCATE', 'TRIGGER')
order by creator_role, grantee, privilege_type;

-- After migrations 027 and 028, queries 11 and 12 should both return zero rows.
-- Query 12 specifically inspects postgres-owned defaults. ALTER DEFAULT
-- PRIVILEGES is scoped to the role that created the defaults; apply migration
-- 028 through a database migration connection with permission to alter the
-- postgres role's defaults. A SQL Editor permission-denied error (42501)
-- means that editor session cannot change those defaults; do not attempt to
-- work around it by granting broader privileges to anon/authenticated.
