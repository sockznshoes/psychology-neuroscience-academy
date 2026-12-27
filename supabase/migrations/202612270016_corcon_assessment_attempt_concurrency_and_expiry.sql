-- CorCon Academy: serialize assessment starts per student and preserve manual grading on expiry.
-- Apply after migrations 001-015.
begin;

create or replace function public.corcon_start_assessment(p_assignment_id uuid)
returns jsonb
language plpgsql
security definer
set search_path=pg_catalog,public
as $function$
declare
 a public.classroom_assessment_assignments%rowtype;
 assessment_row public.corcon_assessments%rowtype;
 attempt_id uuid;
 attempt_no integer;
 question_data jsonb;
begin
 if auth.uid() is null then
  raise exception 'Please sign in.';
 end if;

 -- Prevent two simultaneous start requests from exceeding the attempt limit.
 perform pg_advisory_xact_lock(
  hashtextextended(auth.uid()::text || ':' || p_assignment_id::text, 0)
 );

 select * into a
 from public.classroom_assessment_assignments
 where id=p_assignment_id and published=true;

 if not found or not exists(
  select 1 from public.classroom_memberships cm
  where cm.classroom_id=a.classroom_id and cm.student_id=auth.uid()
 ) then
  raise exception 'This assessment is not assigned to your account.';
 end if;

 if a.due_at is not null and now()>a.due_at then
  raise exception 'The deadline for this assessment has passed.';
 end if;

 select * into assessment_row
 from public.corcon_assessments
 where id=a.assessment_id and status='published';

 if not found then
  raise exception 'This assessment is no longer available.';
 end if;

 -- Expired attempts containing unanswered manual-grade work remain in the
 -- teacher review queue instead of being incorrectly marked fully graded.
 update public.corcon_assessment_attempts t
 set status='submitted',
     submitted_at=now(),
     manual_grading_pending=exists(
      select 1
      from public.corcon_assessment_answers ans
      join public.corcon_assessment_questions q on q.id=ans.question_id
      where ans.attempt_id=t.id
       and q.question_type in ('short_response','essay')
       and ans.graded_at is null
     ),
     percentage=case
      when exists(
       select 1
       from public.corcon_assessment_answers ans
       join public.corcon_assessment_questions q on q.id=ans.question_id
       where ans.attempt_id=t.id
        and q.question_type in ('short_response','essay')
        and ans.graded_at is null
      ) then null
      when t.total_points=0 then null
      else round(t.score/t.total_points*100,2)
     end
 where t.assignment_id=p_assignment_id
  and t.student_id=auth.uid()
  and t.status='in_progress'
  and t.expires_at is not null
  and now()>t.expires_at;

 select id into attempt_id
 from public.corcon_assessment_attempts
 where assignment_id=p_assignment_id
  and student_id=auth.uid()
  and status='in_progress'
 order by attempt_number desc
 limit 1;

 if attempt_id is null then
  select coalesce(max(attempt_number),0)+1 into attempt_no
  from public.corcon_assessment_attempts
  where assignment_id=p_assignment_id and student_id=auth.uid();

  if attempt_no>a.max_attempts then
   raise exception 'You have used all available attempts.';
  end if;

  insert into public.corcon_assessment_attempts(
   assignment_id,student_id,attempt_number,total_points,expires_at
  )
  select p_assignment_id,auth.uid(),attempt_no,coalesce(sum(points),0),
   case when a.time_limit_minutes is null then null
    else now()+make_interval(mins=>a.time_limit_minutes) end
  from public.corcon_assessment_questions
  where assessment_id=a.assessment_id
  returning id into attempt_id;
 else
  select attempt_number into attempt_no
  from public.corcon_assessment_attempts
  where id=attempt_id;

  if exists(
   select 1 from public.corcon_assessment_attempts
   where id=attempt_id and expires_at is not null and now()>expires_at
  ) then
   raise exception 'The time limit for this attempt has expired.';
  end if;
 end if;

 select jsonb_agg(jsonb_build_object(
  'id',q.id,
  'position',q.position,
  'question_type',q.question_type,
  'prompt',q.prompt,
  'options',q.options,
  'points',q.points,
  'required',q.required
 ) order by q.position)
 into question_data
 from public.corcon_assessment_questions q
 where q.assessment_id=a.assessment_id;

 return jsonb_build_object(
  'attempt_id',attempt_id,
  'title',a.title,
  'instructions',a.instructions,
  'time_limit_minutes',a.time_limit_minutes,
  'attempt_number',attempt_no,
  'max_attempts',a.max_attempts,
  'questions',coalesce(question_data,'[]'::jsonb)
 );
end;
$function$;

revoke all on function public.corcon_start_assessment(uuid) from public,anon;
grant execute on function public.corcon_start_assessment(uuid) to authenticated;

commit;
