-- CorCon Academy: shared assessment library, classroom quizzes/tests, attempts and grading.
-- Apply after migrations 001-007. Safe to re-run.
begin;

create table if not exists public.corcon_assessments (
 id uuid primary key default gen_random_uuid(),
 created_by uuid references auth.users(id) on delete cascade,
 source text not null default 'teacher' check(source in ('academy','teacher')),
 source_key text unique,
 title text not null check(char_length(trim(title)) between 2 and 220),
 description text not null default '' check(char_length(description)<=4000),
 subject text not null default '',
 topic text not null default '',
 academic_level text not null default '',
 difficulty text not null default 'intermediate' check(difficulty in ('introductory','intermediate','advanced')),
 assessment_type text not null default 'quiz' check(assessment_type in ('practice_quiz','quiz','unit_test','comprehensive_exam')),
 visibility text not null default 'private' check(visibility in ('private','academy')),
 status text not null default 'published' check(status in ('draft','published')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint corcon_academy_assessment_owner check ((source='academy' and created_by is null and visibility='academy') or (source='teacher' and created_by is not null))
);
create index if not exists corcon_assessments_catalog_idx
 on public.corcon_assessments(source,visibility,status,subject,topic,academic_level);
create index if not exists corcon_assessments_owner_idx
 on public.corcon_assessments(created_by,created_at desc);

create table if not exists public.corcon_assessment_questions (
 id uuid primary key default gen_random_uuid(),
 assessment_id uuid not null references public.corcon_assessments(id) on delete cascade,
 position integer not null check(position>0),
 question_type text not null check(question_type in ('multiple_choice','multiple_select','true_false','short_response','essay')),
 prompt text not null check(char_length(trim(prompt)) between 1 and 10000),
 options jsonb not null default '[]'::jsonb,
 correct_answer jsonb,
 explanation text not null default '' check(char_length(explanation)<=5000),
 points numeric(8,2) not null default 1 check(points>0 and points<=1000),
 required boolean not null default true,
 created_at timestamptz not null default now(),
 unique(assessment_id,position)
);
create index if not exists corcon_assessment_questions_order_idx
 on public.corcon_assessment_questions(assessment_id,position);

create table if not exists public.classroom_assessment_assignments (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 assessment_id uuid not null references public.corcon_assessments(id) on delete restrict,
 title text not null check(char_length(trim(title)) between 2 and 220),
 instructions text not null default '' check(char_length(instructions)<=10000),
 due_at timestamptz,
 time_limit_minutes integer check(time_limit_minutes is null or time_limit_minutes between 1 and 600),
 max_attempts integer not null default 1 check(max_attempts between 1 and 20),
 published boolean not null default true,
 reveal_results boolean not null default false,
 created_at timestamptz not null default now(),
 constraint corcon_assessment_assignment_teacher_owns_classroom
  foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_classroom_assessment_assignment_idx
 on public.classroom_assessment_assignments(classroom_id,published,due_at);

create table if not exists public.corcon_assessment_attempts (
 id uuid primary key default gen_random_uuid(),
 assignment_id uuid not null references public.classroom_assessment_assignments(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 attempt_number integer not null check(attempt_number>0),
 status text not null default 'in_progress' check(status in ('in_progress','submitted','graded')),
 started_at timestamptz not null default now(),
 submitted_at timestamptz,
 score numeric(10,2) not null default 0,
 total_points numeric(10,2) not null default 0,
 percentage numeric(6,2),
 manual_grading_pending boolean not null default false,
 teacher_feedback text not null default '',
 expires_at timestamptz,
 unique(assignment_id,student_id,attempt_number)
);
alter table public.corcon_assessment_attempts add column if not exists expires_at timestamptz;
create index if not exists corcon_assessment_attempts_assignment_idx
 on public.corcon_assessment_attempts(assignment_id,student_id,attempt_number desc);

create table if not exists public.corcon_assessment_answers (
 id uuid primary key default gen_random_uuid(),
 attempt_id uuid not null references public.corcon_assessment_attempts(id) on delete cascade,
 question_id uuid not null references public.corcon_assessment_questions(id) on delete restrict,
 response jsonb,
 awarded_points numeric(10,2) not null default 0,
 is_correct boolean,
 teacher_feedback text not null default '',
 graded_by uuid references auth.users(id) on delete set null,
 graded_at timestamptz,
 unique(attempt_id,question_id)
);
create index if not exists corcon_assessment_answers_attempt_idx
 on public.corcon_assessment_answers(attempt_id);

create or replace function public.corcon_rls_teacher_owns_assessment_assignment(p_assignment_id uuid)
returns boolean language sql stable security definer
set search_path=pg_catalog,public set row_security=off
as $function$
 select exists(select 1 from public.classroom_assessment_assignments a
  where a.id=p_assignment_id and a.teacher_id=auth.uid())
$function$;

create or replace function public.corcon_rls_student_assessment_assignment(p_assignment_id uuid)
returns boolean language sql stable security definer
set search_path=pg_catalog,public set row_security=off
as $function$
 select exists(select 1 from public.classroom_assessment_assignments a
  join public.classroom_memberships cm on cm.classroom_id=a.classroom_id
  where a.id=p_assignment_id and a.published=true and cm.student_id=auth.uid())
$function$;

create or replace function public.corcon_rls_teacher_owns_assessment(p_assessment_id uuid)
returns boolean language sql stable security definer
set search_path=pg_catalog,public set row_security=off
as $function$
 select exists(select 1 from public.corcon_assessments a
  where a.id=p_assessment_id and a.source='teacher' and a.created_by=auth.uid())
$function$;

revoke all on function public.corcon_rls_teacher_owns_assessment_assignment(uuid) from public,anon;
revoke all on function public.corcon_rls_student_assessment_assignment(uuid) from public,anon;
revoke all on function public.corcon_rls_teacher_owns_assessment(uuid) from public,anon;
grant execute on function public.corcon_rls_teacher_owns_assessment_assignment(uuid) to authenticated;
grant execute on function public.corcon_rls_student_assessment_assignment(uuid) to authenticated;
grant execute on function public.corcon_rls_teacher_owns_assessment(uuid) to authenticated;

alter table public.corcon_assessments enable row level security;
alter table public.corcon_assessment_questions enable row level security;
alter table public.classroom_assessment_assignments enable row level security;
alter table public.corcon_assessment_attempts enable row level security;
alter table public.corcon_assessment_answers enable row level security;

drop policy if exists corcon_assessments_select on public.corcon_assessments;
create policy corcon_assessments_select on public.corcon_assessments for select to authenticated
using ((source='academy' and visibility='academy' and status='published')
 or (source='teacher' and created_by=auth.uid()));
drop policy if exists corcon_assessments_insert on public.corcon_assessments;
create policy corcon_assessments_insert on public.corcon_assessments for insert to authenticated
with check (source='teacher' and created_by=auth.uid() and visibility='private');
drop policy if exists corcon_assessments_update on public.corcon_assessments;
create policy corcon_assessments_update on public.corcon_assessments for update to authenticated
using (source='teacher' and created_by=auth.uid()) with check (source='teacher' and created_by=auth.uid());
drop policy if exists corcon_assessments_delete on public.corcon_assessments;
create policy corcon_assessments_delete on public.corcon_assessments for delete to authenticated
using (source='teacher' and created_by=auth.uid());

-- Question answer keys are never directly readable by students.
drop policy if exists corcon_assessment_questions_teacher_all on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_select on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_insert on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_update on public.corcon_assessment_questions;
drop policy if exists corcon_assessment_questions_teacher_delete on public.corcon_assessment_questions;
create policy corcon_assessment_questions_teacher_select on public.corcon_assessment_questions for select to authenticated
using (public.corcon_rls_teacher_owns_assessment(assessment_id)
 or exists(select 1 from public.classroom_assessment_assignments a
  where a.assessment_id=corcon_assessment_questions.assessment_id
   and public.corcon_rls_teacher_owns_assessment_assignment(a.id)));
create policy corcon_assessment_questions_teacher_insert on public.corcon_assessment_questions for insert to authenticated
with check (public.corcon_rls_teacher_owns_assessment(assessment_id));
create policy corcon_assessment_questions_teacher_update on public.corcon_assessment_questions for update to authenticated
using (public.corcon_rls_teacher_owns_assessment(assessment_id))
with check (public.corcon_rls_teacher_owns_assessment(assessment_id));
create policy corcon_assessment_questions_teacher_delete on public.corcon_assessment_questions for delete to authenticated
using (public.corcon_rls_teacher_owns_assessment(assessment_id));

drop policy if exists corcon_classroom_assessment_assignments_select on public.classroom_assessment_assignments;
create policy corcon_classroom_assessment_assignments_select on public.classroom_assessment_assignments for select to authenticated
using (teacher_id=auth.uid() or public.corcon_rls_student_assessment_assignment(id));
drop policy if exists corcon_classroom_assessment_assignments_insert on public.classroom_assessment_assignments;
create policy corcon_classroom_assessment_assignments_insert on public.classroom_assessment_assignments for insert to authenticated
with check (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));
drop policy if exists corcon_classroom_assessment_assignments_update on public.classroom_assessment_assignments;
create policy corcon_classroom_assessment_assignments_update on public.classroom_assessment_assignments for update to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id))
with check (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));
drop policy if exists corcon_classroom_assessment_assignments_delete on public.classroom_assessment_assignments;
create policy corcon_classroom_assessment_assignments_delete on public.classroom_assessment_assignments for delete to authenticated
using (teacher_id=auth.uid() and public.corcon_rls_teacher_owns_classroom(classroom_id));

