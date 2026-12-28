-- CorCon Academy: prevent direct client writes to assessment assignments and answers.
-- Teachers must use the validated assignment and grading RPCs. This prevents
-- bypassing assessment ownership checks or rewriting submitted response records.

begin;

drop policy if exists corcon_classroom_assessment_assignments_insert
  on public.classroom_assessment_assignments;
drop policy if exists corcon_classroom_assessment_assignments_update
  on public.classroom_assessment_assignments;
drop policy if exists corcon_classroom_assessment_assignments_delete
  on public.classroom_assessment_assignments;

create policy corcon_classroom_assessment_assignments_insert_guard
  on public.classroom_assessment_assignments
  as restrictive
  for insert
  to authenticated
  with check (false);

create policy corcon_classroom_assessment_assignments_update_guard
  on public.classroom_assessment_assignments
  as restrictive
  for update
  to authenticated
  using (false)
  with check (false);

create policy corcon_classroom_assessment_assignments_delete_guard
  on public.classroom_assessment_assignments
  as restrictive
  for delete
  to authenticated
  using (false);

drop policy if exists corcon_assessment_answers_teacher_update
  on public.corcon_assessment_answers;

create policy corcon_assessment_answers_update_guard
  on public.corcon_assessment_answers
  as restrictive
  for update
  to authenticated
  using (false)
  with check (false);

commit;
