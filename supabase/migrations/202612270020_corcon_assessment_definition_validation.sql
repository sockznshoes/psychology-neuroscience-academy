-- CorCon Academy: validate teacher-created assessment definitions before storing answer keys.
-- Enforces metadata, option structure, answer-key types, and point ranges at
-- the SECURITY DEFINER RPC boundary, rather than trusting the Teacher Workspace.

begin;

create or replace function public.corcon_create_assessment(p_assessment jsonb)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  assessment_id_value uuid;
  question_item jsonb;
  option_item jsonb;
  answer_key_item jsonb;
  correct_value jsonb;
  options_value jsonb;
  question_type_value text;
  prompt_value text;
  points_value numeric;
  required_value boolean;
  position_value integer := 0;
  title_value text;
  difficulty_value text;
  assessment_type_value text;
begin
  if auth.uid() is null or not public.corcon_is_teacher() then
    raise exception 'Teacher authorization is required.';
  end if;

  if p_assessment is null
     or jsonb_typeof(p_assessment) <> 'object'
     or octet_length(p_assessment::text) > 2000000 then
    raise exception 'Assessment data must be a valid object under 2 MB.';
  end if;

  if jsonb_typeof(p_assessment->'title') is distinct from 'string' then
    raise exception 'The assessment title must be text.';
  end if;
  if jsonb_typeof(p_assessment->'subject') is distinct from 'string' then
    raise exception 'The assessment subject must be text.';
  end if;
  if (p_assessment ? 'description' and jsonb_typeof(p_assessment->'description') is distinct from 'string')
     or (p_assessment ? 'topic' and jsonb_typeof(p_assessment->'topic') is distinct from 'string')
     or (p_assessment ? 'academic_level' and jsonb_typeof(p_assessment->'academic_level') is distinct from 'string')
     or (p_assessment ? 'difficulty' and jsonb_typeof(p_assessment->'difficulty') is distinct from 'string')
     or (p_assessment ? 'assessment_type' and jsonb_typeof(p_assessment->'assessment_type') is distinct from 'string') then
    raise exception 'Assessment details must use text values.';
  end if;

  title_value := btrim(coalesce(p_assessment->>'title', ''));
  if char_length(title_value) < 2 or char_length(title_value) > 220 then
    raise exception 'The assessment title must contain 2 to 220 characters.';
  end if;

  if char_length(btrim(coalesce(p_assessment->>'subject', ''))) < 1 then
    raise exception 'Enter an assessment subject.';
  end if;

  if jsonb_typeof(p_assessment->'questions') is distinct from 'array'
     or jsonb_array_length(p_assessment->'questions') < 1
     or jsonb_array_length(p_assessment->'questions') > 100 then
    raise exception 'Add between 1 and 100 questions.';
  end if;

  difficulty_value := coalesce(p_assessment->>'difficulty', 'intermediate');
  if difficulty_value not in ('introductory', 'intermediate', 'advanced') then
    raise exception 'Choose a valid assessment difficulty.';
  end if;

  assessment_type_value := coalesce(p_assessment->>'assessment_type', 'quiz');
  if assessment_type_value not in ('practice_quiz', 'quiz', 'unit_test', 'comprehensive_exam') then
    raise exception 'Choose a valid assessment type.';
  end if;

  if char_length(coalesce(p_assessment->>'description', '')) > 4000
     or char_length(coalesce(p_assessment->>'subject', '')) > 120
     or char_length(coalesce(p_assessment->>'topic', '')) > 180
     or char_length(coalesce(p_assessment->>'academic_level', '')) > 120 then
    raise exception 'One or more assessment details exceed the allowed length.';
  end if;

  insert into public.corcon_assessments(
    created_by, source, title, description, subject, topic,
    academic_level, difficulty, assessment_type, visibility, status
  )
  values(
    auth.uid(),
    'teacher',
    title_value,
    coalesce(p_assessment->>'description', ''),
    btrim(coalesce(p_assessment->>'subject', '')),
    btrim(coalesce(p_assessment->>'topic', '')),
    btrim(coalesce(p_assessment->>'academic_level', '')),
    difficulty_value,
    assessment_type_value,
    'private',
    'published'
  )
  returning id into assessment_id_value;

  for question_item in
    select value from jsonb_array_elements(p_assessment->'questions')
  loop
    position_value := position_value + 1;

    if jsonb_typeof(question_item) is distinct from 'object' then
      raise exception 'Every question must be a JSON object.';
    end if;

    if question_item ? 'question_type'
       and jsonb_typeof(question_item->'question_type') is distinct from 'string' then
      raise exception 'Question type must be text.';
    end if;
    question_type_value := coalesce(question_item->>'question_type', 'multiple_choice');
    if question_type_value not in (
      'multiple_choice', 'multiple_select', 'true_false', 'short_response', 'essay'
    ) then
      raise exception 'Unsupported question type.';
    end if;

    if jsonb_typeof(question_item->'prompt') is distinct from 'string' then
      raise exception 'Every question prompt must be text.';
    end if;
    prompt_value := btrim(coalesce(question_item->>'prompt', ''));
    if char_length(prompt_value) < 1 or char_length(prompt_value) > 10000 then
      raise exception 'Every question needs a prompt of 1 to 10,000 characters.';
    end if;

    if question_item ? 'required' then
      if jsonb_typeof(question_item->'required') is distinct from 'boolean' then
        raise exception 'The required setting must be true or false.';
      end if;
      required_value := (question_item->>'required')::boolean;
    else
      required_value := true;
    end if;

    if question_item ? 'points' then
      if jsonb_typeof(question_item->'points') is distinct from 'number' then
        raise exception 'Question points must be a number.';
      end if;
      begin
        points_value := (question_item->>'points')::numeric;
      exception when others then
        raise exception 'Question points must be a valid number.';
      end;
    else
      points_value := 1;
    end if;

    points_value := round(points_value, 2);
    if points_value < 0.01 or points_value > 1000 then
      raise exception 'Question points must be between 0.01 and 1,000.';
    end if;

    options_value := coalesce(question_item->'options', '[]'::jsonb);
    if jsonb_typeof(options_value) is distinct from 'array' then
      raise exception 'Question options must be an array.';
    end if;

    if question_item ? 'explanation'
       and jsonb_typeof(question_item->'explanation') is distinct from 'string' then
      raise exception 'Question explanations must be text.';
    end if;
    if char_length(coalesce(question_item->>'explanation', '')) > 5000 then
      raise exception 'Question explanations cannot exceed 5,000 characters.';
    end if;

    correct_value := question_item->'correct_answer';

    if question_type_value in ('multiple_choice', 'multiple_select') then
      if jsonb_array_length(options_value) < 2
         or jsonb_array_length(options_value) > 20 then
        raise exception 'Choice questions need between 2 and 20 options.';
      end if;

      for option_item in select value from jsonb_array_elements(options_value)
      loop
        if jsonb_typeof(option_item) <> 'object'
           or not (option_item ? 'value')
           or jsonb_typeof(option_item->'value') not in ('string', 'number')
           or jsonb_typeof(option_item->'label') is distinct from 'string'
           or char_length(btrim(option_item->>'label')) < 1
           or char_length(option_item->>'label') > 500 then
          raise exception 'Each option needs a unique string/number value and a label of 1 to 500 characters.';
        end if;
      end loop;

      if (
        select count(*) from (
          select option_value->'value'
          from jsonb_array_elements(options_value) as option_rows(option_value)
          group by option_value->'value'
        ) distinct_values
      ) <> jsonb_array_length(options_value) then
        raise exception 'Answer option values must be unique within a question.';
      end if;

      if question_type_value = 'multiple_choice' then
        if jsonb_typeof(correct_value) not in ('string', 'number')
           or not exists(
             select 1
             from jsonb_array_elements(options_value) as option_rows(option_value)
             where option_value->'value' = correct_value
           ) then
          raise exception 'A multiple-choice answer key must match one listed option.';
        end if;
      else
        if jsonb_typeof(correct_value) is distinct from 'array'
           or jsonb_array_length(correct_value) < 1 then
          raise exception 'A multiple-select answer key must contain at least one option value.';
        end if;

        for answer_key_item in select value from jsonb_array_elements(correct_value)
        loop
          if jsonb_typeof(answer_key_item) not in ('string', 'number')
             or not exists(
               select 1
               from jsonb_array_elements(options_value) as candidate_rows(candidate_option)
               where candidate_option->'value' = answer_key_item
             ) then
            raise exception 'Every multiple-select answer key must match a listed option.';
          end if;
        end loop;

        if (
          select count(*) from (
            select value from jsonb_array_elements(correct_value)
            group by value
          ) distinct_answers
        ) <> jsonb_array_length(correct_value) then
          raise exception 'A multiple-select answer key cannot contain duplicate values.';
        end if;
      end if;
    elsif question_type_value = 'true_false' then
      if jsonb_typeof(correct_value) is distinct from 'boolean' then
        raise exception 'A true/false question must have a Boolean answer key.';
      end if;
      options_value := '[{"value":true,"label":"True"},{"value":false,"label":"False"}]'::jsonb;
    else
      correct_value := null;
      options_value := '[]'::jsonb;
    end if;

    insert into public.corcon_assessment_questions(
      assessment_id, position, question_type, prompt, options,
      correct_answer, explanation, points, required
    )
    values(
      assessment_id_value,
      position_value,
      question_type_value,
      prompt_value,
      options_value,
      correct_value,
      left(coalesce(question_item->>'explanation', ''), 5000),
      points_value,
      required_value
    );
  end loop;

  return assessment_id_value;
end;
$function$;

revoke all on function public.corcon_create_assessment(jsonb) from public, anon;
grant execute on function public.corcon_create_assessment(jsonb) to authenticated;

commit;
