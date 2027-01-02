# CorCon Academy: Platform Operations

## Product structure

See [`NINE_PHASE_COMPLETION_MATRIX.md`](NINE_PHASE_COMPLETION_MATRIX.md) for the nine-workstream feature map, evidence, user-facing locations, and remaining live-verification boundaries.

CorCon is organized as two connected experiences:

- **Independent Learners:** self-directed courses, lessons, vocabulary, video learning, examinations, research tools, academic resources, and portfolio work.
- **Students & Educators:** restricted classroom-student access and a separate teacher workspace for classrooms, assignments, grading, discussions, announcements, and analytics.

## Main application modules

| Area | Primary files |
|---|---|
| Application bootstrap and account roles | `index.html`, `supabase-auth.js` |
| Structured curriculum | `curriculum.js` |
| Video catalogue and checkpoints | `lesson-video-catalog.js`, `lesson-video-checkpoints.js`, `lesson-video-checkpoints-expanded.js` |
| Vocabulary and flashcards | `vocabulary.js`, `vocabulary-expanded.js`, `lesson-flashcards.js`, `vocabulary-practice.js` |
| Assessments | `lesson-quizzes.js`, `examination-center.js`, `classroom-assessments.js` |
| Academic departments and portfolio | `academy-departments.js` |
| Learner progress synchronization | `learner-progress-sync.js` |
| Assessment-driven Learning Coach | `corcon-learning-intelligence.js`, `supabase/functions/corcon-learning-intelligence/index.ts` |
| Teacher and classroom tools | `teacher-application.js`, `teacher-classrooms.js`, `classroom-learning.js` |

## CorCon Learning Intelligence

The AI Learning Coach is a first-class Independent Learner destination. It combines lesson Practice quiz history and Examination Center question results to calculate lesson-level accuracy, response volume, recent trends, and frequently missed vocabulary concepts. It then proposes concrete review actions with direct links into the curriculum, Flashcard Studio, and Examination Center.

The adaptive recommendation engine runs locally and is available without a model-provider connection. The optional generative layer calls the protected `corcon-learning-intelligence` Supabase Edge Function. The function independently verifies the session, Student role, and Individual Learner mode, restricts model recommendations to lesson IDs present in the submitted learning summary, and uses Structured Outputs. It sends only bounded lesson-level performance summaries. It does not send names, account IDs, written notes, raw question text, or selected answers to the model provider. The Responses API request sets `store: false`.

Generative AI is disabled by default. An adult platform operator must deploy the function and configure the provider secret and enablement flags only after confirming the required parent/guardian permission and completing the applicable privacy and child-safety review. See [CorCon Learning Intelligence setup](CORCON_LEARNING_INTELLIGENCE_SETUP.md). Do not place model-provider API keys in browser code or GitHub source files.

## Account data and privacy

- The authenticated private-storage bridge synchronizes the academy's `pnra_*` browser-storage records to the signed-in account's `user_app_data` rows.
- Curriculum completion and quiz summaries are additionally stored in `corcon_learner_progress` so an enrolled student's teacher can review the student's independent-curriculum completion.
- Personal lesson notes are stored separately in `corcon_learner_notes`. The notes table has owner-only row-level security; classroom teachers do not receive access to private notes.
- Teacher access to learner progress is restricted by `corcon_rls_teacher_can_view_student`, which checks current classroom enrollment and teacher ownership.
- Independent curriculum completion is an activity measure, not a grade or mastery certification.
- Student assignment-history queries explicitly filter to the signed-in student in the browser as defense in depth; if submission status cannot be read, the interface does not offer a blank submission form that could overwrite or duplicate existing work.
- Student classroom lesson loading reports database errors instead of presenting a failed query as an empty lesson list.
- Browser-facing configuration uses the Supabase publishable key. Never place a Supabase service-role key in client-side files.

## Database migration 009

File: `supabase/migrations/202612260009_corcon_learner_progress_sync.sql`

