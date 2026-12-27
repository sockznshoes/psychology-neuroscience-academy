-- CorCon Academy: classroom lessons, announcements and discussions.
-- Apply once after migrations 001, 002 and 003.
begin;
create table if not exists public.classroom_lessons (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 summary text not null default '' check(char_length(summary)<=1000),
 content text not null default '' check(char_length(content)<=30000),
 resource_url text not null default '' check(char_length(resource_url)<=2000),
 status text not null default 'draft' check(status in ('draft','published')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 published_at timestamptz,
 constraint corcon_lesson_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_lessons_classroom_published_idx on public.classroom_lessons(classroom_id,status,published_at desc);
create table if not exists public.classroom_announcements (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 body text not null check(char_length(trim(body)) between 1 and 12000),
 pinned boolean not null default false,
 created_at timestamptz not null default now(),
 published_at timestamptz not null default now(),
 constraint corcon_announcement_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_announcements_classroom_published_idx on public.classroom_announcements(classroom_id,pinned desc,published_at desc);
create table if not exists public.classroom_discussions (
 id uuid primary key default gen_random_uuid(),
 classroom_id uuid not null,
 teacher_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 2 and 180),
 prompt text not null check(char_length(trim(prompt)) between 1 and 12000),
 status text not null default 'open' check(status in ('open','closed')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint corcon_discussion_teacher_owns_classroom foreign key(classroom_id,teacher_id) references public.classrooms(id,teacher_id) on delete cascade
);
create index if not exists corcon_discussions_classroom_created_idx on public.classroom_discussions(classroom_id,created_at desc);
create table if not exists public.classroom_discussion_posts (
 id uuid primary key default gen_random_uuid(),
 discussion_id uuid not null references public.classroom_discussions(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(char_length(trim(body)) between 1 and 10000),
 created_at timestamptz not null default now()
);
create index if not exists corcon_discussion_posts_discussion_created_idx on public.classroom_discussion_posts(discussion_id,created_at asc);
alter table public.classroom_lessons enable row level security;
alter table public.classroom_announcements enable row level security;
alter table public.classroom_discussions enable row level security;
alter table public.classroom_discussion_posts enable row level security;
drop policy if exists corcon_lessons_select on public.classroom_lessons;
create policy corcon_lessons_select on public.classroom_lessons for select to authenticated using(teacher_id=auth.uid() or (status='published' and exists(select 1 from public.classroom_memberships cm where cm.classroom_id=classroom_lessons.classroom_id and cm.student_id=auth.uid())));
drop policy if exists corcon_lessons_insert on public.classroom_lessons;
create policy corcon_lessons_insert on public.classroom_lessons for insert to authenticated with check(teacher_id=auth.uid() and public.corcon_is_teacher() and exists(select 1 from public.classrooms c where c.id=classroom_lessons.classroom_id and c.teacher_id=auth.uid() and c.archived_at is null));
drop policy if exists corcon_lessons_update on public.classroom_lessons;
create policy corcon_lessons_update on public.classroom_lessons for update to authenticated using(teacher_id=auth.uid() and public.corcon_is_teacher()) with check(teacher_id=auth.uid() and public.corcon_is_teacher() and exists(select 1 from public.classrooms c where c.id=classroom_lessons.classroom_id and c.teacher_id=auth.uid()));
drop policy if exists corcon_lessons_delete on public.classroom_lessons;
create policy corcon_lessons_delete on public.classroom_lessons for delete to authenticated using(teacher_id=auth.uid() and public.corcon_is_teacher());
drop policy if exists corcon_announcements_select on public.classroom_announcements;
create policy corcon_announcements_select on public.classroom_announcements for select to authenticated using(teacher_id=auth.uid() or exists(select 1 from public.classroom_memberships cm where cm.classroom_id=classroom_announcements.classroom_id and cm.student_id=auth.uid()));
drop policy if exists corcon_announcements_insert on public.classroom_announcements;
create policy corcon_announcements_insert on public.classroom_announcements for insert to authenticated with check(teacher_id=auth.uid() and public.corcon_is_teacher() and exists(select 1 from public.classrooms c where c.id=classroom_announcements.classroom_id and c.teacher_id=auth.uid() and c.archived_at is null));
drop policy if exists corcon_announcements_delete on public.classroom_announcements;
create policy corcon_announcements_delete on public.classroom_announcements for delete to authenticated using(teacher_id=auth.uid() and public.corcon_is_teacher());
drop policy if exists corcon_discussions_select on public.classroom_discussions;
create policy corcon_discussions_select on public.classroom_discussions for select to authenticated using(teacher_id=auth.uid() or exists(select 1 from public.classroom_memberships cm where cm.classroom_id=classroom_discussions.classroom_id and cm.student_id=auth.uid()));
drop policy if exists corcon_discussions_insert on public.classroom_discussions;
create policy corcon_discussions_insert on public.classroom_discussions for insert to authenticated with check(teacher_id=auth.uid() and public.corcon_is_teacher() and exists(select 1 from public.classrooms c where c.id=classroom_discussions.classroom_id and c.teacher_id=auth.uid() and c.archived_at is null));
drop policy if exists corcon_discussions_update on public.classroom_discussions;
create policy corcon_discussions_update on public.classroom_discussions for update to authenticated using(teacher_id=auth.uid() and public.corcon_is_teacher()) with check(teacher_id=auth.uid() and public.corcon_is_teacher());
drop policy if exists corcon_discussions_delete on public.classroom_discussions;
create policy corcon_discussions_delete on public.classroom_discussions for delete to authenticated using(teacher_id=auth.uid() and public.corcon_is_teacher());
drop policy if exists corcon_discussion_posts_select on public.classroom_discussion_posts;
create policy corcon_discussion_posts_select on public.classroom_discussion_posts for select to authenticated using(exists(select 1 from public.classroom_discussions d left join public.classroom_memberships cm on cm.classroom_id=d.classroom_id and cm.student_id=auth.uid() where d.id=classroom_discussion_posts.discussion_id and (d.teacher_id=auth.uid() or cm.student_id=auth.uid())));
drop policy if exists corcon_discussion_posts_insert on public.classroom_discussion_posts;
create policy corcon_discussion_posts_insert on public.classroom_discussion_posts for insert to authenticated with check(author_id=auth.uid() and exists(select 1 from public.classroom_discussions d left join public.classroom_memberships cm on cm.classroom_id=d.classroom_id and cm.student_id=auth.uid() where d.id=classroom_discussion_posts.discussion_id and d.status='open' and (d.teacher_id=auth.uid() or cm.student_id=auth.uid())));
grant select,insert,update,delete on public.classroom_lessons to authenticated;
grant select,insert,delete on public.classroom_announcements to authenticated;
grant select,insert,update,delete on public.classroom_discussions to authenticated;
grant select,insert on public.classroom_discussion_posts to authenticated;
commit;