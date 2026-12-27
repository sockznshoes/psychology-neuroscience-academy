-- Student-facing post-submission review. Correct answers are exposed only for the
-- student's own submitted/graded attempt, never while an attempt is in progress.
begin;

create or replace function public.corcon_student_assessment_review(p_attempt_id uuid)
returns jsonb
language plpgsql
security definer
set search_path=pg_catalog,public
as $function$
declare result_data jsonb; assignment_id_value uuid;
begin
 if auth.uid() is null then raise exception 'Please sign in.'; end if;
 select t.assignment_id into assignment_id_value
 from public.corcon_assessment_attempts t
 where t.id=p_attempt_id and t.student_id=auth.uid()
   and t.status in ('submitted','graded');
 if assignment_id_value is null
  or not public.corcon_rls_student_assessment_assignment(assignment_id_value) then
  raise exception 'This submitted assessment review is not available to your account.';
 end if;

 select coalesce(jsonb_agg(jsonb_build_object(
   'question_id',q.id,'prompt',q.prompt,'question_type',q.question_type,
   'options',q.options,'correct_answer',q.correct_answer,'explanation',q.explanation,
   'response',ans.response,'awarded_points',ans.awarded_points,'points',q.points,
   'is_correct',ans.is_correct,'teacher_feedback',ans.teacher_feedback
 ) order by q.position),'[]'::jsonb)
 into result_data
 from public.corcon_assessment_answers ans
 join public.corcon_assessment_questions q on q.id=ans.question_id
 where ans.attempt_id=p_attempt_id;
 return result_data;
end;
$function$;

revoke all on function public.corcon_student_assessment_review(uuid) from public,anon;
grant execute on function public.corcon_student_assessment_review(uuid) to authenticated;

commit;
