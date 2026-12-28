-- CorCon Academy: keep assessment definitions and answer keys writable only through trusted RPCs.
-- Teachers use corcon_create_assessment; Developers use the Academy catalog sync RPC.
-- No current browser feature needs direct authenticated writes to these tables.

begin;

drop policy if exists corcon_assessments_insert on public.corcon_assessments;
drop policy if exists corcon_assessments_update on public.corcon_assessments;
drop policy if exists corcon_assessments_delete on public.corcon_assessments;

drop policy if exists corcon_assessment_questions_teacher_insert
  on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_update
  on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_delete
  on public.corcon_assessment_questions;

revoke insert, update, delete
  on public.corcon_assessments
  from authenticated;

revoke insert, update, delete
  on public.corcon_assessment_questions
  from authenticated;

revoke insert, update, delete
  on public.classroom_assessment_assignments
  from authenticated;

revoke update
  on public.corcon_assessment_answers
  from authenticated;

create policy corcon_assessments_insert_guard
  on public.corcon_assessments
  as restrictive
  for insert
  to authenticated
  with check (false);

create policy corcon_assessments_update_guard
  on public.corcon_assessments
  as restrictive
  for update
  to authenticated
  using (false)
  with check (false);

create policy corcon_assessments_delete_guard
  on public.corcon_assessments
  as restrictive
  for delete
  to authenticated
  using (false);

create policy corcon_assessment_questions_insert_guard
  on public.corcon_assessment_questions
  as restrictive
  for insert
  to authenticated
  with check (false);

create policy corcon_assessment_questions_update_guard
  on public.corcon_assessment_questions
  as restrictive
  for update
  to authenticated
  using (false)
  with check (false);

create policy corcon_assessment_questions_delete_guard
  on public.corcon_assessment_questions
  as restrictive
  for delete
  to authenticated
  using (false);

commit;