This migration creates the teacher-visible progress summary table and the private notes table. The code is committed, but the migration is **not applied automatically** by a GitHub commit.

If migrations 001 through 008 are already applied:

1. Open the CorCon Supabase project dashboard.
2. Open **SQL Editor** and create a new query.
3. Open `supabase/migrations/202612260009_corcon_learner_progress_sync.sql` in the repository.
4. Copy the entire SQL file into the query editor.
5. Run the query once.
6. Confirm that `corcon_learner_progress` and `corcon_learner_notes` exist in the Table Editor.

If earlier migrations have not been applied, apply the migration files in numeric order first. Do not paste only fragments of a migration.

Until migration 009 is applied, curriculum progress remains saved locally and through the existing private account-data bridge. The new teacher-visible progress summary will show as unavailable rather than blocking sign-in or lessons.

## Classroom and assessment migrations 010-024

These migrations extend the classroom student portal, structured lessons, assessment review, teacher analytics, and answer-release privacy. They are separate from GitHub commits and must be applied in order after the earlier migrations.

| Migration | File | Purpose |
|---|---|---|
| 010 | `202612270010_corcon_student_lesson_progress.sql` | Private student lesson progress records. |
| 011 | `202612270011_corcon_structured_classroom_lessons.sql` | Learning objectives, key concepts, comprehension prompts, and private student responses. |
| 012 | `202612270012_corcon_student_assessment_review.sql` | Secure review of a student's own submitted assessment attempts. |
| 013 | `202612270013_corcon_teacher_lesson_analytics.sql` | Teacher read access to enrolled students' lesson-progress status. |
| 014 | `202612270014_corcon_assessment_answer_release_guard.sql` | Prevents student review from exposing answer keys or explanations unless the teacher enabled result release. |
| 015 | `202612270015_corcon_nonempty_assignment_submission.sql` | Rejects blank or whitespace-only written assignment submissions at the database RPC boundary. |
| 016 | `202612270016_corcon_assessment_attempt_concurrency_and_expiry.sql` | Serializes simultaneous attempt starts per student and preserves manual grading when timed attempts expire. |
| 017 | `202612270017_corcon_developer_only_academy_catalog_sync.sql` | Restricts changes to the shared Academy assessment catalog and answer keys to Developer accounts. |
| 018 | `202612270018_corcon_assessment_rpc_write_boundaries.sql` | Blocks direct client writes to assessment assignments and submitted answers so ownership and grading changes use validated RPCs. |
| 019 | `202612270019_corcon_required_assessment_response_guard.sql` | Enforces required answers, validates submitted answer types/options, limits written responses, and re-checks assessment provenance at student start and submission. |
| 020 | `202612270020_corcon_assessment_definition_validation.sql` | Validates teacher-created assessment metadata, options, correct-answer formats, and point values before storing them. |
| 021 | `202612270021_corcon_assessment_definition_rpc_write_boundary.sql` | Revokes direct authenticated writes to assessment, question, assignment, and submitted-answer rows; validated RPCs remain the supported write paths. |
| 022 | `202612280022_corcon_submission_question_id_integrity.sql` | Rejects malformed, duplicate, and foreign question IDs in student assessment submissions while allowing omitted optional questions. |
| 023 | `202612280023_corcon_manual_grading_boundary.sql` | Limits manual grading to a teacher's own submitted written responses, validates points/assessment ownership, and serializes concurrent grade updates per attempt. |
| 024 | `202612280024_corcon_academy_answer_value_alignment.sql` | Repairs Academy answer keys to store the selected option value and updates Developer catalog synchronization to preserve correct auto-grading. |
| 025 | `202612280025_corcon_classroom_join_rate_limit.sql` | Limits repeated failed classroom-code attempts to five per 15-minute window per signed-in student account, then pauses attempts for 15 minutes. |

