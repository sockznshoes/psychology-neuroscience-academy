-- CorCon Academy: restrict manual grading to submitted written responses.
-- Serialize concurrent grading operations per attempt and revalidate question ownership.

begin;

create or replace function public.corcon_grade_assessment_answer(
  p_answer_id uuid,
  p_points numeric,
  p_feedback text default ''
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  attempt_id_value uuid;
  graded_answer_id uuid;
  attempt_row public.corcon_assessment_attempts%rowtype;
  answer_row public.corcon_assessment_answers%rowtype;
  assignment_row public.classroom_assessment_assignments%rowtype;
  question_row public.corcon_assessment_questions%rowtype;
  total_points_value numeric;
  earned_points_value numeric;
  grading_pending_value boolean;
begin
  if auth.uid() is null or not public.corcon_is_teacher() then
    raise exception 'Teacher authorization is required to grade this response.';
  end if;

  select answer.attempt_id
  into attempt_id_value
  from public.corcon_assessment_answers answer
  where answer.id = p_answer_id;

  if attempt_id_value is null then
    raise exception 'Answer not found in one of your classrooms.';
  end if;

  -- Lock the attempt first so simultaneous grading of separate answers in the
  -- same attempt cannot race while recalculating its score and status.
  select *
  into attempt_row
  from public.corcon_assessment_attempts attempt
  where attempt.id = attempt_id_value
  for update;

  if not found or attempt_row.status not in ('submitted', 'graded') then
    raise exception 'Only submitted assessment attempts can be manually graded.';
  end if;

  select *
  into answer_row
  from public.corcon_assessment_answers answer
  where answer.id = p_answer_id
    and answer.attempt_id = attempt_row.id
  for update;

  if not found then
    raise exception 'Answer not found in this assessment attempt.';
  end if;

  select *
  into assignment_row
  from public.classroom_assessment_assignments assignment
  where assignment.id = attempt_row.assignment_id
    and assignment.teacher_id = auth.uid();

  if not found then
    raise exception 'Answer not found in one of your classrooms.';
  end if;

  select *
  into question_row
  from public.corcon_assessment_questions question
  where question.id = answer_row.question_id
    and question.assessment_id = assignment_row.assessment_id;

  if not found then
    raise exception 'The answer does not belong to this assigned assessment.';
  end if;

  if question_row.question_type not in ('short_response', 'essay') then
    raise exception 'Only written-response questions can be manually graded.';
  end if;

  if p_points is null or p_points < 0 or p_points > question_row.points then
    raise exception 'Points must be between zero and the question point value.';
  end if;

  if char_length(coalesce(p_feedback, '')) > 5000 then
    raise exception 'Feedback is too long.';
  end if;

  update public.corcon_assessment_answers
  set awarded_points = p_points,
      teacher_feedback = coalesce(p_feedback, ''),
      graded_by = auth.uid(),
      graded_at = now(),
      is_correct = (p_points = question_row.points)
  where id = answer_row.id
    and attempt_id = attempt_row.id
  returning id into graded_answer_id;

  if graded_answer_id is null then
    raise exception 'The written response could not be graded.';
  end if;

  select coalesce(sum(question.points), 0)
  into total_points_value
  from public.corcon_assessment_questions question
  where question.assessment_id = assignment_row.assessment_id;

  select coalesce(sum(answer.awarded_points), 0)
  into earned_points_value
  from public.corcon_assessment_answers answer
  where answer.attempt_id = attempt_row.id;

  select exists (
    select 1
    from public.corcon_assessment_answers answer
    join public.corcon_assessment_questions question
      on question.id = answer.question_id
    where answer.attempt_id = attempt_row.id
      and question.question_type in ('short_response', 'essay')
      and answer.graded_at is null
  )
  into grading_pending_value;

  update public.corcon_assessment_attempts
  set score = earned_points_value,
      total_points = total_points_value,
      manual_grading_pending = grading_pending_value,
      status = case when grading_pending_value then 'submitted' else 'graded' end,
      percentage = case
        when grading_pending_value or total_points_value = 0 then null
        else round(earned_points_value / total_points_value * 100, 2)
      end
  where id = attempt_row.id;

  return answer_row.id;
end;
$function$;

revoke all on function public.corcon_grade_assessment_answer(uuid, numeric, text) from public, anon;
grant execute on function public.corcon_grade_assessment_answer(uuid, numeric, text) to authenticated;

commit;
