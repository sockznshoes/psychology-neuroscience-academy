-- CorCon Academy: rate-limit repeated failed classroom enrollment codes.
-- The limit is enforced inside the trusted database RPC, not only in the browser.
-- Five failed attempts in a rolling 15-minute window pause further attempts
-- for 15 minutes. Successful enrollment clears the student's failure record.

begin;

create table if not exists public.corcon_classroom_join_attempts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_started_at timestamptz not null default now(),
  failed_attempts integer not null default 0 check (failed_attempts >= 0),
  locked_until timestamptz,
  last_failed_at timestamptz not null default now()
);

create index if not exists corcon_classroom_join_attempts_locked_until_idx
on public.corcon_classroom_join_attempts(locked_until)
where locked_until is not null;

alter table public.corcon_classroom_join_attempts enable row level security;

-- No browser role may inspect or alter the throttle state.
revoke all on table public.corcon_classroom_join_attempts from public, anon, authenticated;
grant all on table public.corcon_classroom_join_attempts to service_role;

create or replace function public.corcon_join_classroom(p_join_code text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
set row_security = off
as $function$
declare
  current_user_id uuid := auth.uid();
  selected_classroom_id uuid;
  normalized_code text := upper(regexp_replace(coalesce(p_join_code, ''), '[^A-Za-z0-9]', '', 'g'));
  failed_attempts_value integer := 0;
  window_started_value timestamptz := now();
  locked_until_value timestamptz;
  attempt_row_found boolean := false;
begin
  if current_user_id is null then
    raise exception 'Please sign in before joining a classroom.';
  end if;

  if not exists (
    select 1
    from public.user_roles ur
    where ur.user_id = current_user_id
      and lower(ur.role::text) = 'student'
  ) then
    raise exception 'Only student accounts can join a classroom.';
  end if;

  -- Serialize attempts for one account so concurrent guesses cannot evade
  -- the threshold by racing the read/update of the private throttle row.
  perform pg_advisory_xact_lock(hashtextextended(current_user_id::text, 0));

  select attempts.failed_attempts, attempts.window_started_at, attempts.locked_until
  into failed_attempts_value, window_started_value, locked_until_value
  from public.corcon_classroom_join_attempts attempts
  where attempts.user_id = current_user_id
  for update;

  attempt_row_found := found;

  if attempt_row_found then
    if locked_until_value is not null and locked_until_value > now() then
      return null;
    end if;

    if window_started_value <= now() - interval '15 minutes' then
      failed_attempts_value := 0;
      window_started_value := now();
      locked_until_value := null;
    end if;
  end if;

  -- Invalid formats count as failed guesses too. Return NULL rather than
  -- raising an exception so the failure counter commits with the RPC.
  if char_length(normalized_code) <> 8 then
    failed_attempts_value := failed_attempts_value + 1;
    if failed_attempts_value >= 5 then
      locked_until_value := now() + interval '15 minutes';
    else
      locked_until_value := null;
    end if;

    insert into public.corcon_classroom_join_attempts(
      user_id, window_started_at, failed_attempts, locked_until, last_failed_at
    )
    values(
      current_user_id, window_started_value, failed_attempts_value,
      locked_until_value, now()
    )
    on conflict (user_id) do update
      set window_started_at = excluded.window_started_at,
          failed_attempts = excluded.failed_attempts,
          locked_until = excluded.locked_until,
          last_failed_at = excluded.last_failed_at;

    return null;
  end if;

  select c.id
  into selected_classroom_id
  from public.classrooms c
  where c.join_code = normalized_code
    and c.archived_at is null
  limit 1;

  if selected_classroom_id is null then
    failed_attempts_value := failed_attempts_value + 1;
    if failed_attempts_value >= 5 then
      locked_until_value := now() + interval '15 minutes';
    else
      locked_until_value := null;
    end if;

    insert into public.corcon_classroom_join_attempts(
      user_id, window_started_at, failed_attempts, locked_until, last_failed_at
    )
    values(
      current_user_id, window_started_value, failed_attempts_value,
      locked_until_value, now()
    )
    on conflict (user_id) do update
      set window_started_at = excluded.window_started_at,
          failed_attempts = excluded.failed_attempts,
          locked_until = excluded.locked_until,
          last_failed_at = excluded.last_failed_at;

    return null;
  end if;

  insert into public.classroom_memberships(classroom_id, student_id)
  values (selected_classroom_id, current_user_id)
  on conflict (classroom_id, student_id) do nothing;

  insert into public.user_learning_profiles(user_id, learning_mode, updated_at)
  values (current_user_id, 'student', now())
  on conflict (user_id) do update
    set learning_mode = 'student', updated_at = now();

  delete from public.corcon_classroom_join_attempts
  where user_id = current_user_id;

  return selected_classroom_id;
end;
$function$;

revoke all on function public.corcon_join_classroom(text) from public, anon;
grant execute on function public.corcon_join_classroom(text) to authenticated;

commit;