**Important:** migration 014 corrects an answer-release gap in migration 012. Apply it before allowing students to use the assessment review feature. It does not change a teacher's release setting; it enforces that setting at the database RPC boundary. Migration 015 also makes the written-assignment submission RPC reject empty or whitespace-only responses, even if a request bypasses the website form. Migration 016 prevents simultaneous start requests from exceeding an assessment's attempt limit and keeps expired written-response questions in the teacher grading queue. Migration 017 makes canonical Academy assessment synchronization a Developer-only publishing operation; teachers can still assign published Academy assessments and create their own assessments. Migration 018 blocks direct insert, update, and delete access to classroom assessment assignments, and direct updates to submitted answers; the existing ownership-checked assignment and grading RPCs remain the supported write paths. Migration 019 enforces required answers on the server, rejects answer values with incorrect types or choices not present in the question options, prevents duplicate multiple-select values, limits written responses to 20,000 characters, and verifies at both attempt start and submission that a teacher-created assessment belongs to the classroom's assigned teacher. Migration 020 validates teacher-created assessment definitions before storing answer keys, including choice option uniqueness, answer-key matching, true/false Boolean keys, metadata types, and point ranges. Migration 021 revokes direct authenticated writes to `corcon_assessments`, `corcon_assessment_questions`, and `classroom_assessment_assignments`, plus direct answer updates to `corcon_assessment_answers`. Restrictive policies back up these privilege revocations; assessment creation, Academy publishing, assignment creation, student submission, and teacher grading continue through their validated SECURITY DEFINER RPCs. Migration 022 validates the student submission payload shape, requires each supplied answer to identify a valid question and include a response field, rejects repeated question IDs even when their UUID letter casing differs, and rejects IDs that do not belong to the assigned assessment. It preserves omission of unanswered optional questions and retains the existing authenticated-only RPC execution boundary. Migration 023 also restricts the manual-grading RPC to submitted attempts and short-response/essay questions, checks that the answer belongs to the teacher's assigned assessment, bounds awarded points and feedback, and locks the attempt while recalculating grading status and scores. Migration 024 corrects the Academy catalog's answer-key representation: lesson banks store a zero-based index, while student forms submit the selected option's text value. It repairs existing Academy answer keys and changes future Developer catalog syncs to store the matching option value, keeping automatic scoring consistent with submitted responses.

If migrations 001-016 are already applied, apply migrations 017, 018, 019, 020, 021, 022, 023, and 024 in that exact order. If migrations 001-024 are already applied, apply migration 025 alone. If migrations 001-023 are already applied, apply migrations 024 and 025 in order. If migrations 001-022 are already applied, apply 023, 024, and 025 in order. If migrations 001-021 are already applied, apply 022, 023, 024, and 025 in order. If migrations 001-020 are already applied, apply 021, 022, 023, 024, and 025 in order. If migrations 009-024 are all pending and 001-008 are already applied, apply migrations 009 through 025 in numeric order. Migration 025 enforces a per-account failed-code threshold at the database RPC boundary. Five failed attempts within a 15-minute window pause enrollment for 15 minutes; successful enrollment clears the failure record. The browser handles a null RPC result as an unsuccessful join rather than displaying a false success. This does not provide IP/device-level throttling or centralized abuse monitoring. If any earlier migration is pending, resolve the earlier sequence first. Apply only migrations that are not already present in the live project's migration history. Do not assume that a file being present in GitHub means its SQL has run in Supabase.


## Academy assessment catalog publishing

The browser no longer exposes shared Academy question-bank synchronization in the Teacher Workspace. Teachers can continue to assign published Academy assessments and create private teacher-owned assessments. The canonical catalog is refreshed from the curriculum's current lesson question banks in **Developer Workspace → Academy assessment catalog → Sync lesson question bank**.

Migration 017 replaces the old teacher-authorized synchronization rule with a Developer-role check. Apply it after migrations 001-016. This prevents a teacher account from changing shared Academy question text, options, explanations, or answer keys through a direct RPC call. The Developer dashboard action uses the signed-in account's Supabase session; no service-role key is placed in the browser.

