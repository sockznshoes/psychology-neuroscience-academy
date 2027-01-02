# CorCon Academy: Nine-Phase Completion Matrix

**Review date:** December 29, 2026  
**Scope:** Source-controlled product features and automated release checks.

The repository explicitly records the academic-experience expansion as phases 3–9, but the original numbered phase titles are not stored as a standalone roadmap. This matrix makes the nine delivered product workstreams explicit using the current application structure. It is an evidence-based completion map, not a claim that every phase has been independently tested with live user accounts.

## Phase 1: Product foundation, identity, and application shell

**Status: Implemented**

The application has its responsive page shell, authenticated entry, primary navigation, accessible main-content landmark, shared design system, and approved Cognitive Prism identity.

**Where it appears:** Public landing/sign-in screen and the application shell after sign-in.

**Evidence:** `index.html`, `style.css`, `auth.css`, `supabase-auth.js`, and `corcon-cognitive-prism.webp`.

## Phase 2: Learner dashboard, navigation, and saved workspace

**Status: Implemented**

The learner workspace has a dashboard, persistent academic task management, routed application sections, and account-linked private storage. The authenticated bootstrap restores the signed-in account's private `pnra_*` data and synchronizes subsequent changes. The AI Learning Coach combines lesson-quiz and practice-exam results, identifies recurring lesson-level gaps and possible missed concepts, and recommends targeted lessons, active recall, and focused practice. Its explainable adaptive recommendations work locally; generative model coaching is separately gated behind secure adult-operator setup and required guardian permission.

**Where it appears:** Dashboard, account controls, Study Planner, and the relevant academic workspace sections.

**Evidence:** `dashboard.js`, `script.js`, `supabase-auth.js`, and `learner-progress-sync.js`.

## Phase 3: Structured curriculum and lesson experience

**Status: Implemented**

The curriculum contains **14 courses, 42 modules, and 103 lessons**. The 27 Research-level lessons are distributed across Advanced Research Design and Methodology (8), Quantitative Analysis and Statistical Modeling (10), and Prevention Science and Program Evaluation (9). The curriculum also includes the separate Advanced course Research Integrity and Open Science, which extends instruction in preregistration, reproducibility, measurement fairness, missing-data reasoning, Bayesian evidence, qualitative rigor, and publication bias. Each includes objectives, instructional sections, examples, takeaways, vocabulary, and an explained knowledge check. Lesson records include instructional content and learning supports such as objectives, examples, takeaways, vocabulary, and knowledge checks. The lesson workspace includes course-sequence navigation, lesson progress, and previous/next lesson controls.

**Where it appears:** Curriculum → course → module → lesson.

**Evidence:** `curriculum.js`, `lesson-experience.js`, `lesson-application.js`, and `scripts/validate-learning-modules.cjs`.

## Phase 4: Academic vocabulary and active-recall practice

**Status: Implemented**

The vocabulary catalogue contains **390 unique terms across 17 subject categories and four academic levels**. A new 47-term CorCon Research expansion adds advanced terminology in causal inference, longitudinal analysis, Bayesian modeling, psychometrics, prevention implementation, research integrity, and systems neuroscience. Learners can study interactive flip cards, review definitions and examples, mark terms for review, and use spaced-repetition sessions.

**Where it appears:** Vocabulary Explorer, Flashcard Studio, and lesson Study panels.

**Evidence:** `vocabulary.js`, `vocabulary-expanded.js`, `vocabulary-research-expansion.js`, `vocabulary-practice.js`, and `lesson-flashcards.js`.

## Phase 5: Embedded video learning and interactive checkpoints

**Status: Implemented within the verified-resource scope**

The video catalogue covers **69 of the 103 current curriculum lessons**, with **232 unique recordings and 779 linked checkpoint questions**. Checkpoints include multiple-choice and written-response formats. The player and timeline support opening the selected checkpoint and distinguishing publisher chapter markers from estimated topic-aligned placements.

The original 76-lesson curriculum included **12 intentionally resource-only lessons**, with curated academic links instead of unverified video IDs or invented checkpoint timestamps. The 27 Research-level lessons also include course-specific public video-lecture collections and academic resource links. Seven individually identified recordings and 28 linked checkpoint questions now cover six Research-level lessons: two qualitative-research lessons, one prevention-science lesson, one sampling lesson, one psychometrics lesson, and one construct-operationalization lesson. The other 21 Research-level lessons still need individual recording selection and lesson-aligned checkpoint banks before they can be described as video-enabled. Six of the seven research-level recordings use estimated topic-aligned anchors; the psychometrics recording uses published chapter markers. Live playback review remains outstanding.

**Where it appears:** Open a video-enabled lesson and use its Video Learning panel and checkpoint timeline; resource-only lessons show their curated external academic resources.

**Evidence:** `lesson-video-catalog.js`, `lesson-video-checkpoints.js`, `lesson-video-checkpoints-expanded.js`, `lesson-videos.js`, `lesson-video-timeline.js`, `curriculum.js` (Research-level resource collections), and `scripts/validate-video-library.cjs`.

## Phase 6: Lesson quizzes, examinations, and classroom assessments

**Status: Implemented**

Lesson question banks and the Examination Center support knowledge checks, question-level results, and practice based on previously missed material. The classroom assessment system supports teacher-created and Academy assessments, student attempts, controlled result release, written-response grading, and validated submission paths.

The source-controlled database sequence contains migrations **001–024**, including server-side answer validation, assessment ownership boundaries, manual-grading safeguards, and Academy answer-value alignment.

