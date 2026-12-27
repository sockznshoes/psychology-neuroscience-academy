-- CorCon Academy: locked learning modes and classroom assignments
-- Apply after 202612260002_corcon_learning_modes_and_classrooms.sql.

begin;

-- New accounts enter the classroom/student mode unless they explicitly choose
-- the independent learner portal during first account setup.
alter table public.user_learning_profiles
  alter column learning_mode set default 'student';

create or replace function public.corcon_prevent_learning_mode_switch()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $function$
begin
  if old.learning_mode <> new.learning_mode then
    raise exception 'Your CorCon learning portal is fixed for this account. Contact the CorCon administrator if this was selected incorrectly.';
  end if;
  new.updated_at := now();
  return new;
end;
$function$;

drop trigger if exists corcon_learning_mode_lock on public.user_learning_profiles;
create trigger corcon_learning_mode_lock
before update of learning_mode on public.user_learning_profiles
for each row execute function public.corcon_prevent_learning_mode_switch();

-- The composite ownership constraint needs a matching unique key.
create unique index if not exists corcon_classrooms_id_teacher_unique
on public.classrooms(id, teacher_id);

create table if not exists public.classroom_assignments (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 2 and 180),
  instructions text not null default '' check (char_length(instructions) <= 10000),
  resource_url text not null default '' check (char_length(resource_url) <= 2000),
  due_at timestamptz,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint corcon_assignment_teacher_owns_classroom
    foreign key (classroom_id, teacher_id)
    references public.classrooms(id, teacher_id)
    on delete cascade
);

create index if not exists corcon_assignments_classroom_created_idx
on public.classroom_assignments(classroom_id, created_at desc);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.classroom_assignments(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  response_text text not null default '' check (char_length(response_text) <= 20000),
  submitted_at timestamptz not null default now(),
  grade numeric(5,2) check (grade is null or (grade >= 0 and grade <= 100)),
  feedback text not null default '' check (char_length(feedback) <= 10000),
  graded_at timestamptz,
  graded_by uuid references auth.users(id) on delete set null,
  unique (assignment_id, student_id)
);

create index if not exists corcon_submissions_student_idx
on public.assignment_submissions(student_id, submitted_at desc);

alter table public.classroom_assignments enable row level security;
alter table public.assignment_submissions enable row level security;

drop policy if exists corcon_assignments_select on public.classroom_assignments;
create policy corcon_assignments_select
on public.classroom_assignments for select to authenticated
using (
  teacher_id = auth.uid()
  or (
    published = true
    and exists (
      select 1 from public.classroom_memberships cm
      where cm.classroom_id = classroom_assignments.classroom_id
        and cm.student_id = auth.uid()
    )
  )
);

drop policy if exists corcon_assignments_insert on public.classroom_assignments;
create policy corcon_assignments_insert
on public.classroom_assignments for insert to authenticated
with check (
  teacher_id = auth.uid()
  and public.corcon_is_teacher()
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_assignments.classroom_id
      and c.teacher_id = auth.uid()
      and c.archived_at is null
  )
);

drop policy if exists corcon_assignments_update on public.classroom_assignments;
create policy corcon_assignments_update
on public.classroom_assignments for update to authenticated
using (teacher_id = auth.uid() and public.corcon_is_teacher())
with check (
  teacher_id = auth.uid()
  and public.corcon_is_teacher()
  and exists (
    select 1 from public.classrooms c
    where c.id = classroom_assignments.classroom_id
      and c.teacher_id = auth.uid()
  )
);

drop policy if exists corcon_assignments_delete on public.classroom_assignments;
create policy corcon_assignments_delete
on public.classroom_assignments for delete to authenticated
using (teacher_id = auth.uid() and public.corcon_is_teacher());