This change restricts future catalog writes. It does not independently verify the existing catalog records or restore any previously altered records. Review the live database and compare existing Academy assessment content against the source-controlled lesson banks before treating historical records as verified.

Migration 018 closes a separate direct-table-write bypass. The Teacher Workspace creates classroom assessment assignments only through `corcon_assign_assessment` and grades written answers only through `corcon_grade_assessment_answer`. Restrictive RLS policies now prevent authenticated clients from inserting, changing, or deleting assignment rows directly, and from updating submitted answer rows directly. SECURITY DEFINER RPCs continue to perform those writes after enforcing their own caller and ownership checks. Migration 019 also enforces the `required` question flag, verifies submitted answer types and option membership, rejects duplicate multiple-select responses, and checks that a teacher-created assessment belongs to the teacher who owns the classroom when students start and submit it.

## Database security regression checks

The CorCon structural quality workflow also inspects the SQL source of migrations 009-024. It guards the private learner-notes and comprehension-response boundaries, owner-scoped student progress and assessment review, classroom-scoped teacher analytics, answer-key and explanation release settings, non-empty assignment submissions, serialized assessment attempt starts, Developer-only writes to the shared Academy question bank, and restrictive assessment assignment/answer write guards, required-answer enforcement, assessment provenance at start and submission, validation of teacher-created question/answer-key definitions, and RPC-only write permissions for assessment definitions and answer-key rows. These are source-level regression checks, not a live Supabase penetration test and not proof that the migrations have been applied.

## Quality checks

GitHub Actions runs two quality workflows:

- **Validate academy JavaScript:** syntax checks, video catalogue and checkpoint coverage, vocabulary completeness, Learning Library and Examination Center checks, lesson study-set coverage and interactive flashcard accessibility (keyboard operation, visible focus, and announced flip state), and department application checks.
- **CorCon Quality Checks:** verifies curriculum structure, unique course/module/lesson identifiers, lesson objectives and content, local asset references, account-sync integration, and required database migration files. It also runs classroom regression checks and `scripts/validate-nine-phase-completion.cjs`, which checks all nine documented feature workstreams against the current application source.

Run the local checks from the repository root:

```bash
node scripts/validate-learning-modules.cjs
node scripts/validate-video-library.cjs
node scripts/validate-vocabulary.cjs
node scripts/validate-study-sets.cjs
node scripts/validate-departments.cjs
node scripts/validate-classroom-experience.cjs
node scripts/validate-nine-phase-completion.cjs
```

## Current curriculum baseline

The structured curriculum currently contains 14 courses, 42 modules, and 103 lessons. The vocabulary catalogue contains 390 unique terms across 17 subject categories and four academic levels, including 47 additional advanced research terms loaded through `vocabulary-research-expansion.js`. The Examination Center stores question-level results and can build a practice set from lessons that a learner previously missed. The accessible lesson catalogue includes Research Integrity and Open Science plus three Research-level courses: Advanced Research Design and Methodology, Quantitative Analysis and Statistical Modeling, and Prevention Science and Program Evaluation. The automated lesson audit checks objectives, instructional sections, examples, key takeaways, vocabulary, and knowledge checks. Each of the 27 Research-level lessons also has a six-question lesson-aligned practice bank, including applied scenario questions, for 162 dedicated practice questions. New course lessons should use the established curriculum factories and preserve globally unique IDs.

## Product coverage audit

The repository already includes several academic-ecosystem tools, so future work should expand these rather than create duplicate destinations:

- Academic Planner: `#planner-app`
- Academic Notebook: `#notebook-app`
- Concept Maps: `#concept-maps-app`
- Citation Builder and saved references
- Research Design Builder, Literature Review Evidence Matrix, Research Journal, and Research Milestones
- Research Data Lab with descriptive statistics, confidence intervals, Pearson correlation, and Cohen's d
- Scholarly Resource Shelf and Research Symposium outline builder
- Vocabulary Flashcard Studio with account-persisted spaced repetition, accessible session progress, and due/recommended/all study modes
- Academic Planner with overdue, upcoming, priority, and search views
- Academic Portfolio Studio: `#portfolio-app`
- Learning activity analytics and workspace backup/import