drop policy if exists corcon_assessment_attempts_select on public.corcon_assessment_attempts;
create policy corcon_assessment_attempts_select on public.corcon_assessment_attempts for select to authenticated
using (student_id=auth.uid() or public.corcon_rls_teacher_owns_assessment_assignment(assignment_id));
drop policy if exists corcon_assessment_answers_teacher_select on public.corcon_assessment_answers;
create policy corcon_assessment_answers_teacher_select on public.corcon_assessment_answers for select to authenticated
using (exists(select 1 from public.corcon_assessment_attempts t
 where t.id=corcon_assessment_answers.attempt_id
 and public.corcon_rls_teacher_owns_assessment_assignment(t.assignment_id)));
drop policy if exists corcon_assessment_answers_teacher_update on public.corcon_assessment_answers;
create policy corcon_assessment_answers_teacher_update on public.corcon_assessment_answers for update to authenticated
using (exists(select 1 from public.corcon_assessment_attempts t
 where t.id=corcon_assessment_answers.attempt_id
 and public.corcon_rls_teacher_owns_assessment_assignment(t.assignment_id)))
with check (exists(select 1 from public.corcon_assessment_attempts t
 where t.id=corcon_assessment_answers.attempt_id
 and public.corcon_rls_teacher_owns_assessment_assignment(t.assignment_id)));

