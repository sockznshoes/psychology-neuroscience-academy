-- CorCon Academy: unified learner modes and secure classroom foundation
-- Apply after 202612260001_corcon_role_security_and_teacher_applications.sql.

begin;

-- Individual Learner and Classroom Student are learning modes, not elevated
-- account roles. Teaching permissions remain controlled by public.user_roles.
create table if not exists public.user_learning_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  learning_mode text not null default 'individual'
    check (learning_mode in ('individual', 'student')),
  updated_at timestamptz not null default now()
);

alter table public.user_learning_profiles enable row level security;

drop policy if exists corcon_learning_profiles_select on public.user_learning_profiles;
create policy corcon_learning_profiles_select
on public.user_learning_profiles for select to authenticated
using (user_id = auth.uid());

drop policy if exists corcon_learning_profiles_insert on public.user_learning_profiles;
create policy corcon_learning_profiles_insert
on public.user_learning_profiles for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists corcon_learning_profiles_update on public.user_learning_profiles;
create policy corcon_learning_profiles_update
on public.user_learning_profiles for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

grant select, insert, update on public.user_learning_profiles to authenticated;

create or replace function public.corcon_is_teacher()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $function$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and lower(ur.role::text) in ('teacher', 'developer')
  );
$function$;

revoke all on function public.corcon_is_teacher() from public;
grant execute on function public.corcon_is_teacher() to authenticated;

create table if not exists public.classrooms (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 2 and 120),
  subject text not null default '' check (char_length(subject) <= 120),
  description text not null default '' check (char_length(description) <= 2000),
  academic_level text not null default '' check (char_length(academic_level) <= 80),
  join_code text not null unique
    default upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists corcon_classrooms_teacher_created_idx
on public.classrooms(teacher_id, created_at desc);

create table if not exists public.classroom_memberships (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  unique (classroom_id, student_id)
);

create index if not exists corcon_classroom_memberships_student_idx
on public.classroom_memberships(student_id, joined_at desc);

alter table public.classrooms enable row level security;
alter table public.classroom_memberships enable row level security;

drop policy if exists corcon_classrooms_select on public.classrooms;
create policy corcon_classrooms_select
on public.classrooms for select to authenticated
using (
  teacher_id = auth.uid()
  or exists (
    select 1 from public.classroom_memberships cm
    where cm.classroom_id = classrooms.id and cm.student_id = auth.uid()
  )
);

drop policy if exists corcon_classrooms_insert on public.classrooms;
create policy corcon_classrooms_insert
on public.classrooms for insert to authenticated
with check (teacher_id = auth.uid() and public.corcon_is_teacher());

drop policy if exists corcon_classrooms_update on public.classrooms;
create policy corcon_classrooms_update
on public.classrooms for update to authenticated
using (teacher_id = auth.uid() and public.corcon_is_teacher())
with check (teacher_id = auth.uid() and public.corcon_is_teacher());

drop policy if exists corcon_classrooms_delete on public.classrooms;
create policy corcon_classrooms_delete
on public.classrooms for delete to authenticated
using (teacher_id = auth.uid() and public.corcon_is_teacher());

drop policy if exists corcon_classroom_memberships_select on public.classroom_memberships;
create policy corcon_classroom_memberships_select
on public.classroom_memberships for select to authenticated
using (
  student_id = auth.uid()
  or exists (
    select 1 from public.classrooms c
    where c.id = classroom_memberships.classroom_id
      and c.teacher_id = auth.uid()
  )
);

-- Membership creation is performed only through the join-code RPC below.
drop policy if exists corcon_classroom_memberships_insert on public.classroom_memberships;
create policy corcon_classroom_memberships_insert
on public.classroom_memberships for insert to authenticated
with check (false);

drop policy if exists corcon_classroom_memberships_update on public.classroom_memberships;
create policy corcon_classroom_memberships_update
on public.classroom_memberships for update to authenticated
using (false) with check (false);

drop policy if exists corcon_classroom_memberships_delete on public.classroom_memberships;
create policy corcon_classroom_memberships_delete
on public.classroom_memberships for delete to authenticated
using (
  student_id = auth.uid()
  or exists (
    select 1 from public.classrooms c
    where c.id = classroom_memberships.classroom_id
      and c.teacher_id = auth.uid()
  )
);

grant select, insert, update, delete on public.classrooms to authenticated;
grant select, insert, update, delete on public.classroom_memberships to authenticated;

create or replace function public.corcon_join_classroom(p_join_code text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  current_user_id uuid := auth.uid();
  selected_classroom_id uuid;
  normalized_code text := upper(regexp_replace(coalesce(p_join_code, ''), '[^A-Za-z0-9]', '', 'g'));
begin
  if current_user_id is null then
    raise exception 'Please sign in before joining a classroom.';
  end if;

  if not exists (
    select 1 from public.user_roles ur
    where ur.user_id = current_user_id
      and lower(ur.role::text) = 'student'
  ) then
    raise exception 'Only student accounts can join a classroom.';
  end if;

  if char_length(normalized_code) <> 8 then
    raise exception 'Enter the eight-character classroom code.';
  end if;

  select c.id into selected_classroom_id
  from public.classrooms c
  where c.join_code = normalized_code
    and c.archived_at is null
  limit 1;

  if selected_classroom_id is null then
    raise exception 'That classroom code is invalid or the classroom is archived.';
  end if;

  insert into public.classroom_memberships(classroom_id, student_id)
  values (selected_classroom_id, current_user_id)
  on conflict (classroom_id, student_id) do nothing;

  insert into public.user_learning_profiles(user_id, learning_mode, updated_at)
  values (current_user_id, 'student', now())
  on conflict (user_id) do update
    set learning_mode = 'student', updated_at = now();

  return selected_classroom_id;
end;
$function$;

revoke all on function public.corcon_join_classroom(text) from public;
revoke all on function public.corcon_join_classroom(text) from anon;
grant execute on function public.corcon_join_classroom(text) to authenticated;

commit;
