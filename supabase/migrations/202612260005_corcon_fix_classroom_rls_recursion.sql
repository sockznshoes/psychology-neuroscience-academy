-- CorCon Academy: break the classrooms <-> classroom_memberships RLS recursion.
-- Apply after migrations 002, 003 and 004. Safe to rerun. For a single consolidated setup, use migration 007 instead.
begin;

-- These SECURITY DEFINER helpers are owned by the migration owner (normally postgres)
-- and bypass table RLS internally. They expose only boolean answers about auth.uid().
create or replace function public.corcon_rls_is_classroom_member(p_classroom_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
  select exists (
    select 1
    from public.classroom_memberships cm
    where cm.classroom_id = p_classroom_id
      and cm.student_id = auth.uid()
  );
$function$;

create or replace function public.corcon_rls_teacher_owns_classroom(p_classroom_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
  select exists (
    select 1
    from public.classrooms c
    where c.id = p_classroom_id
      and c.teacher_id = auth.uid()
  )
  and public.corcon_is_teacher();
$function$;

create or replace function public.corcon_rls_can_access_discussion(p_discussion_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
  select exists (
    select 1
    from public.classroom_discussions d
    left join public.classroom_memberships cm
      on cm.classroom_id = d.classroom_id
     and cm.student_id = auth.uid()
    where d.id = p_discussion_id
      and (
        d.teacher_id = auth.uid()
        or cm.student_id = auth.uid()
      )
  );
$function$;

create or replace function public.corcon_rls_can_post_discussion(p_discussion_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
  select exists (
    select 1
    from public.classroom_discussions d
    left join public.classroom_memberships cm
      on cm.classroom_id = d.classroom_id
     and cm.student_id = auth.uid()
    where d.id = p_discussion_id
      and d.status = 'open'
      and (
        d.teacher_id = auth.uid()
        or cm.student_id = auth.uid()
      )
  );
$function$;

revoke all on function public.corcon_rls_is_classroom_member(uuid) from public, anon;
revoke all on function public.corcon_rls_teacher_owns_classroom(uuid) from public, anon;
revoke all on function public.corcon_rls_can_access_discussion(uuid) from public, anon;
revoke all on function public.corcon_rls_can_post_discussion(uuid) from public, anon;
grant execute on function public.corcon_rls_is_classroom_member(uuid) to authenticated;
grant execute on function public.corcon_rls_teacher_owns_classroom(uuid) to authenticated;
grant execute on function public.corcon_rls_can_access_discussion(uuid) to authenticated;
grant execute on function public.corcon_rls_can_post_discussion(uuid) to authenticated;

-- The old policies queried each other's tables directly, forming a recursive loop.
drop policy if exists corcon_classrooms_select on public.classrooms;
create policy corcon_classrooms_select
on public.classrooms for select to authenticated
using (
  teacher_id = auth.uid()
  or public.corcon_rls_is_classroom_member(id)
);

drop policy if exists corcon_classroom_memberships_select on public.classroom_memberships;
create policy corcon_classroom_memberships_select
on public.classroom_memberships for select to authenticated
using (
  student_id = auth.uid()
  or public.corcon_rls_teacher_owns_classroom(classroom_id)
);

drop policy if exists corcon_classroom_memberships_delete on public.classroom_memberships;
create policy corcon_classroom_memberships_delete
on public.classroom_memberships for delete to authenticated
using (
  student_id = auth.uid()
  or public.corcon_rls_teacher_owns_classroom(classroom_id)
);

-- Assignments: use the recursion-safe membership/ownership helpers.
drop policy if exists corcon_assignments_select on public.classroom_assignments;
create policy corcon_assignments_select
on public.classroom_assignments for select to authenticated
using (
  teacher_id = auth.uid()
  or (
    published = true
    and public.corcon_rls_is_classroom_member(classroom_id)
  )
);

drop policy if exists corcon_assignments_insert on public.classroom_assignments;
create policy corcon_assignments_insert
on public.classroom_assignments for insert to authenticated
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_assignments.classroom_id
      and c.archived_at is null
  )
);

drop policy if exists corcon_assignments_update on public.classroom_assignments;
create policy corcon_assignments_update
on public.classroom_assignments for update to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
)
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

drop policy if exists corcon_assignments_delete on public.classroom_assignments;
create policy corcon_assignments_delete
on public.classroom_assignments for delete to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

drop policy if exists corcon_submissions_select on public.assignment_submissions;
create policy corcon_submissions_select
on public.assignment_submissions for select to authenticated
using (
  student_id = auth.uid()
  or exists (
    select 1
    from public.classroom_assignments a
    where a.id = assignment_submissions.assignment_id
      and public.corcon_rls_teacher_owns_classroom(a.classroom_id)
  )
);

-- Classroom lessons.
drop policy if exists corcon_lessons_select on public.classroom_lessons;
create policy corcon_lessons_select
on public.classroom_lessons for select to authenticated
using (
  teacher_id = auth.uid()
  or (
    status = 'published'
    and public.corcon_rls_is_classroom_member(classroom_id)
  )
);

drop policy if exists corcon_lessons_insert on public.classroom_lessons;
create policy corcon_lessons_insert
on public.classroom_lessons for insert to authenticated
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_lessons.classroom_id
      and c.archived_at is null
  )
);

