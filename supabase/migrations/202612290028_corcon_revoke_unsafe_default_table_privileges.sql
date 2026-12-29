-- CorCon security hardening: remove unsafe default table privileges.
-- PostgreSQL default privileges are owned by the role that created them.
-- The live inventory identified postgres-owned defaults granting TRUNCATE and
-- TRIGGER to anon/authenticated for future public tables.

begin;

alter default privileges for role postgres in schema public
revoke truncate, trigger on tables
from anon, authenticated;

commit;
