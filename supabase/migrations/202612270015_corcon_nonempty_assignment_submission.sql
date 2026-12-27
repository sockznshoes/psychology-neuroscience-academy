-- CorCon Academy: reject empty written assignment submissions at the database boundary.
-- Apply after migrations 001-014.
begin;

create or replace function public.corcon_submit_assignment(
  p_assignment_id uuid,
  p_response_text text
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  current_user_id uuid := auth.uid();
  submission_id uuid;
begin
  if current_user_id is null then
    raise exception 'Please sign in before submitting an assignment.';
  end if;

  if char_length(coalesce(p_response_text, '')) > 20000 then
    raise exception 'Your response is too long.';
  end if;

  if char_length(btrim(coalesce(p_response_text, ''))) = 0 then
    raise exception 'Write a response before submitting your assignment.';
  end if;

  if not exists (
    select 1
    from public.classroom_assignments a
    join public.classroom_memberships cm on cm.classroom_id = a.classroom_id
    where a.id = p_assignment_id
      and a.published = true
      and cm.student_id = current_user_id
  ) then
    raise exception 'This assignment is unavailable to your account.';
  end if;

  insert into public.assignment_submissions(assignment_id, student_id, response_text, submitted_at)
  values (p_assignment_id, current_user_id, p_response_text, now())
  on conflict (assignment_id, student_id) do update
    set response_text = excluded.response_text,
        submitted_at = now()
    where assignment_submissions.grade is null
  returning id into submission_id;

  if submission_id is null then
    raise exception 'This assignment has already been graded and can no longer be changed.';
  end if;

  return submission_id;
end;
$function$;

revoke all on function public.corcon_submit_assignment(uuid, text) from public, anon;
grant execute on function public.corcon_submit_assignment(uuid, text) to authenticated;

commit;
