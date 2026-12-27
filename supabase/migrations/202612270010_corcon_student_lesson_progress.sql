-- CorCon Academy: private per-student progress for teacher-published classroom lessons.
-- Apply after migrations 001-009.
begin;

create table if not exists public.corcon_student_lesson_progress (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references auth.users(id) on delete cascade,
 lesson_id uuid not null references public.classroom_lessons(id) on delete cascade,
 classroom_id uuid not null references public.classrooms(id) on delete cascade,
 status text not null default 'in_progress' check (status in ('in_progress','completed')),
 started_at timestamptz not null default now(),
 completed_at timestamptz,
 updated_at timestamptz not null default now(),
 unique(student_id, lesson_id),
 constraint corcon_student_lesson_progress_completion_check
  check ((status='completed' and completed_at is not null) or (status='in_progress' and completed_at is null))
);

create index if not exists corcon_student_lesson_progress_student_updated
 on public.corcon_student_lesson_progress(student_id, updated_at desc);
create index if not exists corcon_student_lesson_progress_classroom
 on public.corcon_student_lesson_progress(classroom_id, status);

alter table public.corcon_student_lesson_progress enable row level security;

drop policy if exists corcon_student_lesson_progress_select on public.corcon_student_lesson_progress;
create policy corcon_student_lesson_progress_select
 on public.corcon_student_lesson_progress for select to authenticated
 using (student_id=auth.uid());

drop policy if exists corcon_student_lesson_progress_insert on public.corcon_student_lesson_progress;
create policy corcon_student_lesson_progress_insert
 on public.corcon_student_lesson_progress for insert to authenticated
 with check (
  student_id=auth.uid()
  and exists (
   select 1 from public.classroom_lessons l
   join public.classroom_memberships m on m.classroom_id=l.classroom_id
   where l.id=corcon_student_lesson_progress.lesson_id
    and l.classroom_id=corcon_student_lesson_progress.classroom_id
    and l.status='published'
    and m.student_id=auth.uid()
  )
 );

drop policy if exists corcon_student_lesson_progress_update on public.corcon_student_lesson_progress;
create policy corcon_student_lesson_progress_update
 on public.corcon_student_lesson_progress for update to authenticated
 using (student_id=auth.uid())
 with check (
  student_id=auth.uid()
  and exists (
   select 1 from public.classroom_lessons l
   join public.classroom_memberships m on m.classroom_id=l.classroom_id
   where l.id=corcon_student_lesson_progress.lesson_id
    and l.classroom_id=corcon_student_lesson_progress.classroom_id
    and l.status='published'
    and m.student_id=auth.uid()
  )
 );

drop policy if exists corcon_student_lesson_progress_delete on public.corcon_student_lesson_progress;
create policy corcon_student_lesson_progress_delete
 on public.corcon_student_lesson_progress for delete to authenticated
 using (student_id=auth.uid());

grant select, insert, update, delete on public.corcon_student_lesson_progress to authenticated;

commit;
