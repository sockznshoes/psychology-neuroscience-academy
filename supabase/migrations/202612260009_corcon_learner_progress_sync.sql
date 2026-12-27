-- CorCon Academy: account-linked learner progress with private personal notes.
-- Apply after migrations 001 through 008.

begin;

-- Progress summaries can be viewed by a teacher who currently teaches the
-- learner. Personal notes are deliberately stored separately and remain
-- private to the learner.
create table if not exists public.corcon_learner_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_lessons text[] not null default '{}'::text[],
  quiz_results jsonb not null default '{}'::jsonb
    check (jsonb_typeof(quiz_results) = 'object'),
  updated_at timestamptz not null default now()
);

create table if not exists public.corcon_learner_notes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  notes jsonb not null default '{}'::jsonb
    check (jsonb_typeof(notes) = 'object'),
  updated_at timestamptz not null default now()
);

create index if not exists corcon_learner_progress_updated_idx
on public.corcon_learner_progress(updated_at desc);

alter table public.corcon_learner_progress enable row level security;
alter table public.corcon_learner_notes enable row level security;

drop policy if exists corcon_learner_progress_select on public.corcon_learner_progress;
create policy corcon_learner_progress_select
on public.corcon_learner_progress for select to authenticated
using (
  user_id = auth.uid()
  or public.corcon_rls_teacher_can_view_student(user_id)
);

drop policy if exists corcon_learner_progress_insert on public.corcon_learner_progress;
create policy corcon_learner_progress_insert
on public.corcon_learner_progress for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists corcon_learner_progress_update on public.corcon_learner_progress;
create policy corcon_learner_progress_update
on public.corcon_learner_progress for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists corcon_learner_progress_delete on public.corcon_learner_progress;
create policy corcon_learner_progress_delete
on public.corcon_learner_progress for delete to authenticated
using (user_id = auth.uid());

drop policy if exists corcon_learner_notes_select on public.corcon_learner_notes;
create policy corcon_learner_notes_select
on public.corcon_learner_notes for select to authenticated
using (user_id = auth.uid());

drop policy if exists corcon_learner_notes_insert on public.corcon_learner_notes;
create policy corcon_learner_notes_insert
on public.corcon_learner_notes for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists corcon_learner_notes_update on public.corcon_learner_notes;
create policy corcon_learner_notes_update
on public.corcon_learner_notes for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists corcon_learner_notes_delete on public.corcon_learner_notes;
create policy corcon_learner_notes_delete
on public.corcon_learner_notes for delete to authenticated
using (user_id = auth.uid());

grant select, insert, update, delete
on public.corcon_learner_progress, public.corcon_learner_notes
to authenticated;

commit;