drop policy if exists corcon_submissions_select on public.assignment_submissions;
create policy corcon_submissions_select
on public.assignment_submissions for select to authenticated
using (
  student_id = auth.uid()
  or exists (
    select 1
    from public.classroom_assignments a
    join public.classrooms c on c.id = a.classroom_id
    where a.id = assignment_submissions.assignment_id
      and c.teacher_id = auth.uid()
      and public.corcon_is_teacher()
  )
);

-- Students submit through the RPC so they cannot write grades or teacher feedback.
drop policy if exists corcon_submissions_insert on public.assignment_submissions;
create policy corcon_submissions_insert
on public.assignment_submissions for insert to authenticated
with check (false);

drop policy if exists corcon_submissions_update on public.assignment_submissions;
create policy corcon_submissions_update
on public.assignment_submissions for update to authenticated
using (false) with check (false);

drop policy if exists corcon_submissions_delete on public.assignment_submissions;
create policy corcon_submissions_delete
on public.assignment_submissions for delete to authenticated
using (false);

grant select, insert, update, delete on public.classroom_assignments to authenticated;
grant select on public.assignment_submissions to authenticated;

create or replace function public.corcon_submit_assignment(
  p_assignment_id uuid,
  p_response_text text
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  current_user_id uuid := auth.uid();
  submission_id uuid;
begin
  if current_user_id is null then
    raise exception 'Please sign in before submitting an assignment.';
  end if;

  if char_length(coalesce(p_response_text, '')) > 20000 then
    raise exception 'Your response is too long.';
  end if;

  if not exists (
    select 1
    from public.classroom_assignments a
    join public.classroom_memberships cm on cm.classroom_id = a.classroom_id
    where a.id = p_assignment_id
      and a.published = true
      and cm.student_id = current_user_id
  ) then
    raise exception 'This assignment is unavailable to your account.';
  end if;

  insert into public.assignment_submissions(assignment_id, student_id, response_text, submitted_at)
  values (p_assignment_id, current_user_id, coalesce(p_response_text, ''), now())
  on conflict (assignment_id, student_id) do update
    set response_text = excluded.response_text,
        submitted_at = now()
    where assignment_submissions.grade is null
  returning id into submission_id;

  if submission_id is null then
    raise exception 'This assignment has already been graded and can no longer be changed.';
  end if;

  return submission_id;
end;
$function$;

create or replace function public.corcon_grade_submission(
  p_submission_id uuid,
  p_grade numeric,
  p_feedback text default ''
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  current_user_id uuid := auth.uid();
  updated_id uuid;
begin
  if current_user_id is null or not public.corcon_is_teacher() then
    raise exception 'Teacher authorization is required to grade work.';
  end if;

  if p_grade is null or p_grade < 0 or p_grade > 100 then
    raise exception 'Enter a grade between 0 and 100.';
  end if;

  if char_length(coalesce(p_feedback, '')) > 10000 then
    raise exception 'Feedback is too long.';
  end if;

  update public.assignment_submissions s
  set grade = p_grade,
      feedback = coalesce(p_feedback, ''),
      graded_at = now(),
      graded_by = current_user_id
  from public.classroom_assignments a
  join public.classrooms c on c.id = a.classroom_id
  where s.id = p_submission_id
    and a.id = s.assignment_id
    and a.teacher_id = current_user_id
    and c.teacher_id = current_user_id
  returning s.id into updated_id;

  if updated_id is null then
    raise exception 'Submission not found or it does not belong to one of your classrooms.';
  end if;

  return updated_id;
end;
$function$;

revoke all on function public.corcon_submit_assignment(uuid, text) from public;
revoke all on function public.corcon_submit_assignment(uuid, text) from anon;
grant execute on function public.corcon_submit_assignment(uuid, text) to authenticated;

revoke all on function public.corcon_grade_submission(uuid, numeric, text) from public;
revoke all on function public.corcon_grade_submission(uuid, numeric, text) from anon;
grant execute on function public.corcon_grade_submission(uuid, numeric, text) to authenticated;

commit;
