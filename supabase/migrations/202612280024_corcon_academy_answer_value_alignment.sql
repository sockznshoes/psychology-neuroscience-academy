-- CorCon Academy: align synced Academy answer keys with the option values students submit.
-- The lesson question banks store a zero-based answer index plus text choices.
-- Persist the selected option's value, not the positional index, in the shared catalog.

begin;

-- Repair existing Academy records created by the earlier sync function.
update public.corcon_assessment_questions question
set correct_answer = (
  case
    when jsonb_typeof(question.options) = 'array' then question.options
    else '[]'::jsonb
  end
) -> (question.correct_answer #>> '{}')::integer -> 'value'
from public.corcon_assessments assessment
where assessment.id = question.assessment_id
  and assessment.source = 'academy'
  and jsonb_typeof(question.correct_answer) = 'number'
  and (question.correct_answer #>> '{}') ~ '^(0|[1-9]|1[0-9])
  and jsonb_typeof(
    question.options -> (question.correct_answer #>> '{}')::integer -> 'value'
  ) in ('string', 'number');

create or replace function public.corcon_sync_academy_assessments(p_catalog jsonb)
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  item jsonb;
  question_item jsonb;
  assessment_id_value uuid;
  synced_count integer := 0;
  position_value integer;
  correct_index integer;
  prompt_value text;
begin
  if auth.uid() is null or not public.corcon_is_developer() then
    raise exception 'Developer authorization is required to synchronize the Academy assessment catalog.';
  end if;

  if p_catalog is null or jsonb_typeof(p_catalog) is distinct from 'array' then
    raise exception 'The assessment catalog payload must be an array.';
  end if;

  if jsonb_array_length(p_catalog) > 1000
     or octet_length(p_catalog::text) > 8000000 then
    raise exception 'The assessment catalog payload exceeds the allowed size or item count.';
  end if;

  for item in select value from jsonb_array_elements(p_catalog) loop
    if jsonb_typeof(item) is distinct from 'object'
       or nullif(trim(item->>'lesson_id'), '') is null
       or jsonb_typeof(item->'questions') is distinct from 'array' then
      continue;
    end if;

    insert into public.corcon_assessments(
      created_by, source, source_key, title, description, subject, topic,
      academic_level, difficulty, assessment_type, visibility, status
    )
    values(
      null,
      'academy',
      'lesson:' || left(item->>'lesson_id', 180),
      left(coalesce(nullif(item->>'title', ''), 'Lesson assessment'), 220),
      left(coalesce(item->>'description', ''), 4000),
      left(coalesce(item->>'subject', 'Psychology'), 120),
      left(coalesce(item->>'topic', ''), 180),
      left(coalesce(item->>'academic_level', 'All levels'), 120),
      'intermediate',
      'practice_quiz',
      'academy',
      'published'
    )
    on conflict (source_key) do update
      set title = excluded.title,
          description = excluded.description,
          subject = excluded.subject,
          topic = excluded.topic,
          academic_level = excluded.academic_level,
          updated_at = now()
    returning id into assessment_id_value;

    position_value := 0;

    for question_item in
      select value from jsonb_array_elements(item->'questions')
    loop
      position_value := position_value + 1;
      if position_value > 200 then
        exit;
      end if;

      if jsonb_typeof(question_item) is distinct from 'object' then
        raise exception 'Every Academy question must be a JSON object.';
      end if;

      prompt_value := btrim(coalesce(
        nullif(question_item->>'prompt', ''),
        question_item->>'question',
        ''
      ));

      if prompt_value = '' then
        continue;
      end if;

      if char_length(prompt_value) > 10000 then
        raise exception 'An Academy question prompt exceeds the 10,000-character limit.';
      end if;

      if jsonb_typeof(question_item->'answers') is distinct from 'array' then
        raise exception 'Every Academy multiple-choice question needs an answer-option array.';
      end if;

      if jsonb_array_length(question_item->'answers') < 2
         or jsonb_array_length(question_item->'answers') > 20 then
        raise exception 'Every Academy multiple-choice question needs 2 to 20 answer options.';
      end if;

      if jsonb_typeof(question_item->'correct') is distinct from 'number'
         or (question_item->>'correct') !~ '^[0-9]+$' then
        raise exception 'Every Academy question must include a valid zero-based correct-answer index.';
      end if;

      correct_index := (question_item->>'correct')::integer;

      if correct_index < 0
         or correct_index >= jsonb_array_length(question_item->'answers') then
        raise exception 'An Academy correct-answer index is outside its option list.';
      end if;

      if exists (
        select 1
        from jsonb_array_elements(question_item->'answers') as option_rows(option_value)
        where jsonb_typeof(option_rows.option_value) is distinct from 'string'
           or char_length(btrim(option_rows.option_value #>> '{}')) < 1
           or char_length(option_rows.option_value #>> '{}') > 500
      ) then
        raise exception 'Academy answer options must be nonempty text up to 500 characters.';
      end if;

      insert into public.corcon_assessment_questions(
        assessment_id, position, question_type, prompt, options,
        correct_answer, explanation, points, required
      )
      values(
        assessment_id_value,
        position_value,
        'multiple_choice',
        prompt_value,
        (
          select coalesce(
            jsonb_agg(
              jsonb_build_object(
                'value', option_value #>> '{}',
                'label', option_value #>> '{}'
              )
              order by option_number
            ),
            '[]'::jsonb
          )
          from jsonb_array_elements(question_item->'answers')
            with ordinality as answer_options(option_value, option_number)
        ),
        question_item->'answers' -> correct_index,
        left(coalesce(question_item->>'explanation', ''), 5000),
        1,
        true
      )
      on conflict (assessment_id, position) do update
        set question_type = excluded.question_type,
            prompt = excluded.prompt,
            options = excluded.options,
            correct_answer = excluded.correct_answer,
            explanation = excluded.explanation,
            points = excluded.points,
            required = excluded.required;
    end loop;

    synced_count := synced_count + 1;
  end loop;

  return synced_count;
end;
$function$;

revoke all on function public.corcon_sync_academy_assessments(jsonb) from public, anon;
grant execute on function public.corcon_sync_academy_assessments(jsonb) to authenticated;

commit;

  and (question.correct_answer #>> '{}')::integer >= 0
  and (question.correct_answer #>> '{}')::integer < jsonb_array_length(
    case
      when jsonb_typeof(question.options) = 'array' then question.options
      else '[]'::jsonb
    end
  )
  and jsonb_typeof(
    question.options -> (question.correct_answer #>> '{}')::integer -> 'value'
  ) in ('string', 'number');

create or replace function public.corcon_sync_academy_assessments(p_catalog jsonb)
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  item jsonb;
  question_item jsonb;
  assessment_id_value uuid;
  synced_count integer := 0;
  position_value integer;
  correct_index integer;
  prompt_value text;
begin
  if auth.uid() is null or not public.corcon_is_developer() then
    raise exception 'Developer authorization is required to synchronize the Academy assessment catalog.';
  end if;

  if p_catalog is null
     or jsonb_typeof(p_catalog) <> 'array'
     or jsonb_array_length(p_catalog) > 1000
     or octet_length(p_catalog::text) > 8000000 then
    raise exception 'The assessment catalog payload is invalid or exceeds the 8 MB limit.';
  end if;

  for item in select value from jsonb_array_elements(p_catalog) loop
    if jsonb_typeof(item) is distinct from 'object'
       or nullif(trim(item->>'lesson_id'), '') is null
       or jsonb_typeof(item->'questions') is distinct from 'array' then
      continue;
    end if;

    insert into public.corcon_assessments(
      created_by, source, source_key, title, description, subject, topic,
      academic_level, difficulty, assessment_type, visibility, status
    )
    values(
      null,
      'academy',
      'lesson:' || left(item->>'lesson_id', 180),
      left(coalesce(nullif(item->>'title', ''), 'Lesson assessment'), 220),
      left(coalesce(item->>'description', ''), 4000),
      left(coalesce(item->>'subject', 'Psychology'), 120),
      left(coalesce(item->>'topic', ''), 180),
      left(coalesce(item->>'academic_level', 'All levels'), 120),
      'intermediate',
      'practice_quiz',
      'academy',
      'published'
    )
    on conflict (source_key) do update
      set title = excluded.title,
          description = excluded.description,
          subject = excluded.subject,
          topic = excluded.topic,
          academic_level = excluded.academic_level,
          updated_at = now()
    returning id into assessment_id_value;

    position_value := 0;

    for question_item in
      select value from jsonb_array_elements(item->'questions')
    loop
      position_value := position_value + 1;
      if position_value > 200 then
        exit;
      end if;

      if jsonb_typeof(question_item) is distinct from 'object' then
        raise exception 'Every Academy question must be a JSON object.';
      end if;

      prompt_value := btrim(coalesce(
        nullif(question_item->>'prompt', ''),
        question_item->>'question',
        ''
      ));

      if prompt_value = '' then
        continue;
      end if;

      if char_length(prompt_value) > 10000 then
        raise exception 'An Academy question prompt exceeds the 10,000-character limit.';
      end if;

      if jsonb_typeof(question_item->'answers') is distinct from 'array'
         or jsonb_array_length(question_item->'answers') < 2
         or jsonb_array_length(question_item->'answers') > 20 then
        raise exception 'Every Academy multiple-choice question needs 2 to 20 answer options.';
      end if;

      if jsonb_typeof(question_item->'correct') is distinct from 'number'
         or (question_item->>'correct') !~ '^[0-9]+$' then
        raise exception 'Every Academy question must include a valid zero-based correct-answer index.';
      end if;

      correct_index := (question_item->>'correct')::integer;

      if correct_index < 0
         or correct_index >= jsonb_array_length(question_item->'answers') then
        raise exception 'An Academy correct-answer index is outside its option list.';
      end if;

      if exists (
        select 1
        from jsonb_array_elements(question_item->'answers') as option_rows(option_value)
        where jsonb_typeof(option_rows.option_value) is distinct from 'string'
           or char_length(btrim(option_rows.option_value #>> '{}')) < 1
           or char_length(option_rows.option_value #>> '{}') > 500
      ) then
        raise exception 'Academy answer options must be nonempty text up to 500 characters.';
      end if;

      insert into public.corcon_assessment_questions(
        assessment_id, position, question_type, prompt, options,
        correct_answer, explanation, points, required
      )
      values(
        assessment_id_value,
        position_value,
        'multiple_choice',
        prompt_value,
        (
          select coalesce(
            jsonb_agg(
              jsonb_build_object(
                'value', option_value #>> '{}',
                'label', option_value #>> '{}'
              )
              order by option_number
            ),
            '[]'::jsonb
          )
          from jsonb_array_elements(question_item->'answers')
            with ordinality as answer_options(option_value, option_number)
        ),
        question_item->'answers' -> correct_index,
        left(coalesce(question_item->>'explanation', ''), 5000),
        1,
        true
      )
      on conflict (assessment_id, position) do update
        set question_type = excluded.question_type,
            prompt = excluded.prompt,
            options = excluded.options,
            correct_answer = excluded.correct_answer,
            explanation = excluded.explanation,
            points = excluded.points,
            required = excluded.required;
    end loop;

    synced_count := synced_count + 1;
  end loop;

  return synced_count;
end;
$function$;

revoke all on function public.corcon_sync_academy_assessments(jsonb) from public, anon;
grant execute on function public.corcon_sync_academy_assessments(jsonb) to authenticated;

commit;