**Where it appears:** Lesson Knowledge Checks, Examination Center, Student Portal assignments, and Teacher Workspace → Assessments / Grading.

**Evidence:** `lesson-quizzes.js`, `examination-center.js`, `classroom-assessments.js`, `supabase/migrations/`, and `scripts/validate-supabase-security-source.cjs`.

## Phase 7: Research, reference, and scientific-method departments

**Status: Implemented**

The academy includes research planning and evidence tools, a literature-review evidence matrix, research journal and milestones, citation building, scholarly resources, a Research Data Lab, an interactive brain atlas, psychology and neuroscience reference collections, case studies, and concept mapping.

The Statistics Laboratory supports descriptive statistics, distribution summaries, Pearson correlation, Cohen's d, and a confidence interval for a sample mean, with interpretation cautions.

**Where it appears:** Research Laboratory, Statistics Laboratory, Academic Library, Researcher Database, Case Study Library, Interactive Brain Atlas, Concept Maps, and Knowledge Base.

**Evidence:** `academy-departments.js`, `brain-atlas-companion.js`, and `scripts/validate-departments.cjs`.

## Phase 8: Planning, analytics, portfolio, and academic data portability

**Status: Implemented**

The platform includes the Academic Planner, Academic Notebook, learning analytics, workspace backup/import, and Academic Portfolio Studio. Portfolio work can be exported as standalone HTML, Markdown, and JSON. Research workspaces can be backed up as JSON, and teacher gradebook CSV exports exclude private student response text and guard against spreadsheet formula injection.

**Where it appears:** Study Planner, Academic Notebook, Progress Analytics, Academic Portfolio, and Teacher Workspace → Grading & Gradebook.

**Evidence:** `academy-departments.js`, `learner-progress-sync.js`, `teacher-classrooms.js`, and `scripts/validate-academic-experience.cjs`.

## Phase 9: Student and educator portals, administration, security, and release

**Status: Implemented in source; live account-isolation checks remain separate**

The role-aware application includes student, teacher, and developer experiences. Teacher tools include classroom management, rosters, assignments, grading, gradebook export, lesson publishing, announcements, discussions, and classroom/student analytics. Student tools include classroom enrollment, lessons, announcements, discussions, assignment submission, progress, and assessment review.

Administrative actions use a signed-in session and the protected `corcon-admin` Edge Function. The database source includes row-level security policies and validated RPC boundaries. GitHub Actions checks the curriculum, modules, videos, assessments, vocabulary, exports, classroom flows, migrations, and browser-loaded JavaScript.

**Where it appears:** Students & Educators entry flow, Student Portal, Teacher Workspace, and Developer Workspace.

**Evidence:** `teacher-application.js`, `teacher-classrooms.js`, `classroom-learning.js`, `developer-dashboard.js`, `supabase/functions/corcon-admin/index.ts`, and `supabase/migrations/`.

## What should be different in the live academy

The completed phases do not require nine separate website themes or a new brand. They make the existing CorCon application a fuller academic system:

1. The current burgundy, antique-gold, and ivory identity remains intact.
2. The Dashboard and Curriculum lead into a structured 14-course, 42-module, 103-lesson learning pathway.
3. Lessons have study supports, flip-card practice, quizzes, and video checkpoints where a verified recording is available.
4. Vocabulary, research, statistics, citations, notes, planning, analytics, and portfolio work are connected as academic tools rather than disconnected placeholders.
5. Educator and student accounts see role-appropriate classroom workspaces, while developer actions remain restricted.
6. Learner progress and workspace data can be retained with the signed-in account and exported in the supported formats.

## Verification boundaries still to close

Automated source and build checks are not the same as live end-to-end verification. The final operational checks are:

- Confirm the deployed site loads in a normal browser and test a real sign-in.
- Verify the live Supabase migration history and effective security policies.
- Test isolation with separate student, teacher, and developer test accounts.
- Play representative embedded recordings and confirm that video playback resumes correctly after each checkpoint.

These checks require live browser and account access. They do not justify changing working application features or asking the user to rerun migrations that have already been applied.

## December 28, 2026 product expansion

The current source baseline is 14 courses, 42 modules, 103 lessons, and at least 390 unique vocabulary entries. These counts supersede the older 11-course, 76-lesson, and 343-term baselines described in earlier project notes. The existing 19 departments have been extended with CorCon Institute as a signature research destination; it is not simply another general reference page.

The Institute's seven-stage Inquiry Cycle connects project framing, contextual reasoning, scholarly evidence, study design, analysis, interpretation, and responsible translation. The workspace includes project blueprints, evidence records, fieldnotes, Journal Club appraisals, synthetic-data exercises, methods guidance, a universal CorCon Index, and portable backups. The six Research Development destinations add a dedicated pathway tracker, private project studio, fieldnote log, publication register, researcher profile, and interactive neuroscience reference. Their records are stored in seven owner-scoped Supabase tables created by migration 026.

The Research-level curriculum adds 27 lessons with a matching 162-question practice extension, including two applied scenario questions per lesson. Research Integrity and Open Science is an additional Advanced course, not part of the 27-lesson Research-level count. The APA 7 builder supports seven scholarly source types. Teacher assignment templates add editable instructions and rubrics. Accessibility preferences add comfortable reading mode, content-width choices, and stronger contrast/focus options.

These additions are represented in source and automated regression checks. They do not independently prove browser behavior or live authorization. The exact original user-approved phase titles for phases 1–2 are not preserved in the repository; this nine-workstream mapping is a reconstruction. Cross-account isolation remains live-unverified and is not marked passed.