grant select,insert,update,delete on public.corcon_assessments to authenticated;
grant select,insert,update,delete on public.corcon_assessment_questions to authenticated;
grant select,insert,update,delete on public.classroom_assessment_assignments to authenticated;
grant select on public.corcon_assessment_attempts to authenticated;
grant select,update on public.corcon_assessment_answers to authenticated;

-- Import/synchronize the existing Independent Learner lesson banks into a shared,
-- assignable academy catalog. The browser sends content; answer keys stay in DB.
create or replace function public.corcon_sync_academy_assessments(p_catalog jsonb)
returns integer language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare item jsonb; q jsonb; aid uuid; count_synced integer:=0; pos integer;
begin
 if auth.uid() is null or not public.corcon_is_teacher() then
  raise exception 'Teacher authorization is required to synchronize the Academy assessment library.';
 end if;
 if jsonb_typeof(p_catalog)<>'array' or jsonb_array_length(p_catalog)>1000 then
  raise exception 'The assessment catalog payload is invalid.';
 end if;
 for item in select value from jsonb_array_elements(p_catalog) loop
  if nullif(trim(item->>'lesson_id'),'') is null or jsonb_typeof(item->'questions')<>'array' then continue; end if;
  insert into public.corcon_assessments(created_by,source,source_key,title,description,subject,topic,academic_level,difficulty,assessment_type,visibility,status)
  values(null,'academy','lesson:'||left(item->>'lesson_id',180),
   left(coalesce(nullif(item->>'title',''),'Lesson assessment'),220),
   left(coalesce(item->>'description',''),4000),
   left(coalesce(item->>'subject','Psychology'),120),
   left(coalesce(item->>'topic',''),180),
   left(coalesce(item->>'academic_level','All levels'),120),
   'intermediate','practice_quiz','academy','published')
  on conflict(source_key) do update set title=excluded.title,description=excluded.description,
   subject=excluded.subject,topic=excluded.topic,academic_level=excluded.academic_level,
   updated_at=now()
  returning id into aid;
  pos:=0;
  for q in select value from jsonb_array_elements(item->'questions') loop
   pos:=pos+1;
   if pos>200 then exit; end if;
   if nullif(trim(q->>'prompt'),'') is null and nullif(trim(q->>'question'),'') is null then continue; end if;
   insert into public.corcon_assessment_questions(assessment_id,position,question_type,prompt,options,correct_answer,explanation,points,required)
   values(aid,pos,'multiple_choice',left(coalesce(nullif(q->>'prompt',''),q->>'question'),10000),
    case when jsonb_typeof(q->'answers')='array' then
      (select coalesce(jsonb_agg(jsonb_build_object('value',v,'label',v) order by ord),'[]'::jsonb)
       from jsonb_array_elements_text(q->'answers') with ordinality as a(v,ord))
     else '[]'::jsonb end,
    to_jsonb(coalesce((q->>'correct')::integer,0)),
    left(coalesce(q->>'explanation',''),5000),1,true)
   on conflict(assessment_id,position) do update set question_type=excluded.question_type,
    prompt=excluded.prompt,options=excluded.options,correct_answer=excluded.correct_answer,
    explanation=excluded.explanation,points=excluded.points,required=excluded.required;
  end loop;
  count_synced:=count_synced+1;
 end loop;
 return count_synced;
