"use strict";

const fs = require("node:fs");
const errors = [];
const read = path => fs.readFileSync(path, "utf8");
const exists = path => fs.existsSync(path);
const check = (condition, message) => { if (!condition) errors.push(message); };

const matrix = read("docs/NINE_PHASE_COMPLETION_MATRIX.md");
const html = read("index.html");
const dashboard = read("dashboard.js");
const scriptShell = read("script.js");
const auth = read("supabase-auth.js");
const curriculum = read("curriculum.js");
const institute = read("corcon-institute.js");
const quantitative = read("corcon-quantitative-lab.js");
const researchAssessments = read("corcon-research-assessments.js");
const vocabularyExpanded = read("vocabulary-expanded.js");
const researchVocabulary = read("vocabulary-research-expansion.js");
const lessonExperience = read("lesson-experience.js");
const vocabularyPractice = read("vocabulary-practice.js");
const lessonFlashcards = read("lesson-flashcards.js");
const videoCatalog = read("lesson-video-catalog.js");
const videoCheckpoints = read("lesson-video-checkpoints.js");
const videoEngine = read("lesson-videos.js");
const videoTimeline = read("lesson-video-timeline.js");
const lessonQuizzes = read("lesson-quizzes.js");
const examinationCenter = read("examination-center.js");
const classroomAssessments = read("classroom-assessments.js");
const departments = read("academy-departments.js");
const progressSync = read("learner-progress-sync.js");
const teacherApplication = read("teacher-application.js");
const teacherClassrooms = read("teacher-classrooms.js");
const academicStyles = read("corcon-academic-refinements.css");
const vocabularyExplorer = read("vocabulary-explorer.js");
const classroomLearning = read("classroom-learning.js");
const developerDashboard = read("developer-dashboard.js");
const adminFunction = read("supabase/functions/corcon-admin/index.ts");
const learningIntelligence = read("corcon-learning-intelligence.js");

