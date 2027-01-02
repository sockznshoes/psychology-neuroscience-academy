-- CorCon research project lifecycle integration (migration 029).
-- Connect project stages, source appraisals, fieldnotes, publications, and portfolio artifacts.
-- This is an educational planning environment, not IRB/ethics approval or research authorization.

begin;

alter table public.corcon_publication_records
  add column if not exists project_id uuid references public.corcon_research_projects(id) on delete set null;

alter table public.corcon_portfolio_items
  add column if not exists project_id uuid references public.corcon_research_projects(id) on delete set null;

create index if not exists corcon_publication_records_project_idx
  on public.corcon_publication_records(owner_id,project_id,updated_at desc);

create index if not exists corcon_portfolio_items_project_idx
  on public.corcon_portfolio_items(owner_id,project_id,updated_at desc);

create table if not exists public.corcon_research_project_stages (
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.corcon_research_projects(id) on delete cascade,
  stage text not null check(stage in ('frame','context','evidence','design','analysis','interpret','translate')),
  notes text not null default '' check(char_length(notes)<=12000),
  is_complete boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key(project_id,stage)
);

create index if not exists corcon_research_project_stages_owner_updated_idx
  on public.corcon_research_project_stages(owner_id,updated_at desc);

alter table public.corcon_research_project_stages enable row level security;

drop policy if exists corcon_research_project_stages_owner_all
  on public.corcon_research_project_stages;
create policy corcon_research_project_stages_owner_all
  on public.corcon_research_project_stages
  for all to authenticated
  using (
    owner_id=auth.uid()
    and exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    )
  )
  with check (
    owner_id=auth.uid()
    and exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    )
  );

drop policy if exists corcon_publication_records_owner_all
  on public.corcon_publication_records;
create policy corcon_publication_records_owner_all
  on public.corcon_publication_records
  for all to authenticated
  using (
    owner_id=auth.uid()
    and (project_id is null or exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    ))
  )
  with check (
    owner_id=auth.uid()
    and (project_id is null or exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    ))
  );

drop policy if exists corcon_portfolio_items_owner_all
  on public.corcon_portfolio_items;
create policy corcon_portfolio_items_owner_all
  on public.corcon_portfolio_items
  for all to authenticated
  using (
    owner_id=auth.uid()
    and (project_id is null or exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    ))
  )
  with check (
    owner_id=auth.uid()
    and (project_id is null or exists (
      select 1 from public.corcon_research_projects p
      where p.id=project_id and p.owner_id=auth.uid()
    ))
  );

revoke all on public.corcon_research_project_stages from anon,public;
grant select,insert,update,delete on public.corcon_research_project_stages to authenticated;

commit;
