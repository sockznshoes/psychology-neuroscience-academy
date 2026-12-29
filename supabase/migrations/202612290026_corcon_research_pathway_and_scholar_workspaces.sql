-- CorCon research pathway and private scholar workspaces (migration 026).
-- Educational planning only; this does not authorize human-subjects research.
begin;
create table if not exists public.corcon_pathway_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 pathway_id text not null,
 completed_steps text[] not null default '{}'::text[],
 current_step text not null default 'frame',
 updated_at timestamptz not null default now(),
 primary key(user_id,pathway_id)
);
create table if not exists public.corcon_research_projects (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 3 and 180),
 research_question text not null default '' check(char_length(research_question)<=4000),
 hypothesis text not null default '' check(char_length(hypothesis)<=3000),
 population text not null default '' check(char_length(population)<=1500),
 study_design text not null default '',
 variables jsonb not null default '[]'::jsonb check(jsonb_typeof(variables)='array'),
 ethics_plan text not null default '' check(char_length(ethics_plan)<=5000),
 stage text not null default 'frame' check(stage in ('frame','context','evidence','design','analysis','interpret','translate')),
 status text not null default 'planning' check(status in ('planning','active','paused','completed','archived')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists corcon_research_projects_owner_updated_idx on public.corcon_research_projects(owner_id,updated_at desc);
create table if not exists public.corcon_research_evidence (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 project_id uuid references public.corcon_research_projects(id) on delete cascade,
 source_title text not null check(char_length(trim(source_title)) between 2 and 300),
 authors text not null default '', publication_year integer,
 source_type text not null default 'journal article', doi_url text not null default '',
 design_sample text not null default '', central_finding text not null default '',
 limitations text not null default '', project_relevance text not null default '',
 created_at timestamptz not null default now()
);
create index if not exists corcon_research_evidence_owner_created_idx on public.corcon_research_evidence(owner_id,created_at desc);
create table if not exists public.corcon_research_fieldnotes (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 project_id uuid references public.corcon_research_projects(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 note_type text not null default 'research decision' check(note_type in ('research decision','observation','question','reflection','next step')),
 body text not null check(char_length(trim(body)) between 1 and 12000),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists corcon_research_fieldnotes_owner_created_idx on public.corcon_research_fieldnotes(owner_id,created_at desc);
create table if not exists public.corcon_researcher_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 research_interests text not null default '',
 competencies jsonb not null default '[]'::jsonb check(jsonb_typeof(competencies)='array'),
 development_goals text not null default '', reflection text not null default '',
 updated_at timestamptz not null default now()
);
create table if not exists public.corcon_portfolio_items (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 item_type text not null default 'research project',
 summary text not null default '', skills text[] not null default '{}'::text[],
 artifact_url text not null default '',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists corcon_portfolio_items_owner_updated_idx on public.corcon_portfolio_items(owner_id,updated_at desc);
create table if not exists public.corcon_publication_records (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 300),
 authors text not null default '', publication_year integer,
 venue text not null default '', doi_url text not null default '',
 record_type text not null default 'journal article',
 abstract_note text not null default '',
 reading_status text not null default 'to read' check(reading_status in ('to read','reading','appraised','cited')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists corcon_publication_records_owner_updated_idx on public.corcon_publication_records(owner_id,updated_at desc);
alter table public.corcon_pathway_progress enable row level security;
alter table public.corcon_research_projects enable row level security;
alter table public.corcon_research_evidence enable row level security;
alter table public.corcon_research_fieldnotes enable row level security;
alter table public.corcon_researcher_profiles enable row level security;
alter table public.corcon_portfolio_items enable row level security;
alter table public.corcon_publication_records enable row level security;
drop policy if exists corcon_pathway_progress_owner_all on public.corcon_pathway_progress;
create policy corcon_pathway_progress_owner_all on public.corcon_pathway_progress for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists corcon_research_projects_owner_all on public.corcon_research_projects;
create policy corcon_research_projects_owner_all on public.corcon_research_projects for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
drop policy if exists corcon_research_evidence_owner_all on public.corcon_research_evidence;
create policy corcon_research_evidence_owner_all on public.corcon_research_evidence for all to authenticated
using(owner_id=auth.uid() and (project_id is null or exists(select 1 from public.corcon_research_projects p where p.id=project_id and p.owner_id=auth.uid())))
with check(owner_id=auth.uid() and (project_id is null or exists(select 1 from public.corcon_research_projects p where p.id=project_id and p.owner_id=auth.uid())));
drop policy if exists corcon_research_fieldnotes_owner_all on public.corcon_research_fieldnotes;
create policy corcon_research_fieldnotes_owner_all on public.corcon_research_fieldnotes for all to authenticated
using(owner_id=auth.uid() and (project_id is null or exists(select 1 from public.corcon_research_projects p where p.id=project_id and p.owner_id=auth.uid())))
with check(owner_id=auth.uid() and (project_id is null or exists(select 1 from public.corcon_research_projects p where p.id=project_id and p.owner_id=auth.uid())));
drop policy if exists corcon_researcher_profiles_owner_all on public.corcon_researcher_profiles;
create policy corcon_researcher_profiles_owner_all on public.corcon_researcher_profiles for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists corcon_portfolio_items_owner_all on public.corcon_portfolio_items;
create policy corcon_portfolio_items_owner_all on public.corcon_portfolio_items for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
drop policy if exists corcon_publication_records_owner_all on public.corcon_publication_records;
create policy corcon_publication_records_owner_all on public.corcon_publication_records for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
revoke all on public.corcon_pathway_progress,public.corcon_research_projects,public.corcon_research_evidence,public.corcon_research_fieldnotes,public.corcon_researcher_profiles,public.corcon_portfolio_items,public.corcon_publication_records from anon,public;
grant select,insert,update,delete on public.corcon_pathway_progress,public.corcon_research_projects,public.corcon_research_evidence,public.corcon_research_fieldnotes,public.corcon_researcher_profiles,public.corcon_portfolio_items,public.corcon_publication_records to authenticated;
commit;
