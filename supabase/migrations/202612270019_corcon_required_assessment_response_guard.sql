-- CorCon Academy: enforce required assessment responses and assignment provenance.
-- The student RPCs re-check that the assigned assessment is an Academy-published
-- resource or belongs to the teacher who owns the classroom. Required answers are
-- enforced here, not just by browser form attributes.

begin;

create or replace function public.corcon_start_assessment(p_assignment_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  assignment_row public.classroom_assessment_assignments%rowtype;
  attempt_id uuid;
  attempt_number_value integer;
  question_data jsonb;
begin
  if auth.uid() is null then
    raise exception 'Please sign in.';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(auth.uid()::text || ':' || p_assignment_id::text, 0)
  );

  select * into assignment_row
  from public.classroom_assessment_assignments
  where id = p_assignment_id and published = true;

  if not found or not exists(
    select 1
    from public.classroom_memberships membership
    where membership.classroom_id = assignment_row.classroom_id
      and membership.student_id = auth.uid()
  ) then
    raise exception 'This assessment is not assigned to your account.';
  end if;

  if assignment_row.due_at is not null and now() > assignment_row.due_at then
    raise exception 'The deadline for this assessment has passed.';
  end if;

  if not exists(
    select 1
    from public.corcon_assessments assessment
    where assessment.id = assignment_row.assessment_id
      and assessment.status = 'published'
      and (
        (assessment.source = 'academy' and assessment.visibility = 'academy')
        or (assessment.source = 'teacher' and assessment.created_by = assignment_row.teacher_id)
      )
  ) then
    raise exception 'This assessment is no longer available to this classroom.';
  end if;

  update public.corcon_assessment_attempts attempt
  set status = 'submitted',
      submitted_at = now(),
      manual_grading_pending = exists(
        select 1
        from public.corcon_assessment_answers answer
        join public.corcon_assessment_questions question on question.id = answer.question_id
        where answer.attempt_id = attempt.id
          and question.question_type in ('short_response', 'essay')
          and answer.graded_at is null
      ),
      percentage = case
        when exists(
          select 1
          from public.corcon_assessment_answers answer
          join public.corcon_assessment_questions question on question.id = answer.question_id
          where answer.attempt_id = attempt.id
            and question.question_type in ('short_response', 'essay')
            and answer.graded_at is null
        ) then null
        when attempt.total_points = 0 then null
        else round(attempt.score / attempt.total_points * 100, 2)
      end
  where attempt.assignment_id = p_assignment_id
    and attempt.student_id = auth.uid()
    and attempt.status = 'in_progress'
    and attempt.expires_at is not null
    and now() > attempt.expires_at;

  select id into attempt_id
  from public.corcon_assessment_attempts
  where assignment_id = p_assignment_id
    and student_id = auth.uid()
    and status = 'in_progress'
  order by attempt_number desc
  limit 1;

  if attempt_id is null then
    select coalesce(max(attempt_number), 0) + 1 into attempt_number_value
    from public.corcon_assessment_attempts
    where assignment_id = p_assignment_id
      and student_id = auth.uid();

    if attempt_number_value > assignment_row.max_attempts then
      raise exception 'You have used all available attempts.';
    end if;

    insert into public.corcon_assessment_attempts(
      assignment_id, student_id, attempt_number, total_points, expires_at
    )
    select
      p_assignment_id,
      auth.uid(),
      attempt_number_value,
      coalesce(sum(question.points), 0),
      case
        when assignment_row.time_limit_minutes is null then null
        else now() + make_interval(mins => assignment_row.time_limit_minutes)
      end
    from public.corcon_assessment_questions question
    where question.assessment_id = assignment_row.assessment_id
    returning id into attempt_id;
  else
    select attempt_number into attempt_number_value
    from public.corcon_assessment_attempts
    where id = attempt_id;

    if exists(
      select 1
      from public.corcon_assessment_attempts
      where id = attempt_id
        and expires_at is not null
        and now() > expires_at
    ) then
      raise exception 'The time limit for this attempt has expired.';
    end if;
  end if;

  select jsonb_agg(jsonb_build_object(
    'id', question.id,
    'position', question.position,
    'question_type', question.question_type,
    'prompt', question.prompt,
    'options', question.options,
    'points', question.points,
    'required', question.required
  ) order by question.position)
  into question_data
  from public.corcon_assessment_questions question
  where question.assessment_id = assignment_row.assessment_id;

  return jsonb_build_object(
    'attempt_id', attempt_id,
    'title', assignment_row.title,
    'instructions', assignment_row.instructions,
    'time_limit_minutes', assignment_row.time_limit_minutes,
    'attempt_number', attempt_number_value,
    'max_attempts', assignment_row.max_attempts,
    'questions', coalesce(question_data, '[]'::jsonb)
  );