end;
$function$;

-- Teacher-created assessment builder. Questions may include answer keys because
-- this function is teacher-only; student access is through a sanitized RPC.
create or replace function public.corcon_create_assessment(p_assessment jsonb)
returns uuid language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare aid uuid; q jsonb; pos integer:=0; qtype text; key_value jsonb; opts jsonb;
begin
 if auth.uid() is null or not public.corcon_is_teacher() then raise exception 'Teacher authorization is required.'; end if;
 if jsonb_typeof(p_assessment->'questions')<>'array' or jsonb_array_length(p_assessment->'questions')<1
  or jsonb_array_length(p_assessment->'questions')>100 then raise exception 'Add between 1 and 100 questions.'; end if;
 insert into public.corcon_assessments(created_by,source,title,description,subject,topic,academic_level,difficulty,assessment_type,visibility,status)
 values(auth.uid(),'teacher',left(trim(p_assessment->>'title'),220),
  left(coalesce(p_assessment->>'description',''),4000),left(coalesce(p_assessment->>'subject',''),120),
  left(coalesce(p_assessment->>'topic',''),180),left(coalesce(p_assessment->>'academic_level',''),120),
  coalesce(p_assessment->>'difficulty','intermediate'),coalesce(p_assessment->>'assessment_type','quiz'),'private','published')
 returning id into aid;
 for q in select value from jsonb_array_elements(p_assessment->'questions') loop
  pos:=pos+1; qtype:=coalesce(q->>'question_type','multiple_choice');
  if qtype not in ('multiple_choice','multiple_select','true_false','short_response','essay') then raise exception 'Unsupported question type.'; end if;
  opts:=case when jsonb_typeof(q->'options')='array' then q->'options' else '[]'::jsonb end;
  key_value:=q->'correct_answer';
  if qtype in ('multiple_choice','multiple_select','true_false') and key_value is null then raise exception 'Every automatically graded question needs a correct answer.'; end if;
  insert into public.corcon_assessment_questions(assessment_id,position,question_type,prompt,options,correct_answer,explanation,points,required)
  values(aid,pos,qtype,left(trim(q->>'prompt'),10000),opts,key_value,left(coalesce(q->>'explanation',''),5000),
   greatest(0.01,least(1000,coalesce((q->>'points')::numeric,1))),coalesce((q->>'required')::boolean,true));
 end loop;
 return aid;
end;
$function$;