The structured curriculum contains 103 lessons. The current individual-video catalogue covers 67 lessons with 225 globally unique recordings and 751 linked checkpoint questions across multiple-choice and written-response formats. Four individually identified Research-level recordings now cover three of the 27 Research-level lessons; the remaining 24 have curated external video-lecture collections but no individually embedded recording/checkpoint sequence yet. The original 76-lesson curriculum included 12 lessons intentionally supported by curated academic resources rather than unverified embedded videos. The Research-level external collections are resource hubs, not embedded recordings, and do not count toward interactive video coverage. Live playback review remains outstanding. Do not describe estimated checkpoint anchors as publisher-verified chapter times.

New checkpoint banks use four spaced questions per newly curated recording: three multiple-choice and one written response. Published chapter markers are distinguished from estimated transcript-aligned positions in the player. Do not describe estimated anchors as publisher-verified timestamps, and do not add guessed IDs or arbitrary checkpoint times. External-only resources are links and do not count toward interactive video coverage.

The external-only group includes the six Forensic Psychology lessons plus additional Social Psychology, Personality Psychology, and Clinical Psychology lessons, as well as 24 Research-level lessons that do not yet have individual embedded recordings. These include university course pages, public research resources, and professional association guidance. The video validator checks unique recording IDs, catalogue-to-curriculum alignment, checkpoint-bank linkage, question structure, and the current 67-lesson validation scope. It does not independently verify playback availability or replace educator review.

## Release discipline

- Update cache-busting query strings in `supabase-auth.js` and the bootstrap reference in `index.html` whenever a loaded browser module changes.
- Preserve working routes and existing data keys.
- Do not label a feature complete until its structural checks pass and its required database migration has been applied.
- Do not use placeholder analytics or fabricated assessment results.


## Curriculum resource coverage update (December 27, 2026)

- The individual-video catalogue now targets 64 of the 76 structured curriculum lessons.
- Newly integrated checkpointed lessons cover attitudes and persuasion, personality traits and the person-situation interaction, and clinical classification.
- Each new recording has four spaced checkpoints: three multiple-choice questions and one written-response prompt.
- Published chapter-marker checkpoints are distinguished from transcript-sequence estimates. Estimated anchors are explicitly labeled in the player.
- The remaining 12 lessons are intentionally external-resource-only rather than being given guessed video IDs or invented checkpoint timestamps. These include the six Forensic Psychology lessons and additional social, personality, and clinical research resources.
- The player reports individual-video coverage separately from external-only coverage and lessons with no curated resource.
- Automated checks enforce unique video IDs, lesson coverage, checkpoint linkage, question structure, and resource labeling. They do not independently prove playback availability or replace educator review.


## Statistics Laboratory update (December 27, 2026)

The Statistics Laboratory includes validated numeric input, descriptive summaries, sample/population variance conventions, quartiles and IQR, frequency tables, 1.5×IQR screening, Pearson correlation for paired observations, Cohen's d for two independent groups, and a 95% confidence interval for the sample mean. The CorCon Quantitative Methods Lab adds Welch's independent-samples t-test, one-way ANOVA, chi-square independence testing, simple linear regression, simple logistic regression, and approximate two-group sample-size planning. Numerical distribution functions have reference-value regression checks; every tool documents assumptions and interpretation limits. The confidence interval uses two-sided t critical values through 30 degrees of freedom and a clearly disclosed large-sample approximation above 30. Results include interpretation cautions and do not present correlation as causation or outlier flags as automatic deletion instructions.


## CorCon signature systems and expanded academic experience (December 28, 2026)

This December 27 snapshot predates the vocabulary expansion. The current source baseline is 14 courses, 42 modules, 103 structured lessons, and 390 unique vocabulary terms. The research expansion adds 27 lessons in three Research-level courses:

