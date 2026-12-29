# Cortex / Context (CorCon) Academy
## Product Blueprint and Operating Model

**Product proposition:** An independent academic learning and research environment for psychological science, neuroscience, research methodology, statistics, and prevention science. CorCon helps learners move from understanding concepts to evaluating evidence and building transparent research projects.

**Signature idea: Two lenses. One evidence trail.**

- **Cortex lens:** mechanisms, cognition, emotion, behavior, measurement, and biological processes.
- **Context lens:** development, relationships, culture, institutions, environments, and systems.
- **CorCon approach:** make assumptions, evidence, methods, uncertainty, and implications visible throughout the learning and research process.

The existing Cognitive Prism logo and approved burgundy, antique-gold, and ivory identity remain the brand source of truth.

## The CorCon Inquiry Cycle

1. **Frame:** define the question, problem, and objectives.
2. **Context:** map the population, setting, developmental conditions, relationships, and systems.
3. **Evidence:** review what is known, compare sources, and identify uncertainty or gaps.
4. **Design:** select a defensible research design, sampling plan, measures, and ethical safeguards.
5. **Analysis:** document data preparation, assumptions, analytic decisions, and robustness checks.
6. **Interpret:** distinguish results from interpretation, identify limitations, and consider alternative explanations.
7. **Translate:** communicate findings responsibly and consider future research, practice, prevention, and implementation.

The Inquiry Cycle connects course lessons, knowledge checks, research assignments, terminology, statistical tools, scholarly sources, projects, and presentations. This is the distinctive CorCon method, not a separate optional worksheet.

## Product architecture

### Independent learner environment

- Structured courses and lessons with foundational, intermediate, advanced, and research-level progression.
- Lesson objectives, instructional sections, examples, vocabulary, takeaways, knowledge checks, video learning, practice, application, and review.
- Searchable glossary and interactive flashcards with academic levels and spaced-review support.
- Practice assessments, Examination Center, answer explanations, and question-level review.
- Academic Notebook, Study Planner, daily goals, study sessions, progress analytics, and portfolio tools.
- Keyboard-accessible CorCon Index for searching courses, lessons, and terminology.

### Research environment

- CorCon Institute Project Studio and seven-stage Inquiry Blueprint.
- Evidence Desk for source classification, contribution, limitations, and DOI/URL records.
- Research Fieldnotes for dated decisions, observations, questions, and next steps.
- Journal Club for structured critical appraisal of scholarly articles.
- Synthetic Data Laboratory with explicitly fictional teaching datasets.
- Methods Compass for matching research questions and designs to methods.
- Quantitative Methods Lab with Welch t-tests, one-way ANOVA, chi-square independence testing, simple linear regression, simple logistic regression, and approximate two-group sample-size planning.
- APA 7 builder for journal articles, books, edited-book chapters, webpages, reports, datasets, and conference presentations.
- Project and workspace exports for portability and independent backups.
- Dedicated Research Development destinations for pathway progress, project drafting, fieldnotes, publication records, researcher competencies, and interactive neuroscience exploration.

### Teacher and classroom environment

- Teacher workspaces, classroom rosters, announcements, discussions, lessons, assignments, assessments, gradebook, and classroom analytics.
- Six reusable assignment templates with editable instructions and 20-point evaluation rubrics.
- Student portal, enrollment, written assignment submission, classroom lesson progress, and student-facing assessment review.
- Teacher access is intended to be restricted to classrooms the teacher owns and students currently enrolled in those classrooms.

### Developer and operations environment

- Developer dashboard and server-side administrative authorization.
- Source-controlled Supabase migrations and Edge Function.
- GitHub Actions quality checks for curriculum, navigation, syntax, video resources, vocabulary, assessments, classroom workflows, security source, and platform structure.
- Read-only live Supabase security inventory and platform operations documentation.

## Academic progression

The current curriculum source baseline is 14 courses, 42 modules, and 103 lessons, with 390 unique vocabulary terms, including a new 47-term advanced research expansion.