create or replace function public.corcon_assign_assessment(
 p_classroom_id uuid,p_assessment_id uuid,p_title text default null,p_instructions text default '',
 p_due_at timestamptz default null,p_time_limit_minutes integer default null,p_max_attempts integer default 1
) returns uuid language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare aid uuid; title_value text;
begin
 if auth.uid() is null or not public.corcon_is_teacher() then raise exception 'Teacher authorization is required.'; end if;
 if not exists(select 1 from public.classrooms c where c.id=p_classroom_id and c.teacher_id=auth.uid() and c.archived_at is null) then
  raise exception 'Classroom not found or not owned by this teacher.';
 end if;
 if not exists(select 1 from public.corcon_assessments a where a.id=p_assessment_id and a.status='published'
   and ((a.source='academy' and a.visibility='academy') or (a.source='teacher' and a.created_by=auth.uid()))) then
  raise exception 'Assessment not found or not available to this teacher.';
 end if;
 if p_time_limit_minutes is not null and p_time_limit_minutes not between 1 and 600 then raise exception 'Time limit must be between 1 and 600 minutes.'; end if;
 if p_max_attempts not between 1 and 20 then raise exception 'Attempts must be between 1 and 20.'; end if;
 select coalesce(nullif(trim(p_title),''),a.title) into title_value from public.corcon_assessments a where a.id=p_assessment_id;
 insert into public.classroom_assessment_assignments(classroom_id,teacher_id,assessment_id,title,instructions,due_at,time_limit_minutes,max_attempts)
 values(p_classroom_id,auth.uid(),p_assessment_id,title_value,left(coalesce(p_instructions,''),10000),p_due_at,p_time_limit_minutes,p_max_attempts)
 returning id into aid;
 return aid;
end;
$function$;

-- The only student-facing question endpoint deliberately omits correct_answer.
create or replace function public.corcon_start_assessment(p_assignment_id uuid)
returns jsonb language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare a public.classroom_assessment_assignments%rowtype; assessment_row public.corcon_assessments%rowtype;
 attempt_id uuid; attempt_no integer; question_data jsonb;
begin
 if auth.uid() is null then raise exception 'Please sign in.'; end if;
 select * into a from public.classroom_assessment_assignments where id=p_assignment_id and published=true;
 if not found or not exists(select 1 from public.classroom_memberships cm where cm.classroom_id=a.classroom_id and cm.student_id=auth.uid()) then
  raise exception 'This assessment is not assigned to your account.';
 end if;
 if a.due_at is not null and now()>a.due_at then raise exception 'The deadline for this assessment has passed.'; end if;
 select * into assessment_row from public.corcon_assessments where id=a.assessment_id and status='published';
 if not found then raise exception 'This assessment is no longer available.'; end if;
 update public.corcon_assessment_attempts set status='submitted',submitted_at=now(),manual_grading_pending=false,
  percentage=case when total_points=0 then null else round(score/total_points*100,2) end
  where assignment_id=p_assignment_id and student_id=auth.uid() and status='in_progress'
   and expires_at is not null and now()>expires_at;
 select id into attempt_id from public.corcon_assessment_attempts
  where assignment_id=p_assignment_id and student_id=auth.uid() and status='in_progress'
  order by attempt_number desc limit 1;
 if attempt_id is null then
  select coalesce(max(attempt_number),0)+1 into attempt_no from public.corcon_assessment_attempts
   where assignment_id=p_assignment_id and student_id=auth.uid();
  if attempt_no>a.max_attempts then raise exception 'You have used all available attempts.'; end if;
  insert into public.corcon_assessment_attempts(assignment_id,student_id,attempt_number,total_points,expires_at)
  select p_assignment_id,auth.uid(),attempt_no,coalesce(sum(points),0),
   case when a.time_limit_minutes is null then null else now()+make_interval(mins=>a.time_limit_minutes) end
  from public.corcon_assessment_questions where assessment_id=a.assessment_id
  returning id into attempt_id;
 else
  select attempt_number into attempt_no from public.corcon_assessment_attempts where id=attempt_id;
  if exists(select 1 from public.corcon_assessment_attempts where id=attempt_id and expires_at is not null and now()>expires_at) then
   raise exception 'The time limit for this attempt has expired.';
  end if;
 end if;
 select jsonb_agg(jsonb_build_object('id',q.id,'position',q.position,'question_type',q.question_type,
  'prompt',q.prompt,'options',q.options,'points',q.points,'required',q.required) order by q.position)
 into question_data from public.corcon_assessment_questions q where q.assessment_id=a.assessment_id;
 return jsonb_build_object('attempt_id',attempt_id,'title',a.title,'instructions',a.instructions,
  'time_limit_minutes',a.time_limit_minutes,'attempt_number',attempt_no,'max_attempts',a.max_attempts,
  'questions',coalesce(question_data,'[]'::jsonb));
