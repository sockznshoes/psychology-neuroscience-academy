# CorCon secure account administration setup

This feature is intentionally split between the public website and Supabase's protected server-side environment.

## Files in this change

- `supabase/migrations/202612260001_corcon_role_security_and_teacher_applications.sql`: role-table row-level security, the teacher application table, and the restricted review transaction.
- `supabase/functions/corcon-admin/index.ts`: authenticated server-side actions for listing accounts, changing roles/status, submitting teacher applications, and reviewing them.
- `supabase/config.toml`: requires JWT verification for the Edge Function.

## Required Supabase setup

1. Open the CorCon Supabase project.
2. Check the project's migration history before running SQL. Migration 001 is the role-administration prerequisite, but it is not the complete application database setup. Apply every missing migration in numeric order through migration 025, using the exact files in `supabase/migrations/`. Do not rerun migrations already recorded as applied.
3. If migrations 001-024 are already applied, run `supabase/migrations/202612280025_corcon_classroom_join_rate_limit.sql` once in **SQL Editor**. It adds database-enforced throttling for repeated failed classroom codes.
4. Verify that your own `public.user_roles` row has role `developer`. The website label alone is not proof of the database role used by the protected Edge Function.
5. Deploy the latest `corcon-admin` Edge Function from `supabase/functions/corcon-admin/index.ts`. The current version includes the Developer-account suspension safeguard; redeploy it after pulling the latest repository code.
6. The student-facing application form is added to Settings. Developers can review applications in the Developer Dashboard once the function is deployed.
7. In the Edge Functions secrets/environment view, verify that Supabase has supplied `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEYS`, and `SUPABASE_SECRET_KEYS` to the runtime. Legacy projects may instead expose `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`; the function supports both naming schemes.

These are Supabase-provided environment variables. Do not try to create custom secrets whose names begin with `SUPABASE_`; Supabase reserves that prefix. The function reads the default publishable and secret keys from the built-in key maps when the legacy variables are unavailable. Never paste a secret key into `index.html`, browser JavaScript, GitHub files, or a public environment variable.

## What the migration protects

- Signed-in users may read only their own role row.
- Only a Developer may create, edit, or delete role rows.
- Old permissive role-table policies are capped by restrictive policies.
- Teacher applications are private to the applicant and Developers.
- Applicants may only insert pending applications for their own user ID.
- The teacher approval transaction rechecks the acting Developer in the database and grants the teacher role in the same transaction as approval.

## Admin actions

The Edge Function validates the signed-in user, then independently checks the Developer role in the database before any admin action. Its service-role client never leaves the Edge Function.

Students can submit a teacher application and view its current status from **Settings → Apply for a Teacher Account**.

Supported actions:
- `get_my_teacher_application`
- `list_users`
- `set_user_role`
- `set_user_status`
- `list_teacher_applications`
- `review_teacher_application`
- `submit_teacher_application` (self-service only)

Role choices are restricted to `student`, `teacher`, and `developer`. The function prevents an administrator from demoting their own Developer role, prevents removal of the final Developer account, and blocks suspension of any account that still has the Developer role. To suspend a non-final Developer account, another Developer must first reassign it to a non-Developer role.

## Deployment note

Cloudflare Pages deploys the website files, not Supabase Edge Functions or database migrations. The website-side admin panel must remain unavailable until the required SQL migrations and the latest Edge Function have both been deployed and verified in Supabase. Re-run `deno check supabase/functions/corcon-admin/index.ts` after changing the function; GitHub Actions runs this check automatically.