- Advanced Research Design and Methodology: 8 lessons.
- Quantitative Analysis and Statistical Modeling: 10 lessons.
- Prevention Science and Program Evaluation: 9 lessons.

Every new lesson includes learning objectives, an instructional introduction, at least three teaching sections, an applied example, key takeaways, vocabulary, and an explained four-option knowledge check. The lesson quiz engine registers six lesson-aligned questions per Research-level lesson, including two applied scenario questions, for 162 items across the 27 lessons.

### The CorCon Inquiry Cycle

CorCon is organized around the signature idea: Two lenses. One evidence trail. The Cortex lens examines mechanisms, cognition, behavior, measurement, and biological processes. The Context lens examines development, relationships, culture, institutions, environments, and systems. The seven-stage CorCon Inquiry Cycle is:

1. Frame the question and scope.
2. Contextualize the population, setting, and conditions.
3. Build and appraise the evidence base.
4. Design a defensible investigation.
5. Analyze and document decisions.
6. Interpret findings with appropriate restraint.
7. Translate evidence into responsible next steps.

### CorCon Institute

The dedicated Institute workspace includes Project Studio, a seven-stage inquiry blueprint, an Evidence Desk, Research Fieldnotes, Journal Club article appraisals, a Synthetic Data Laboratory, and a Methods Compass. A keyboard-accessible CorCon Index searches courses, lessons, and vocabulary with Ctrl/Command+K. Research Laboratory records can be copied into Institute; the original records remain unchanged. Institute data is included in the existing account workspace backup and can also be exported as its own JSON file.

### Quantitative and scholarly tools

The Quantitative Methods Lab provides six additional instructional tools: Welch t-test, one-way ANOVA, chi-square independence test, simple linear regression, simple logistic regression, and approximate two-group sample-size planning. These are educational calculators, not a replacement for a validated statistical package or methodological review.

The APA 7 reference builder supports journal articles, books, chapters in edited books, webpages, reports, datasets, and conference presentations. Its preview formats italics and its copy control supports rich-text and plain-text clipboard output when the browser permits it. Users must still verify the source metadata and final reference against current APA guidance.

### Teacher workflow and accessibility

Teacher classroom assignment creation includes six reusable, editable templates: critical reading/article appraisal, research proposal, data analysis, case synthesis, literature review, and seminar discussion. Each template supplies an editable 20-point rubric, stored with the existing assignment instructions so no new table or migration is needed.

Appearance settings now include comfortable reading mode, reading-width controls, larger text, reduced motion, and stronger focus/content borders. Existing themes and keyboard-focus treatments remain available.

### Data, release, and school-adoption boundaries

The new Institute, quantitative tools, assessment extension, citation features, accessibility preferences, and assignment templates use existing browser modules, routes, and account-storage mechanisms. They do not introduce new Supabase tables or migrations. Their browser-side integration is covered by repository quality checks.

The user-recorded student and teacher workflows demonstrated the visible classroom features, but separate cross-account privacy tests were deferred. Static SQL checks show intended row-level security and RPC boundaries in the source files; they do not prove effective live policy behavior or that all migrations have been applied to the live project. Before school or district reliance, verify live RLS/policies, cross-account isolation, migration history, enrollment abuse controls, identity provisioning, retention/deletion, accessibility, privacy review, incident response, and support ownership.

CorCon is an independent academic learning and research environment. It is not an accredited school or university and does not grant accredited qualifications.
## Structural platform audit

The JavaScript validation workflow also runs `scripts/validate-platform-structure.cjs`. This audit checks that:

- Sidebar destinations and in-page fragment links resolve to existing elements.
- HTML element IDs are unique.
- Every local JavaScript and stylesheet referenced by the bootstrap or page exists in the repository.
- Application mount points are contained inside page sections.
- SQL migration filenames use unique 12-digit version prefixes.
- The main content landmark and primary navigation have accessible structural markers.
- Browser-loaded authentication code uses the publishable-key configuration and does not contain a service-role key marker.