const phaseHeadings = [...matrix.matchAll(/^## Phase ([1-9]):/gm)].map(match => Number(match[1]));
check(phaseHeadings.length === 9 && phaseHeadings.every((phase, index) => phase === index + 1),
  "The completion matrix must contain each of the nine phases exactly once and in order.");

const phaseChecks = [
  {
    phase: 1,
    label: "Product foundation and identity",
    ok: html.includes("corcon-cognitive-prism.webp") &&
      html.includes('id="auth-shell"') &&
      html.includes('id="main-content"') &&
      html.includes('aria-label="Academy navigation"')
  },
  {
    phase: 2,
    label: "Learner dashboard and saved workspace",
    ok: dashboard.includes("DashboardModule") &&
      dashboard.includes("elements.taskInput") &&
      auth.includes("restorePrivateData") &&
      auth.includes("user_app_data") &&
      scriptShell.includes('"planner"') &&
      learningIntelligence.includes("function buildSnapshot()") &&
      learningIntelligence.includes("function makeLocalPlan") &&
      auth.includes("corcon-learning-intelligence.js?v=adaptive-assessment-plan-20270101")
  },
  {
    phase: 3,
    label: "Structured curriculum and lesson experience",
    ok: curriculum.includes("CurriculumModule") &&
      curriculum.includes('"advanced-research-methods"') &&
      curriculum.includes('"quantitative-analysis-modeling"') &&
      curriculum.includes('"prevention-science-program-evaluation"') &&
      curriculum.includes("getAllLessons") &&
      curriculum.includes("openLesson") &&
      curriculum.includes("14") &&
      researchAssessments.includes("LESSON_IDS") &&
      researchAssessments.includes("registerQuestionBanks") &&
      lessonExperience.includes("Previous lesson") &&
      lessonExperience.includes("Next lesson")
  },
  {
    phase: 4,
    label: "Vocabulary and active recall",
    ok: vocabularyPractice.includes("pnra-flip-scene") &&
      vocabularyPractice.includes("getDueTerms") &&
      vocabularyPractice.includes("dueAt") &&
      vocabularyExpanded.includes("Causal diagram") &&
      vocabularyExpanded.includes("Theory of change") &&
      researchVocabulary.includes("Target trial emulation") &&
      researchVocabulary.includes("Representational similarity analysis") &&
      vocabularyExplorer.includes("searchTerm") &&
      lessonFlashcards.includes('card.setAttribute("aria-pressed", String(flipped))')
  },
  {
    phase: 5,
    label: "Video learning and interactive checkpoints",
    ok: videoCatalog.includes("PNRA_UNIQUE_VIDEO_LIBRARY") &&
      videoCheckpoints.includes("PNRA_VIDEO_CHECKPOINT_BANKS") &&
      videoEngine.includes("jumpToCheckpoint") &&
      videoEngine.includes("jumpToTimestamp") &&
      videoTimeline.includes("jumpToCheckpoint") &&
      matrix.includes("232 unique recordings and 779 linked checkpoint questions")
  },
  {
    phase: 6,
    label: "Quizzes, examinations, and classroom assessments",
    ok: lessonQuizzes.includes("getQuestionBank") &&
      examinationCenter.toLowerCase().includes("missed") &&
      examinationCenter.toLowerCase().includes("practice") &&
      classroomAssessments.includes('rpc("corcon_submit_assessment"') &&
      classroomAssessments.includes('rpc("corcon_grade_assessment_answer"') &&
      researchAssessments.includes("questionCount") &&
      researchAssessments.includes("sectionSummaryPool") &&
      exists("supabase/migrations/202612280024_corcon_academy_answer_value_alignment.sql")
  },
  {
    phase: 7,
    label: "Research and scientific-method departments",
    ok: departments.includes("Research design builder") &&
      departments.includes("Literature review evidence matrix") &&
      institute.includes("THE CORCON SIGNATURE METHOD") &&
      institute.includes("The Inquiry Cycle") &&
      institute.includes("CorCon Journal Club") &&
      institute.includes("Synthetic Data Laboratory") &&
      institute.includes("Methods Compass") &&
      quantitative.includes("Welch independent-samples t-test") &&
      quantitative.includes("One-way ANOVA") &&
      quantitative.includes("Chi-square test of independence") &&
      quantitative.includes("Simple logistic regression") &&
      quantitative.includes("Two-group sample-size planning") &&
      institute.includes("Journal Club") &&
      departments.includes("Research Data Lab") &&
      departments.includes("Scholarly Resource Shelf") &&
      departments.includes("Research Symposium") &&
      ["Journal article","Book","Chapter in an edited book","Webpage","Report","Research dataset","Conference paper or presentation"].every(type=>departments.includes(type))
  },
  {
    phase: 8,
    label: "Planning, analytics, portfolio, and data portability",
    ok: departments.includes("pnra_corcon_institute_v1") &&
      institute.includes("corcon-institute-backup.json") &&
      departments.includes("corcon-research-workspace-backup.json") &&
      departments.includes("corcon-academic-portfolio.md") &&
      departments.includes("corcon-academic-portfolio-data.json") &&
      teacherClassrooms.includes("corcon-export-gradebook") &&
      ["critical-reading","research-proposal","data-analysis","case-synthesis","literature-review","seminar"].every(template=>teacherClassrooms.includes(template)) &&
      teacherClassrooms.includes("EVALUATION RUBRIC") &&
      departments.includes("readingMode") && departments.includes("readingWidth") && departments.includes("highContrast") &&
      teacherClassrooms.includes("critical-reading") &&
      teacherClassrooms.includes("research-proposal") &&
      teacherClassrooms.includes("EVALUATION RUBRIC") &&
      departments.includes("readingMode") &&
      departments.includes("readingWidth") &&
      departments.includes("highContrast") &&
      academicStyles.includes(".corcon-reference-preview em") &&
      progressSync.includes("corcon_learner_progress")
  },
  {
    phase: 9,
    label: "Student, educator, administration, and security",
    ok: teacherApplication.includes("renderTeacherWorkspace") &&
      teacherClassrooms.includes("corcon-classroom-detail") &&
      classroomLearning.includes('id="corcon-announcement-form"') &&
      classroomLearning.includes('id="corcon-discussion-form"') &&
      classroomLearning.includes('rpc("corcon_submit_assignment"') &&
      developerDashboard.includes('id="corcon-dev-assessment-sync"') &&
      adminFunction.includes("await userClient.auth.getUser()") &&
      adminFunction.includes('verifiedRole !== "developer"') &&
      auth.includes("corcon-research-assessments.js?v=research-applied-question-banks-20261229") &&
      auth.includes("corcon-quantitative-lab.js?v=corcon-quant-lab-20261228")
  }
];

for (const phase of phaseChecks) {
  check(phase.ok, "Phase " + phase.phase + " source evidence is incomplete: " + phase.label + ".");
  if (phase.ok) console.log("[nine-phase-audit] Phase " + phase.phase + " source evidence found: " + phase.label + ".");
}

check(exists("scripts/validate-learning-modules.cjs") &&
  exists("scripts/validate-academic-experience.cjs") &&
  exists("scripts/validate-video-library.cjs") &&
  exists("scripts/validate-vocabulary.cjs") &&
  exists("scripts/validate-departments.cjs") &&
  exists("scripts/validate-classroom-experience.cjs") &&
  exists("scripts/validate-supabase-security-source.cjs"),
  "The phase evidence validators must remain present in the repository.");

if (errors.length) {
  errors.forEach(error => console.error("[nine-phase-audit] ERROR: " + error));
  process.exit(1);
}

console.log("[nine-phase-audit] Nine phase headings and source evidence checks passed.");
console.log("[nine-phase-audit] This static audit does not replace live account-isolation or browser playback tests.");