Three Research-level courses deepen the academy:

- **Advanced Research Design and Methodology:** theory-driven questions, constructs, measurement validity, sampling, reliability, experimental and quasi-experimental design, causal inference, qualitative research, and mixed-methods integration.
- **Quantitative Analysis and Statistical Modeling:** distributions, estimation, effect sizes, t-tests, ANOVA, multiple testing, regression, logistic regression, clustered data, missing data, power, and systematic review/meta-analysis.
- **Prevention Science and Program Evaluation:** ecological frameworks, risk and protective processes, etiology, theory of change, intervention adaptation, implementation science, process/outcome/impact evaluation, evaluation design, and knowledge translation.

Each Research-level lesson includes objectives, instructional sections, an applied example, key takeaways, vocabulary, and an explained knowledge check. Each has six lesson-aligned questions, including two applied scenario questions, for 162 questions across the 27 lessons. A separate Advanced course, Research Integrity and Open Science, covers preregistration, registered reports, reproducible workflows, measurement invariance, responsible missing-data analysis, Bayesian evidence, qualitative rigor, and publication bias. It is distinct from the 27 Research-level lessons.

## Product design principles

1. **Evidence before confidence.** Show sources, methods, assumptions, uncertainty, and limitations.
2. **Connected rather than duplicated.** Extend existing learning, research, and classroom systems rather than creating duplicate destinations for the same task.
3. **Level-aware rigor.** Distinguish introductory explanation from advanced and research-level use.
4. **Privacy by default.** Learner notes, projects, progress, and submissions remain private unless an explicit classroom workflow authorizes a limited teacher view.
5. **Synthetic data by default.** Teaching simulations use fictional data and are clearly labelled. Do not use identifying or sensitive personal data in student exercises.
6. **Accessible interaction.** Keyboard use, visible focus, captions/transcripts where available, text sizing, reduced motion, and readable layouts are core requirements.
7. **Responsible interpretation.** Do not treat correlation as causation, indicators as diagnoses, activity as mastery, or statistical significance as practical importance.
8. **Portability.** Provide useful exports and include new workspaces in existing backup processes.

## Intended audiences

- **Independent learners:** self-paced courses, vocabulary, practice, notes, planning, and research projects.
- **Teachers and classrooms:** sequenced lessons, assignments, rubrics, discussions, assessments, submissions, and classroom reporting.
- **College-oriented learners and educators:** advanced methods, scholarly reading, article appraisal, research design, statistical reasoning, and scientific writing.
- **Schools and institutions:** a potential adoption environment, subject to additional privacy, security, identity, accessibility, retention, support, and operational readiness work.

## What CorCon is and is not

CorCon is an independent academic learning and research environment. It is not an accredited school or university, does not grant accredited qualifications, and is not a substitute for institutional approval or supervised human-subjects research.

Research tools are educational aids. They do not issue ethics approval, replace qualified statistical review, or authorize recruitment or data collection. Classroom examples should use fictional or appropriately authorized material, with added protections for minors and sensitive topics.

## Institutional deployment gates still required

The source tree contains role checks, owner-scoped row-level security policies, restricted assessment RPCs, and automated source-level regression checks. User recordings demonstrated visible learner and teacher workflows. The following items remain separate live-release gates and must not be described as passed without evidence:

- Live cross-account privacy and authorization tests for separate Student A, Student B, Teacher, and Developer identities.
- A live Supabase inventory confirming expected tables, effective RLS policies, and function grants.
- Confirmation that all required migrations are applied to the target live project.
- Enrollment join-code rate limiting is implemented in migration 025 at the signed-in account level, but remains pending live application and verification. IP/device-level abuse monitoring and centralized alerting remain outstanding.
- Review of identity provisioning, data retention and deletion, exports, backups, incident response, and support ownership.
- Accessibility and privacy/legal review for the intended deployment context.

Static source checks are not proof of live Supabase policy behavior. Manual cross-account testing has been deferred and remains unverified.
