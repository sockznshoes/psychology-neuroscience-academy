-- CorCon Academy: secure role administration and teacher applications
-- Apply once in the Supabase SQL Editor before deploying the corcon-admin Edge Function.

begin;

do $$
begin
  if to_regclass('public.user_roles') is null then
    raise exception 'Expected public.user_roles to exist. Stop here and review the existing CorCon role table before applying this migration.';
  end if;
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'user_roles' and column_name = 'user_id'
  ) or not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'user_roles' and column_name = 'role'
  ) then
    raise exception 'public.user_roles must contain user_id and role columns. Review the existing schema before applying this migration.';
  end if;
end $$;

-- Allow the new Teacher role for either a text-based role column or an enum.
-- For enum columns, add the enum label. For text columns, replace a simple
-- role-only allowlist check (if present) with a NOT VALID check so existing
-- rows are not forced through a risky bulk rewrite.
do $$
declare
  role_attnum smallint;
  role_type_kind "char";
  role_type_schema text;
  role_type_name text;
  role_constraint record;
begin
  select a.attnum, t.typtype, tn.nspname, t.typname
  into role_attnum, role_type_kind, role_type_schema, role_type_name
  from pg_attribute a
  join pg_class c on c.oid = a.attrelid
  join pg_type t on t.oid = a.atttypid
  join pg_namespace tn on tn.oid = t.typnamespace
  where c.oid = 'public.user_roles'::regclass
    and a.attname = 'role'
    and not a.attisdropped;

  if role_type_kind = 'e' then
    if not exists (
      select 1
      from pg_enum e
      join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = role_type_schema
        and t.typname = role_type_name
        and e.enumlabel = 'teacher'
    ) then
      execute format('alter type %I.%I add value %L', role_type_schema, role_type_name, 'teacher');
    end if;
  else
    for role_constraint in
      select conname
      from pg_constraint
      where conrelid = 'public.user_roles'::regclass
        and contype = 'c'
        and conkey = array[role_attnum]::smallint[]
        and pg_get_constraintdef(oid) ilike '%student%'
        and pg_get_constraintdef(oid) ilike '%developer%'
    loop
      execute format('alter table public.user_roles drop constraint %I', role_constraint.conname);
    end loop;

    if not exists (
      select 1
      from pg_constraint
      where conrelid = 'public.user_roles'::regclass
        and conname = 'corcon_user_roles_role_allowed'
    ) then
      alter table public.user_roles
        add constraint corcon_user_roles_role_allowed
        check (role::text in ('student','teacher','developer')) not valid;
    end if;
  end if;
end $$;

-- This SECURITY DEFINER helper reads the authoritative role row without
-- relying on client-supplied role values or recursive role-table RLS.
create or replace function public.corcon_is_developer()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $function$
  select exists (
    select 1
    from public.user_roles as ur
    where ur.user_id = auth.uid()
      and lower(ur.role::text) = 'developer'
  );
$function$;

revoke all on function public.corcon_is_developer() from public;
grant execute on function public.corcon_is_developer() to authenticated;

alter table public.user_roles enable row level security;

-- Explicit permissive policies establish the intended access.
drop policy if exists corcon_user_roles_select on public.user_roles;
create policy corcon_user_roles_select
on public.user_roles
as permissive
for select
to authenticated
using (user_id = auth.uid() or public.corcon_is_developer());

drop policy if exists corcon_user_roles_insert on public.user_roles;
create policy corcon_user_roles_insert
on public.user_roles
as permissive
for insert
to authenticated
with check (public.corcon_is_developer());

drop policy if exists corcon_user_roles_update on public.user_roles;
create policy corcon_user_roles_update
on public.user_roles
as permissive
for update
to authenticated
using (public.corcon_is_developer())
with check (public.corcon_is_developer());

drop policy if exists corcon_user_roles_delete on public.user_roles;
create policy corcon_user_roles_delete
on public.user_roles
as permissive
for delete
to authenticated
using (public.corcon_is_developer());

-- Restrictive policies also cap any older permissive policies that may exist.
drop policy if exists corcon_user_roles_select_guard on public.user_roles;
create policy corcon_user_roles_select_guard
on public.user_roles
as restrictive
for select
to authenticated
using (user_id = auth.uid() or public.corcon_is_developer());

drop policy if exists corcon_user_roles_insert_guard on public.user_roles;
create policy corcon_user_roles_insert_guard
on public.user_roles
as restrictive
for insert
to authenticated
with check (public.corcon_is_developer());

drop policy if exists corcon_user_roles_update_guard on public.user_roles;
create policy corcon_user_roles_update_guard
on public.user_roles
as restrictive
for update
to authenticated
using (public.corcon_is_developer())
with check (public.corcon_is_developer());

