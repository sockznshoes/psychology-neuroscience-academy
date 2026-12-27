-- CorCon Academy: structured classroom lesson design and private comprehension responses.
-- Apply after migrations 001-010.
begin;

alter table public.classroom_lessons
 add column if not exists learning_objectives text not null default '' check(char_length(learning_objectives)<=5000),
 add column if not exists key_concepts text not null default '' check(char_length(key_concepts)<=5000),
 add column if not exists check_prompt text not null default '' check(char_length(check_prompt)<=2000);

create table if not exists public.corcon_student_lesson_responses (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references auth.users(id) on delete cascade,
 lesson_id uuid not null references public.classroom_lessons(id) on delete cascade,
 classroom_id uuid not null references public.classrooms(id) on delete cascade,
 response_text text not null check(char_length(trim(response_text)) between 1 and 12000),
 submitted_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(student_id,lesson_id)
);

create index if not exists corcon_student_lesson_responses_student
 on public.corcon_student_lesson_responses(student_id,updated_at desc);

alter table public.corcon_student_lesson_responses enable row level security;

drop policy if exists corcon_student_lesson_responses_select on public.corcon_student_lesson_responses;
create policy corcon_student_lesson_responses_select
 on public.corcon_student_lesson_responses for select to authenticated
 using(student_id=auth.uid());

drop policy if exists corcon_student_lesson_responses_insert on public.corcon_student_lesson_responses;
create policy corcon_student_lesson_responses_insert
 on public.corcon_student_lesson_responses for insert to authenticated
 with check(
  student_id=auth.uid()
  and exists(
   select 1 from public.classroom_lessons l
   join public.classroom_memberships m on m.classroom_id=l.classroom_id
   where l.id=corcon_student_lesson_responses.lesson_id
    and l.classroom_id=corcon_student_lesson_responses.classroom_id
    and l.status='published'
    and m.student_id=auth.uid()
  )
 );

drop policy if exists corcon_student_lesson_responses_update on public.corcon_student_lesson_responses;
create policy corcon_student_lesson_responses_update
 on public.corcon_student_lesson_responses for update to authenticated
 using(student_id=auth.uid())
 with check(
  student_id=auth.uid()
  and exists(
   select 1 from public.classroom_lessons l
   join public.classroom_memberships m on m.classroom_id=l.classroom_id
   where l.id=corcon_student_lesson_responses.lesson_id
    and l.classroom_id=corcon_student_lesson_responses.classroom_id
    and l.status='published'
    and m.student_id=auth.uid()
  )
 );

drop policy if exists corcon_student_lesson_responses_delete on public.corcon_student_lesson_responses;
create policy corcon_student_lesson_responses_delete
 on public.corcon_student_lesson_responses for delete to authenticated
 using(student_id=auth.uid());

grant select,insert,update,delete on public.corcon_student_lesson_responses to authenticated;

commit;