This is a static repository consistency check. It does not execute the website in a browser, verify Supabase's live RLS policies, prove that migrations have been applied, or replace end-to-end authorization tests.
The workflow also runs `scripts/validate-supabase-security-source.cjs`. It checks all 28 source-controlled application tables for source-level RLS enablement and policy coverage, while the live SQL inventory separately includes the pre-existing `user_app_data` account-sync table. It verifies that SECURITY DEFINER functions pin `search_path` to `pg_catalog, public` and revoke PUBLIC execution before granting a trusted role, flags unconditional permissive policies, and rejects explicit RLS-disable statements. These checks are deliberately static: they cannot inspect the live Supabase catalog, inherited grants, deployed function definitions, or effective policy combinations. Those require authenticated tests against the actual project.
## Live Supabase security verification

For the live project, run `docs/SUPABASE_LIVE_SECURITY_AUDIT.sql` in the Supabase SQL Editor. It is read-only and reports the expected 28 application tables with existence, RLS status, and policy counts; it also inventories additional `corcon_%` and `classroom_%` tables, prints effective policy definitions, reports PUBLIC/anon/authenticated execute access for CorCon SECURITY DEFINER functions, and checks effective SELECT/INSERT/UPDATE/DELETE privileges for the assessment definition, question, assignment, and answer tables. After migrations 018 and 021, authenticated should retain SELECT but have no direct DML privileges on those four assessment tables. The audit separately checks that `user_app_data` has the table-level privileges required by account sync, no anonymous privileges, and owner-scoped RLS policies. Review missing tables, disabled RLS, zero-policy tables, and unexpected PUBLIC or anon execution. This inventory still needs to be followed by cross-account authorization tests using separate student, teacher, and developer test accounts; source inspection and catalog inspection alone cannot prove isolation.


## Academic experience expansion (December 28, 2026)

The curriculum now contains 14 courses, 42 modules, and 103 lessons. Alongside Research Integrity and Open Science, three additional Research-level courses contain 27 lessons covering preregistration and registered reports, reproducible workflows and responsible open materials, measurement invariance, missing-data mechanisms, Bayesian evidence updating, and publication bias in evidence synthesis. Each lesson has learning objectives, instructional sections, an applied example, takeaways, a knowledge check, and a dedicated six-question assessment bank, including applied scenario questions.

The vocabulary catalogue has since expanded to 390 unique terms across 17 subject categories and four academic levels, including 47 additional advanced research terms. Vocabulary validation checks duplicates, definitions, examples, related concepts, categories, and academic levels.

The lesson workspace now displays a course-sequence panel with the learner's position, a progress bar, completed-lesson count, and previous/next lesson controls. These controls use the curriculum module's public lesson-opening method; they do not change a lesson's completion status.

## Research, portfolio, and teacher exports

- Research Studio: **Export research workspace backup** creates a JSON file containing research projects, designs, literature evidence, journal entries, milestones, data analyses, scholarly resources, and symposium drafts. It is an export of the current browser/account-synced workspace records, not a server-side archival service. The file may contain private work and should be stored securely.
- Academic Portfolio Studio: supports the existing standalone HTML export plus Markdown and structured JSON exports. Portfolio content is user-entered and curriculum-derived; lesson completion is not an official grade, transcript, credential, or independent validation of research claims.
- Teacher Workspace: the classroom **Grading & Gradebook** view offers a CSV export of published classroom assignments, student display names, submission status, timestamps, grades, feedback, and due dates. The export is scoped to the selected classroom data already loaded for the authorized teacher. It intentionally excludes student-written response text and prefixes formula-like cells so spreadsheet software treats user-entered names and feedback as text.

These exports do not create public links or change database permissions. Teachers and learners remain responsible for handling downloaded files according to classroom and privacy requirements.

## Expanded academic-experience regression check