end;
$function$;

create or replace function public.corcon_submit_assessment(p_attempt_id uuid,p_answers jsonb)
returns jsonb language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare t public.corcon_assessment_attempts%rowtype; a public.classroom_assessment_assignments%rowtype;
 q record; answer_item jsonb; response_value jsonb; correct_value jsonb; is_right boolean;
 earned numeric; objective_total numeric:=0; all_total numeric:=0; pending boolean:=false;
 percent_value numeric;
begin
 if auth.uid() is null then raise exception 'Please sign in.'; end if;
 select * into t from public.corcon_assessment_attempts where id=p_attempt_id and student_id=auth.uid() for update;
 if not found or t.status<>'in_progress' then raise exception 'This assessment attempt is unavailable or already submitted.'; end if;
 if jsonb_typeof(p_answers)<>'array' then raise exception 'Assessment answers are invalid.'; end if;
 if exists(select 1 from public.corcon_assessment_attempts where id=t.id and expires_at is not null and now()>expires_at) then raise exception 'The time limit for this attempt has expired.'; end if;
 select * into a from public.classroom_assessment_assignments where id=t.assignment_id and published=true;
 if not found or not exists(select 1 from public.classroom_memberships cm where cm.classroom_id=a.classroom_id and cm.student_id=auth.uid()) then
  raise exception 'You are no longer enrolled in this classroom.';
 end if;
 for q in select qu.* from public.corcon_assessment_questions qu
  join public.corcon_assessments ass on ass.id=qu.assessment_id
  where ass.id=a.assessment_id order by qu.position
 loop
  select value into answer_item from jsonb_array_elements(p_answers)
   where value->>'question_id'=q.id::text limit 1;
  response_value:=case when answer_item is null then null else answer_item->'response' end;
  correct_value:=q.correct_answer;
  all_total:=all_total+q.points;
  if q.question_type in ('multiple_choice','true_false') then
   is_right:=response_value is not null and response_value=correct_value;
   earned:=case when is_right then q.points else 0 end;
   objective_total:=objective_total+q.points;
  elsif q.question_type='multiple_select' then
   is_right:=response_value is not null and
    (select coalesce(array_agg(v order by v),array[]::text[]) from jsonb_array_elements_text(response_value) as r(v))
    =(select coalesce(array_agg(v order by v),array[]::text[]) from jsonb_array_elements_text(correct_value) as c(v));
   earned:=case when is_right then q.points else 0 end;
   objective_total:=objective_total+q.points;
  else
   is_right:=null; earned:=0; pending:=true;
  end if;
  insert into public.corcon_assessment_answers(attempt_id,question_id,response,awarded_points,is_correct)
  values(t.id,q.id,response_value,earned,is_right)
  on conflict(attempt_id,question_id) do update set response=excluded.response,awarded_points=excluded.awarded_points,is_correct=excluded.is_correct;
 end loop;
 select coalesce(sum(awarded_points),0) into earned from public.corcon_assessment_answers where attempt_id=t.id;
 percent_value:=case when not pending and all_total>0 then round(earned/all_total*100,2) else null end;
 update public.corcon_assessment_attempts set status='submitted',submitted_at=now(),score=earned,total_points=all_total,
  percentage=percent_value,manual_grading_pending=pending where id=t.id;
 return jsonb_build_object('score',earned,'total_points',all_total,'percentage',percent_value,
  'manual_grading_pending',pending,'status','submitted');
end;
$function$;

create or replace function public.corcon_grade_assessment_answer(
 p_answer_id uuid,p_points numeric,p_feedback text default ''
) returns uuid language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare t public.corcon_assessment_attempts%rowtype; q public.corcon_assessment_questions%rowtype; answer_row public.corcon_assessment_answers%rowtype;
 total numeric; earned numeric; pending boolean; graded_id uuid;
