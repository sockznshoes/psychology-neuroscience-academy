-- CorCon Academy: enforce the teacher's answer-release setting in student review.
-- Apply after migrations 001-013.
-- Migration 012 exposed answer keys to any student with a submitted attempt.
-- This replacement keeps review private to the student's own completed attempt
-- and releases answer keys/explanations only when the assignment permits it.
begin;

create or replace function public.corcon_student_assessment_review(p_attempt_id uuid)
returns jsonb
language plpgsql
security definer
set search_path=pg_catalog,public
as $function$
declare
 result_data jsonb;
 assignment_id_value uuid;
 reveal_answers boolean := false;
begin
 if auth.uid() is null then
  raise exception 'Please sign in.';
 end if;

 select t.assignment_id into assignment_id_value
 from public.corcon_assessment_attempts t
 where t.id=p_attempt_id
  and t.student_id=auth.uid()
  and t.status in ('submitted','graded');

 if assignment_id_value is null
  or not public.corcon_rls_student_assessment_assignment(assignment_id_value) then
  raise exception 'This submitted assessment review is not available to your account.';
 end if;

 select a.reveal_results into reveal_answers
 from public.classroom_assessment_assignments a
 where a.id=assignment_id_value
  and a.published=true;

 select coalesce(jsonb_agg(jsonb_build_object(
  'question_id',q.id,
  'prompt',q.prompt,
  'question_type',q.question_type,
  'options',q.options,
  'correct_answer',case when reveal_answers then q.correct_answer else null end,
  'explanation',case when reveal_answers then q.explanation else '' end,
  'answer_revealed',coalesce(reveal_answers,false),
  'response',ans.response,
  'awarded_points',ans.awarded_points,
  'points',q.points,
  'is_correct',ans.is_correct,
  'teacher_feedback',ans.teacher_feedback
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