end;
$function$;

create or replace function public.corcon_submit_assessment(
  p_attempt_id uuid,
  p_answers jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  attempt_row public.corcon_assessment_attempts%rowtype;
  assignment_row public.classroom_assessment_assignments%rowtype;
  question record;
  answer_item jsonb;
  response_value jsonb;
  correct_value jsonb;
  response_option jsonb;
  is_right boolean;
  earned numeric;
  all_total numeric := 0;
  pending boolean := false;
  percent_value numeric;
begin
  if auth.uid() is null then
    raise exception 'Please sign in.';
  end if;

  select * into attempt_row
  from public.corcon_assessment_attempts
  where id = p_attempt_id
    and student_id = auth.uid()
  for update;

  if not found or attempt_row.status <> 'in_progress' then
    raise exception 'This assessment attempt is unavailable or already submitted.';
  end if;

  if p_answers is null or jsonb_typeof(p_answers) <> 'array' then
    raise exception 'Assessment answers must be submitted as an array.';
  end if;
  if jsonb_array_length(p_answers) > 200 then
    raise exception 'Assessment answers exceed the question limit.';
  end if;

  if attempt_row.expires_at is not null and now() > attempt_row.expires_at then
    raise exception 'The time limit for this attempt has expired.';
  end if;

  select * into assignment_row
  from public.classroom_assessment_assignments
  where id = attempt_row.assignment_id
    and published = true;

  if not found or not exists(
    select 1
    from public.classroom_memberships membership
    where membership.classroom_id = assignment_row.classroom_id
      and membership.student_id = auth.uid()
  ) then
    raise exception 'You are no longer enrolled in this classroom.';
  end if;

  if not exists(
    select 1
    from public.corcon_assessments assessment
    where assessment.id = assignment_row.assessment_id
      and assessment.status = 'published'
      and (
        (assessment.source = 'academy' and assessment.visibility = 'academy')
        or (assessment.source = 'teacher' and assessment.created_by = assignment_row.teacher_id)
      )
  ) then
    raise exception 'This assessment is no longer available to this classroom.';
  end if;

  for question in
    select source_question.*
    from public.corcon_assessment_questions source_question
    where source_question.assessment_id = assignment_row.assessment_id
    order by source_question.position
  loop
    select value into answer_item
    from jsonb_array_elements(p_answers)
    where value->>'question_id' = question.id::text
    limit 1;

    response_value := case
      when answer_item is null then null
      else answer_item->'response'
    end;

    if jsonb_typeof(response_value) = 'null' then
      response_value := null;
    end if;

    if question.required and (
      response_value is null
      or jsonb_typeof(response_value) = 'null'
      or (
        jsonb_typeof(response_value) = 'string'
        and nullif(trim(response_value #>> '{}'), '') is null
      )
      or case
        when jsonb_typeof(response_value) = 'array' then jsonb_array_length(response_value) = 0
        else false
      end
    ) then
      raise exception 'Answer every required question before submitting.';
    end if;

    if response_value is not null then
      if question.question_type = 'true_false' then
        if jsonb_typeof(response_value) is distinct from 'boolean' then
          raise exception 'A true/false response must be a Boolean value.';
        end if;
      elsif question.question_type = 'multiple_choice' then
        if jsonb_typeof(response_value) not in ('string', 'number')
           or not exists(
             select 1
             from jsonb_array_elements(question.options) as choice_rows(choice_value)
             where choice_value->'value' = response_value
           ) then
          raise exception 'A multiple-choice response must match one listed option.';
        end if;
      elsif question.question_type = 'multiple_select' then
        if jsonb_typeof(response_value) is distinct from 'array' then
          raise exception 'A multiple-select response must be an array.';
        end if;

        for response_option in select value from jsonb_array_elements(response_value)
        loop
          if jsonb_typeof(response_option) not in ('string', 'number')
             or not exists(
               select 1
               from jsonb_array_elements(question.options) as choice_rows(choice_value)
               where choice_value->'value' = response_option
             ) then
            raise exception 'Every multiple-select response must match a listed option.';
          end if;
        end loop;

        if (
          select count(*) from (
            select value
            from jsonb_array_elements(response_value)
            group by value
          ) unique_responses
        ) <> jsonb_array_length(response_value) then
          raise exception 'A multiple-select response cannot repeat an option.';
        end if;
      elsif question.question_type in ('short_response', 'essay') then
        if jsonb_typeof(response_value) is distinct from 'string' then
          raise exception 'A written assessment response must be text.';
        end if;
        if char_length(response_value #>> '{}') > 20000 then
          raise exception 'An assessment response exceeds the 20,000-character limit.';
        end if;
      end if;
    end if;

    correct_value := question.correct_answer;
    all_total := all_total + question.points;

    if question.question_type in ('multiple_choice', 'true_false') then
      is_right := response_value is not null and response_value = correct_value;
      earned := case when is_right then question.points else 0 end;
    elsif question.question_type = 'multiple_select' then
      if response_value is not null and jsonb_typeof(response_value) <> 'array' then
        raise exception 'A multiple-select response has an invalid format.';
      end if;
      is_right := response_value is not null and
        (select coalesce(jsonb_agg(value order by value), '[]'::jsonb)
         from jsonb_array_elements(response_value) as response_values(value))
        =
        (select coalesce(jsonb_agg(value order by value), '[]'::jsonb)
         from jsonb_array_elements(correct_value) as correct_values(value));
      earned := case when is_right then question.points else 0 end;
    else
      is_right := null;
      earned := 0;
      if response_value is not null and jsonb_typeof(response_value) <> 'null'
         and not (
           jsonb_typeof(response_value) = 'string'
           and nullif(trim(response_value #>> '{}'), '') is null
         ) then
        pending := true;
      end if;
    end if;

    insert into public.corcon_assessment_answers(
      attempt_id, question_id, response, awarded_points, is_correct
    )
    values(
      attempt_row.id, question.id, response_value, earned, is_right
    )
    on conflict (attempt_id, question_id) do update
      set response = excluded.response,
          awarded_points = excluded.awarded_points,
          is_correct = excluded.is_correct;
  end loop;

  select coalesce(sum(awarded_points), 0) into earned
  from public.corcon_assessment_answers
  where attempt_id = attempt_row.id;

  percent_value := case
    when not pending and all_total > 0 then round(earned / all_total * 100, 2)
    else null
  end;

  update public.corcon_assessment_attempts
  set status = 'submitted',
      submitted_at = now(),
      score = earned,
      total_points = all_total,
      percentage = percent_value,
      manual_grading_pending = pending
  where id = attempt_row.id;

  return jsonb_build_object(
    'score', earned,
    'total_points', all_total,
    'percentage', percent_value,
    'manual_grading_pending', pending,
    'status', 'submitted'
  );
end;
$function$;

revoke all on function public.corcon_start_assessment(uuid) from public, anon;
revoke all on function public.corcon_submit_assessment(uuid, jsonb) from public, anon;
grant execute on function public.corcon_start_assessment(uuid) to authenticated;
grant execute on function public.corcon_submit_assessment(uuid, jsonb) to authenticated;

commit;