begin
 if auth.uid() is null or not public.corcon_is_teacher() then raise exception 'Teacher authorization is required to grade this response.'; end if;
 select an.* into answer_row from public.corcon_assessment_answers an
 join public.corcon_assessment_attempts at on at.id=an.attempt_id
 join public.classroom_assessment_assignments ca on ca.id=at.assignment_id
 where an.id=p_answer_id and ca.teacher_id=auth.uid();
 if not found then raise exception 'Answer not found in one of your classrooms.'; end if;
 select * into q from public.corcon_assessment_questions where id=answer_row.question_id;
 if p_points is null or p_points<0 or p_points>q.points then raise exception 'Points must be between zero and the question point value.'; end if;
 if char_length(coalesce(p_feedback,''))>5000 then raise exception 'Feedback is too long.'; end if;
 update public.corcon_assessment_answers set awarded_points=p_points,teacher_feedback=coalesce(p_feedback,''),
  graded_by=auth.uid(),graded_at=now(),is_correct=(p_points=q.points) where id=p_answer_id;
 select at.* into t from public.corcon_assessment_attempts at where at.id=answer_row.attempt_id;
 select coalesce(sum(qu.points),0) into total from public.corcon_assessment_questions qu
  join public.classroom_assessment_assignments ca on ca.assessment_id=qu.assessment_id
  where ca.id=t.assignment_id;
 select coalesce(sum(an.awarded_points),0) into earned from public.corcon_assessment_answers an where an.attempt_id=t.id;
 select exists(select 1 from public.corcon_assessment_answers an
  join public.corcon_assessment_questions qu on qu.id=an.question_id
  where an.attempt_id=t.id and qu.question_type in ('short_response','essay') and an.graded_at is null) into pending;
 update public.corcon_assessment_attempts set score=earned,total_points=total,
  manual_grading_pending=pending,status=case when pending then 'submitted' else 'graded' end,
  percentage=case when pending or total=0 then null else round(earned/total*100,2) end
 where id=t.id;
 return p_answer_id;
end;
$function$;

create or replace function public.corcon_student_assessment_results(p_assignment_id uuid)
returns jsonb language plpgsql security definer
set search_path=pg_catalog,public
as $function$
declare result_data jsonb;
begin
 if auth.uid() is null or not public.corcon_rls_student_assessment_assignment(p_assignment_id) then
  raise exception 'This assessment is not assigned to your account.';
 end if;
 select jsonb_agg(jsonb_build_object('attempt_number',t.attempt_number,'status',t.status,
  'submitted_at',t.submitted_at,'score',t.score,'total_points',t.total_points,'percentage',t.percentage,
  'manual_grading_pending',t.manual_grading_pending,'teacher_feedback',t.teacher_feedback)
  order by t.attempt_number desc) into result_data
 from public.corcon_assessment_attempts t
 where t.assignment_id=p_assignment_id and t.student_id=auth.uid();
 return coalesce(result_data,'[]'::jsonb);
end;
$function$;

-- Explicitly lock down the RPC surface.
revoke all on function public.corcon_sync_academy_assessments(jsonb) from public,anon;
revoke all on function public.corcon_create_assessment(jsonb) from public,anon;
revoke all on function public.corcon_assign_assessment(uuid,uuid,text,text,timestamptz,integer,integer) from public,anon;
revoke all on function public.corcon_start_assessment(uuid) from public,anon;
revoke all on function public.corcon_submit_assessment(uuid,jsonb) from public,anon;
revoke all on function public.corcon_grade_assessment_answer(uuid,numeric,text) from public,anon;
revoke all on function public.corcon_student_assessment_results(uuid) from public,anon;
grant execute on function public.corcon_sync_academy_assessments(jsonb) to authenticated;
grant execute on function public.corcon_create_assessment(jsonb) to authenticated;
grant execute on function public.corcon_assign_assessment(uuid,uuid,text,text,timestamptz,integer,integer) to authenticated;
grant execute on function public.corcon_start_assessment(uuid) to authenticated;
grant execute on function public.corcon_submit_assessment(uuid,jsonb) to authenticated;
grant execute on function public.corcon_grade_assessment_answer(uuid,numeric,text) to authenticated;
grant execute on function public.corcon_student_assessment_results(uuid) to authenticated;

commit;