drop policy if exists corcon_user_roles_delete_guard on public.user_roles;
create policy corcon_user_roles_delete_guard
on public.user_roles
as restrictive
for delete
to authenticated
using (public.corcon_is_developer());

grant select, insert, update, delete on public.user_roles to authenticated;

create table if not exists public.teacher_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 2 and 120),
  institution text not null default '' check (char_length(institution) <= 180),
  subject_areas text[] not null default '{}'::text[],
  application_note text not null default '' check (char_length(application_note) <= 3000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

create index if not exists teacher_applications_status_created_idx
on public.teacher_applications(status, created_at desc);

create index if not exists teacher_applications_user_created_idx
on public.teacher_applications(user_id, created_at desc);

create unique index if not exists teacher_applications_one_pending_per_user_idx
on public.teacher_applications(user_id)
where status = 'pending';

alter table public.teacher_applications enable row level security;

drop policy if exists corcon_teacher_applications_select on public.teacher_applications;
create policy corcon_teacher_applications_select
on public.teacher_applications
as permissive
for select
to authenticated
using (user_id = auth.uid() or public.corcon_is_developer());

drop policy if exists corcon_teacher_applications_insert on public.teacher_applications;
create policy corcon_teacher_applications_insert
on public.teacher_applications
as permissive
for insert
to authenticated
with check (
  user_id = auth.uid()
  and status = 'pending'
  and reviewed_at is null
  and reviewed_by is null
);

drop policy if exists corcon_teacher_applications_update on public.teacher_applications;
create policy corcon_teacher_applications_update
on public.teacher_applications
as permissive
for update
to authenticated
using (public.corcon_is_developer())
with check (public.corcon_is_developer());

drop policy if exists corcon_teacher_applications_delete on public.teacher_applications;
create policy corcon_teacher_applications_delete
on public.teacher_applications
as permissive
for delete
to authenticated
using (public.corcon_is_developer());

drop policy if exists corcon_teacher_applications_select_guard on public.teacher_applications;
create policy corcon_teacher_applications_select_guard
on public.teacher_applications
as restrictive
for select
to authenticated
using (user_id = auth.uid() or public.corcon_is_developer());

drop policy if exists corcon_teacher_applications_insert_guard on public.teacher_applications;
create policy corcon_teacher_applications_insert_guard
on public.teacher_applications
as restrictive
for insert
to authenticated
with check (
  user_id = auth.uid()
  and status = 'pending'
  and reviewed_at is null
  and reviewed_by is null
);

drop policy if exists corcon_teacher_applications_update_guard on public.teacher_applications;
create policy corcon_teacher_applications_update_guard
on public.teacher_applications
as restrictive
for update
to authenticated
using (public.corcon_is_developer())
with check (public.corcon_is_developer());

drop policy if exists corcon_teacher_applications_delete_guard on public.teacher_applications;
create policy corcon_teacher_applications_delete_guard
on public.teacher_applications
as restrictive
for delete
to authenticated
using (public.corcon_is_developer());

grant select, insert, update, delete on public.teacher_applications to authenticated;

-- Only the Edge Function's service-role client may invoke this transaction.
-- It independently checks the actor's actual developer role before granting
-- the teacher role and marking the application reviewed.
create or replace function public.corcon_review_teacher_application(
  p_application_id uuid,
  p_actor_user_id uuid,
  p_decision text
)
returns public.teacher_applications
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  selected_application public.teacher_applications;
begin
  if p_decision not in ('approved', 'rejected') then
    raise exception 'Decision must be approved or rejected.';
  end if;

  if not exists (
    select 1
    from public.user_roles ur
    where ur.user_id = p_actor_user_id
      and lower(ur.role::text) = 'developer'
  ) then
    raise exception 'Developer authorization required.';
  end if;

  select *
  into selected_application
  from public.teacher_applications
  where id = p_application_id
  for update;

  if not found then
    raise exception 'Teacher application was not found.';
  end if;

  if selected_application.status <> 'pending' then
    raise exception 'This teacher application has already been reviewed.';
  end if;

  if p_decision = 'approved' then
    update public.user_roles
    set role = 'teacher'
    where user_id = selected_application.user_id;

    if not found then
      insert into public.user_roles(user_id, role)
      values (selected_application.user_id, 'teacher');
    end if;
  end if;

  update public.teacher_applications
  set status = p_decision,
      reviewed_at = now(),
      reviewed_by = p_actor_user_id
  where id = p_application_id
  returning * into selected_application;

  return selected_application;
end;
$function$;

revoke all on function public.corcon_review_teacher_application(uuid, uuid, text) from public;
revoke all on function public.corcon_review_teacher_application(uuid, uuid, text) from anon;
revoke all on function public.corcon_review_teacher_application(uuid, uuid, text) from authenticated;
grant execute on function public.corcon_review_teacher_application(uuid, uuid, text) to service_role;

commit;
