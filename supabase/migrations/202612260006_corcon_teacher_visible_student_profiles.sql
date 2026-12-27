-- CorCon Academy: private student display names visible only to enrolled-class teachers.
-- Apply after migrations 002 and 005.
begin;

create or replace function public.corcon_rls_teacher_can_view_student(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
  select public.corcon_is_teacher()
    and exists (
      select 1
      from public.classroom_memberships cm
      join public.classrooms c on c.id = cm.classroom_id
      where cm.student_id = p_student_id
        and c.teacher_id = auth.uid()
    );
$function$;

revoke all on function public.corcon_rls_teacher_can_view_student(uuid) from public, anon;
grant execute on function public.corcon_rls_teacher_can_view_student(uuid) to authenticated;

create table if not exists public.corcon_user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 120),
  updated_at timestamptz not null default now()
);

alter table public.corcon_user_profiles enable row level security;

drop policy if exists corcon_user_profiles_select on public.corcon_user_profiles;
create policy corcon_user_profiles_select
on public.corcon_user_profiles for select to authenticated
using (
  user_id = auth.uid()
  or public.corcon_rls_teacher_can_view_student(user_id)
);

drop policy if exists corcon_user_profiles_insert on public.corcon_user_profiles;
create policy corcon_user_profiles_insert
on public.corcon_user_profiles for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists corcon_user_profiles_update on public.corcon_user_profiles;
create policy corcon_user_profiles_update
on public.corcon_user_profiles for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

grant select, insert, update on public.corcon_user_profiles to authenticated;

commit;