The JavaScript workflow runs `scripts/validate-academic-experience.cjs`. It initializes the curriculum, vocabulary, and question-bank modules in an isolated audit environment and checks course/module/lesson totals, unique identifiers, vocabulary completeness and uniqueness, the six new lesson structures, explicit question-bank presence, answer-option integrity, and the lesson-navigation, research-export, portfolio-export, teacher-CSV privacy, and loader cache-version markers.

The latest video baseline is 67 video-integrated lessons, 225 globally unique recordings, and 751 linked video checkpoints/questions. Four newly added Research-level recordings cover three lessons and contribute 16 questions (three multiple-choice and one written response per recording). Their checkpoint anchors are estimated from the linked recordings' topic sequences, not publisher-verified chapter times. The other 24 Research-level lessons still need individually selected embedded recordings and aligned checkpoint banks. The video audit verifies data linkage and structure, not that every external platform will remain available or that each playback timestamp is exact.


## Database migrations 026-028: research workspaces and default privileges

Apply these migrations after migration 025, in numeric order:

| Migration | File | Purpose |
| --- | --- | --- |
| 026 | `supabase/migrations/202612290026_corcon_research_pathway_and_scholar_workspaces.sql` | Creates private research-pathway progress, project, evidence, fieldnote, profile, portfolio, and publication workspaces. Each table has owner-scoped RLS and explicit authenticated CRUD grants; anonymous and PUBLIC table access is revoked. |
| 027 | `supabase/migrations/202612290027_corcon_revoke_unsafe_table_privileges.sql` | Revokes `TRUNCATE` and `TRIGGER` from `anon` and `authenticated` on existing public tables. |
| 028 | `supabase/migrations/202612290028_corcon_revoke_unsafe_default_table_privileges.sql` | Removes `TRUNCATE` and `TRIGGER` from future public tables created by the `postgres` migration owner. |

**Important for migration 028:** PostgreSQL default privileges belong to the role that created them. Migration 028 explicitly targets the `postgres` owner because the live inventory identified unsafe `TRUNCATE` and `TRIGGER` defaults for that role. Apply migration 028 through the Supabase migration workflow or a database connection authorized to alter the `postgres` role's default privileges. If the SQL Editor returns `42501: permission denied to change default privileges`, that editor session does not have the required role authority. Do not broaden browser-role permissions or keep retrying the same statement from that session. Migration 027 is separate and repairs existing table privileges without changing defaults.

After 026, 027, and 028 are applied, run `docs/SUPABASE_LIVE_SECURITY_AUDIT.sql`. Queries 11 and 12 should both return zero rows: query 11 checks effective `TRUNCATE`/`TRIGGER` privileges on existing public tables, and query 12 checks the unsafe default ACL entries for future public tables. Migration 027 is intentionally separate from 028 so the existing-table revocation can be committed even when the SQL Editor session cannot alter the `postgres` role's default privileges. This is a live-database verification, not something a GitHub commit can perform automatically.


## Current release verification boundary (December 29, 2026)

The source commit `2de30fde166e71c82179077c386a357b8ebf8e2b` passed the JavaScript validation workflow, the CorCon quality workflow, and the GitHub Pages build/deployment workflow at the time of that release. The latest documentation-only release and its Pages deployment were also confirmed successful on December 29, 2026. These results establish source-level checks and a successful Pages deployment; they do not establish live Supabase migration history, signed-in persistence, browser interaction, video playback, or cross-account isolation.

Migration 026 was reported by the project owner as successfully executed (`Success. No rows returned`), which is the expected SQL Editor response for DDL. That report is not a live catalog verification. Migration 027 (existing-table `TRUNCATE`/`TRIGGER` revocation) and migration 028 (future-table default-privilege revocation for `postgres`) must be tracked independently. The SQL Editor's `42501` response to migration 028 indicates insufficient authority for that role-level default-privilege change; do not repeatedly execute it from the same underprivileged session. Use an authorized Supabase migration connection, then run the live security audit queries 11 and 12. Do not mark either migration applied until the migration history and resulting ACLs confirm it.
