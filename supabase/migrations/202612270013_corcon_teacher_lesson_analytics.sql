-- CorCon Academy: allow a teacher to read classroom lesson progress for enrolled students.
-- Progress records contain status/timestamps only, never private comprehension response text.
-- Apply after migrations 001-012.
begin;

drop policy if exists corcon_student_lesson_progress_teacher_select
 on public.corcon_student_lesson_progress;

create policy corcon_student_lesson_progress_teacher_select
 on public.corcon_student_lesson_progress for select to authenticated
 using (
  public.corcon_rls_teacher_can_view_student(student_id)
  and exists (
   select 1
   from public.classroom_memberships m
   where m.classroom_id=corcon_student_lesson_progress.classroom_id
     and m.student_id=corcon_student_lesson_progress.student_id
  )
 );

commit;
