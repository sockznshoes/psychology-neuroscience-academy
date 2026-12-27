-- CorCon Academy: read-only live Supabase security inventory
-- Run in Supabase SQL Editor after confirming the latest migrations are applied.
-- This script reads schema metadata only. It does not modify application data.

-- 1. Check row-level security status for CorCon-owned public tables.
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
    or c.relname in (
      'user_roles',
      'user_learning_profiles',
      'classrooms',
      'classroom_memberships',
      'classroom_assignments',
      'assignment_submissions',
      'classroom_lessons',
      'classroom_announcements',
      'classroom_discussions',
      'classroom_discussion_posts',
      'teacher_applications'
    )
  )
order by c.relname;

-- 2. Inspect effective policy definitions for those tables.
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
    or tablename in (
      'user_roles',
      'user_learning_profiles',
      'classrooms',
      'classroom_memberships',
      'classroom_assignments',
      'assignment_submissions',
      'classroom_lessons',
      'classroom_announcements',
      'classroom_discussions',
      'classroom_discussion_posts',
      'teacher_applications'
    )
  )
order by tablename, policyname;

-- 3. Inspect SECURITY DEFINER functions, fixed search paths, and ACLs.
select
  n.nspname as schema_name,
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  p.proacl as function_acl
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.prosecdef = true
  and p.proname like 'corcon_%'
order by p.proname;

-- Review output for:
-- - Any CorCon table with row_level_security_enabled = false.
-- - Policies that grant broader access than intended.
-- - SECURITY DEFINER functions without a fixed search_path.
-- - Function ACLs that still grant EXECUTE to PUBLIC or anon unexpectedly.
-- This inventory is not a substitute for attempting cross-account access
-- with separate student, teacher, and developer test accounts.
