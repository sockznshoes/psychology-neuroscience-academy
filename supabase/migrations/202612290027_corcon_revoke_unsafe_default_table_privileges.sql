-- CorCon security hardening: remove client TRUNCATE/TRIGGER privileges.
-- Row-level security does not constrain TRUNCATE. Browser roles must never be
-- able to clear whole tables or create triggers on application tables.
-- The first statement repairs existing public tables. The default-privilege
-- statement prevents the same grants from returning on future tables created
-- by the postgres migration owner.

begin;

revoke truncate, trigger
on all tables in schema public
from anon, authenticated;

alter default privileges for role postgres in schema public
revoke truncate, trigger on tables
from anon, authenticated;

commit;
