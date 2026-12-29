-- CorCon security hardening: remove client TRUNCATE/TRIGGER privileges.
-- Row-level security does not constrain TRUNCATE. Browser roles must never be
-- able to clear whole tables or create triggers on application tables.
-- This migration repairs effective privileges on existing public tables.

begin;

revoke truncate, trigger
on all tables in schema public
from anon, authenticated;

commit;
