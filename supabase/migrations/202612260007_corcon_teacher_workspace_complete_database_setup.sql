-- CorCon Academy: complete teacher workspace database repair and setup.
-- Apply after migrations 001, 002 and 003.
-- This consolidated migration is safe to run whether or not migrations 004, 005 and 006
-- have already been applied. It creates missing classroom tables and repairs all related RLS.
begin;

-- Ensure the composite classroom ownership key is available for foreign keys.
create unique index if not exists corcon_classrooms_id_teacher_unique
on public.classrooms(id, teacher_id);

-- Classroom instruction and communication tables (previously migration 004).
create table if not exists public.classroom_lessons (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 summary text not null default '' check(char_length(summary)<=1000),
 content text not null default '' check(char_length(content)<=30000),
 resource_url text not null default '' check(char_length(resource_url)<=2000),
 status text not null default 'draft' check(status in ('draft','published')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 published_at timestamptz,
 constraint corcon_lesson_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_lessons_classroom_published_idx on public.classroom_lessons(classroom_id,status,published_at desc);

create table if not exists public.classroom_announcements (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 body text not null check(char_length(trim(body)) between 1 and 12000),
 pinned boolean not null default false,
 created_at timestamptz not null default now(),
 published_at timestamptz not null default now(),
 constraint corcon_announcement_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_announcements_classroom_published_idx on public.classroom_announcements(classroom_id,pinned desc,published_at desc);

create table if not exists public.classroom_discussions (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 prompt text not null check(char_length(trim(prompt)) between 1 and 12000),
 status text not null default 'open' check(status in ('open','closed')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint corcon_discussion_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_discussions_classroom_created_idx on public.classroom_discussions(classroom_id,created_at desc);

create table if not exists public.classroom_discussion_posts (
 id uuid primary key default gen_random_uuid(),
 discussion_id uuid not null references public.classroom_discussions(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(char_length(trim(body)) between 1 and 10000),
 created_at timestamptz not null default now()
);
create index if not exists corcon_discussion_posts_discussion_created_idx on public.classroom_discussion_posts(discussion_id,created_at asc);

-- Private display names: students can edit only their own row; teachers can read
-- profiles only for students enrolled in one of their classrooms.
create table if not exists public.corcon_user_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check(char_length(trim(display_name)) between 1 and 120),
 updated_at timestamptz not null default now()
);

-- RLS-safe helper functions. SECURITY DEFINER + row_security=off prevents
-- policy evaluation from recursively invoking the other table's policy.
create or replace function public.corcon_rls_is_classroom_member(p_classroom_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
 select exists (
  select 1 from public.classroom_memberships cm
  where cm.classroom_id=p_classroom_id and cm.student_id=auth.uid()
 );
$function$;

create or replace function public.corcon_rls_teacher_owns_classroom(p_classroom_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
 select exists (
  select 1 from public.classrooms c
  where c.id=p_classroom_id and c.teacher_id=auth.uid()
 ) and public.corcon_is_teacher();
$function$;

create or replace function public.corcon_rls_can_access_discussion(p_discussion_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
 select exists (
  select 1
  from public.classroom_discussions d
  left join public.classroom_memberships cm
    on cm.classroom_id=d.classroom_id and cm.student_id=auth.uid()
  where d.id=p_discussion_id
    and (d.teacher_id=auth.uid() or cm.student_id=auth.uid())
 );
$function$;

create or replace function public.corcon_rls_can_post_discussion(p_discussion_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
 select exists (
  select 1
  from public.classroom_discussions d
  left join public.classroom_memberships cm
    on cm.classroom_id=d.classroom_id and cm.student_id=auth.uid()
  where d.id=p_discussion_id
    and d.status='open'
    and (d.teacher_id=auth.uid() or cm.student_id=auth.uid())
 );
$function$;

create or replace function public.corcon_rls_teacher_can_view_student(p_student_id uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
 select public.corcon_is_teacher()
   and exists (
    select 1
    from public.classroom_memberships cm
    join public.classrooms c on c.id=cm.classroom_id
    where cm.student_id=p_student_id and c.teacher_id=auth.uid()
   );
$function$;

revoke all on function public.corcon_rls_is_classroom_member(uuid) from public, anon;
revoke all on function public.corcon_rls_teacher_owns_classroom(uuid) from public, anon;
revoke all on function public.corcon_rls_can_access_discussion(uuid) from public, anon;
revoke all on function public.corcon_rls_can_post_discussion(uuid) from public, anon;
revoke all on function public.corcon_rls_teacher_can_view_student(uuid) from public, anon;
grant execute on function public.corcon_rls_is_classroom_member(uuid) to authenticated;
grant execute on function public.corcon_rls_teacher_owns_classroom(uuid) to authenticated;
grant execute on function public.corcon_rls_can_access_discussion(uuid) to authenticated;
grant execute on function public.corcon_rls_can_post_discussion(uuid) to authenticated;
grant execute on function public.corcon_rls_teacher_can_view_student(uuid) to authenticated;

-- Enable RLS for all educator instruction tables.
alter table public.classroom_lessons enable row level security;
alter table public.classroom_announcements enable row level security;
alter table public.classroom_discussions enable row level security;
alter table public.classroom_discussion_posts enable row level security;
alter table public.corcon_user_profiles enable row level security;

-- Remove the mutually recursive classroom/member lookup policies.
drop policy if exists corcon_classrooms_select on public.classrooms;
create policy corcon_classrooms_select on public.classrooms for select to authenticated
using (teacher_id=auth.uid() or public.corcon_rls_is_classroom_member(id));

drop policy if exists corcon_classroom_memberships_select on public.classroom_memberships;
create policy corcon_classroom_memberships_select on public.classroom_memberships for select to authenticated
using (student_id=auth.uid() or public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_classroom_memberships_delete on public.classroom_memberships;
create policy corcon_classroom_memberships_delete on public.classroom_memberships for delete to authenticated
using (student_id=auth.uid() or public.corcon_rls_teacher_owns_classroom(classroom_id));

-- Assignment visibility and ownership use non-recursive helpers.
drop policy if exists corcon_assignments_select on public.classroom_assignments;
create policy corcon_assignments_select on public.classroom_assignments for select to authenticated
using (teacher_id=auth.uid() or (published=true and public.corcon_rls_is_classroom_member(classroom_id)));

drop policy if exists corcon_assignments_insert on public.classroom_assignments;
create policy corcon_assignments_insert on public.classroom_assignments for insert to authenticated
with check (
 teacher_id=auth.uid()
 and public.corcon_rls_teacher_owns_classroom(classroom_id)
 and exists(select 1 from public.classrooms c where c.id=classroom_assignments.classroom_id and c.archived_at is null)
);

drop policy if exists corcon_assignments_update on public.classroom_assignments;
create policy corcon_assignments_update on public.classroom_assignments for update to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id))
with check (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_assignments_delete on public.classroom_assignments;
create policy corcon_assignments_delete on public.classroom_assignments for delete to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_submissions_select on public.assignment_submissions;
create policy corcon_submissions_select on public.assignment_submissions for select to authenticated
using (
 student_id=auth.uid()
 or exists (
  select 1 from public.classroom_assignments a
  where a.id=assignment_submissions.assignment_id
    and public.corcon_rls_teacher_owns_classroom(a.classroom_id)
 )
);

-- Lessons.
drop policy if exists corcon_lessons_select on public.classroom_lessons;
create policy corcon_lessons_select on public.classroom_lessons for select to authenticated
using (teacher_id=auth.uid() or (status='published' and public.corcon_rls_is_classroom_member(classroom_id)));

drop policy if exists corcon_lessons_insert on public.classroom_lessons;
create policy corcon_lessons_insert on public.classroom_lessons for insert to authenticated
with check (
 teacher_id=auth.uid()
 and public.corcon_rls_teacher_owns_classroom(classroom_id)
 and exists(select 1 from public.classrooms c where c.id=classroom_lessons.classroom_id and c.archived_at is null)
);

drop policy if exists corcon_lessons_update on public.classroom_lessons;
create policy corcon_lessons_update on public.classroom_lessons for update to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id))
with check (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_lessons_delete on public.classroom_lessons;
create policy corcon_lessons_delete on public.classroom_lessons for delete to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

-- Announcements.
drop policy if exists corcon_announcements_select on public.classroom_announcements;
create policy corcon_announcements_select on public.classroom_announcements for select to authenticated
using (teacher_id=auth.uid() or public.corcon_rls_is_classroom_member(classroom_id));

drop policy if exists corcon_announcements_insert on public.classroom_announcements;
create policy corcon_announcements_insert on public.classroom_announcements for insert to authenticated
with check (
 teacher_id=auth.uid()
 and public.corcon_rls_teacher_owns_classroom(classroom_id)
 and exists(select 1 from public.classrooms c where c.id=classroom_announcements.classroom_id and c.archived_at is null)
);

drop policy if exists corcon_announcements_delete on public.classroom_announcements;
create policy corcon_announcements_delete on public.classroom_announcements for delete to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

-- Discussions.
drop policy if exists corcon_discussions_select on public.classroom_discussions;
create policy corcon_discussions_select on public.classroom_discussions for select to authenticated
using (teacher_id=auth.uid() or public.corcon_rls_is_classroom_member(classroom_id));

drop policy if exists corcon_discussions_insert on public.classroom_discussions;
create policy corcon_discussions_insert on public.classroom_discussions for insert to authenticated
with check (
 teacher_id=auth.uid()
 and public.corcon_rls_teacher_owns_classroom(classroom_id)
 and exists(select 1 from public.classrooms c where c.id=classroom_discussions.classroom_id and c.archived_at is null)
);

drop policy if exists corcon_discussions_update on public.classroom_discussions;
create policy corcon_discussions_update on public.classroom_discussions for update to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id))
with check (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_discussions_delete on public.classroom_discussions;
create policy corcon_discussions_delete on public.classroom_discussions for delete to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

-- Discussion posts: only the teacher who owns the classroom and its enrolled
-- students may read posts; only those participants may post while it is open.
drop policy if exists corcon_discussion_posts_select on public.classroom_discussion_posts;
create policy corcon_discussion_posts_select on public.classroom_discussion_posts for select to authenticated
using (public.corcon_rls_can_access_discussion(discussion_id));

drop policy if exists corcon_discussion_posts_insert on public.classroom_discussion_posts;
create policy corcon_discussion_posts_insert on public.classroom_discussion_posts for insert to authenticated
with check (author_id=auth.uid() and public.corcon_rls_can_post_discussion(discussion_id));

-- Profiles are visible to the profile owner and teachers of classrooms that
-- student has joined. Upsert stays limited to each user's own row.
drop policy if exists corcon_user_profiles_select on public.corcon_user_profiles;
create policy corcon_user_profiles_select on public.corcon_user_profiles for select to authenticated
using (user_id=auth.uid() or public.corcon_rls_teacher_can_view_student(user_id));

drop policy if exists corcon_user_profiles_insert on public.corcon_user_profiles;
create policy corcon_user_profiles_insert on public.corcon_user_profiles for insert to authenticated
with check (user_id=auth.uid());

drop policy if exists corcon_user_profiles_update on public.corcon_user_profiles;
create policy corcon_user_profiles_update on public.corcon_user_profiles for update to authenticated
using (user_id=auth.uid())
with check (user_id=auth.uid());

-- Keep grants explicit for the authenticated application.
grant select,insert,update,delete on public.classrooms to authenticated;
grant select,insert,update,delete on public.classroom_memberships to authenticated;
grant select,insert,update,delete on public.classroom_assignments to authenticated;
grant select on public.assignment_submissions to authenticated;
grant select,insert,update,delete on public.classroom_lessons to authenticated;
grant select,insert,delete on public.classroom_announcements to authenticated;
grant select,insert,update,delete on public.classroom_discussions to authenticated;
grant select,insert on public.classroom_discussion_posts to authenticated;
grant select,insert,update on public.corcon_user_profiles to authenticated;

commit;
