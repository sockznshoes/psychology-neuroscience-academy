-- CorCon Academy: restrict shared Academy assessment catalog writes to Developers.
-- Teacher accounts can assign published Academy assessments and create private
-- teacher-owned assessments, but cannot alter canonical shared question content.

begin;

create or replace function public.corcon_sync_academy_assessments(p_catalog jsonb)
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  item jsonb;
  q jsonb;
  assessment_id_value uuid;
  count_synced integer := 0;
  position_value integer;
begin
  if auth.uid() is null or not public.corcon_is_developer() then
    raise exception 'Developer authorization is required to synchronize the Academy assessment catalog.';
  end if;

  if p_catalog is null
     or jsonb_typeof(p_catalog) <> 'array'
     or jsonb_array_length(p_catalog) > 1000 then
    raise exception 'The assessment catalog payload is invalid.';
  end if;

  for item in select value from jsonb_array_elements(p_catalog) loop
    if nullif(trim(item->>'lesson_id'), '') is null
       or jsonb_typeof(item->'questions') <> 'array' then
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
    for q in select value from jsonb_array_elements(item->'questions') loop
      position_value := position_value + 1;
      if position_value > 200 then
        exit;
      end if;

      if nullif(trim(q->>'prompt'), '') is null
         and nullif(trim(q->>'question'), '') is null then
        continue;
      end if;

      insert into public.corcon_assessment_questions(
        assessment_id, position, question_type, prompt, options,
        correct_answer, explanation, points, required
      )
      values(
        assessment_id_value,
        position_value,
        'multiple_choice',
        left(coalesce(nullif(q->>'prompt', ''), q->>'question'), 10000),
        case
          when jsonb_typeof(q->'answers') = 'array' then
            (
              select coalesce(
                jsonb_agg(jsonb_build_object('value', answer_value, 'label', answer_value) order by ord),
                '[]'::jsonb
              )
              from jsonb_array_elements_text(q->'answers') with ordinality as answer_rows(answer_value, ord)
            )
          else '[]'::jsonb
        end,
        to_jsonb(coalesce((q->>'correct')::integer, 0)),
        left(coalesce(q->>'explanation', ''), 5000),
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

    count_synced := count_synced + 1;
  end loop;

  return count_synced;
end;
$function$;

revoke all on function public.corcon_sync_academy_assessments(jsonb) from public, anon;
grant execute on function public.corcon_sync_academy_assessments(jsonb) to authenticated;

commit;