drop policy if exists corcon_lessons_update on public.classroom_lessons;
create policy corcon_lessons_update
on public.classroom_lessons for update to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
)
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

drop policy if exists corcon_lessons_delete on public.classroom_lessons;
create policy corcon_lessons_delete
on public.classroom_lessons for delete to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

-- Classroom announcements.
drop policy if exists corcon_announcements_select on public.classroom_announcements;
create policy corcon_announcements_select
on public.classroom_announcements for select to authenticated
using (
  teacher_id = auth.uid()
  or public.corcon_rls_is_classroom_member(classroom_id)
);

drop policy if exists corcon_announcements_insert on public.classroom_announcements;
create policy corcon_announcements_insert
on public.classroom_announcements for insert to authenticated
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_announcements.classroom_id
      and c.archived_at is null
  )
);

drop policy if exists corcon_announcements_delete on public.classroom_announcements;
create policy corcon_announcements_delete
on public.classroom_announcements for delete to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

-- Classroom discussions.
drop policy if exists corcon_discussions_select on public.classroom_discussions;
create policy corcon_discussions_select
on public.classroom_discussions for select to authenticated
using (
  teacher_id = auth.uid()
  or public.corcon_rls_is_classroom_member(classroom_id)
);

drop policy if exists corcon_discussions_insert on public.classroom_discussions;
create policy corcon_discussions_insert
on public.classroom_discussions for insert to authenticated
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_discussions.classroom_id
      and c.archived_at is null
  )
);

drop policy if exists corcon_discussions_update on public.classroom_discussions;
create policy corcon_discussions_update
on public.classroom_discussions for update to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
)
with check (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

drop policy if exists corcon_discussions_delete on public.classroom_discussions;
create policy corcon_discussions_delete
on public.classroom_discussions for delete to authenticated
using (
  teacher_id = auth.uid()
  and public.corcon_rls_teacher_owns_classroom(classroom_id)
);

-- A post is visible/writable only to the teacher who owns its discussion
-- or a student enrolled in that discussion's classroom.
drop policy if exists corcon_discussion_posts_select on public.classroom_discussion_posts;
create policy corcon_discussion_posts_select
on public.classroom_discussion_posts for select to authenticated
using (public.corcon_rls_can_access_discussion(discussion_id));

drop policy if exists corcon_discussion_posts_insert on public.classroom_discussion_posts;
create policy corcon_discussion_posts_insert
on public.classroom_discussion_posts for insert to authenticated
with check (
  author_id = auth.uid()
  and public.corcon_rls_can_post_discussion(discussion_id)
);

commit;
