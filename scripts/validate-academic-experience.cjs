"use strict";

const fs = require("node:fs");
const vm = require("node:vm");

const read = path => fs.readFileSync(path, "utf8");
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const curriculumSource = read("curriculum.js");
const vocabularySource = read("vocabulary.js");
const vocabularyExpansionSource = read("vocabulary-expanded.js");
const researchVocabularySource = read("vocabulary-research-expansion.js");
const quizSource = read("lesson-quizzes.js");
const lessonExperienceSource = read("lesson-experience.js");
const departmentSource = read("academy-departments.js");
const teacherSource = read("teacher-classrooms.js");
const loaderSource = read("supabase-auth.js");
const instituteSource = read("corcon-institute.js");
const researchAssessmentSource = read("corcon-research-assessments.js");
const quantitativeSource = read("corcon-quantitative-lab.js");
const vocabularyExplorerSource = read("vocabulary-explorer.js");
const academicRefinementStyles = read("corcon-academic-refinements.css");
const pageHtml = read("index.html");
const dashboardSource = read("dashboard.js");
const roleExperienceSource = read("role-experience.js");
const rolePortalEnhancementsSource = read("role-portal-enhancements.js");
const rolePortalStyles = read("role-portal-enhancements.css");
const navigationStyles = read("corcon-navigation-experience.css");

const silentConsole = { log() {}, info() {}, warn() {}, error() {} };
const windowStub = {};
const documentStub = {
  addEventListener() {},
  getElementById() { return null; }
};
const storageStub = {
  getItem() { return null; },
  setItem() {},
  removeItem() {}
};

const context = vm.createContext({
  window: windowStub,
  document: documentStub,
  localStorage: storageStub,
  console: silentConsole,
  CustomEvent: function CustomEvent() {}
});

for (const [filename, source] of [
  ["curriculum.js", curriculumSource],
  ["vocabulary.js", vocabularySource],
  ["vocabulary-expanded.js", vocabularyExpansionSource],
  ["vocabulary-research-expansion.js", researchVocabularySource],
  ["lesson-quizzes.js", quizSource],
  ["corcon-research-assessments.js", researchAssessmentSource]
]) {
  try {
    vm.runInContext(source, context, { filename, timeout: 5000 });
  } catch (error) {
    errors.push(filename + " could not initialize in the audit environment: " + error.message);
  }
}

const curriculum = windowStub.CurriculumModule;
const vocabulary = windowStub.AcademyVocabulary;
const quizApi = windowStub.AcademyLessonQuizzes;
const courses = curriculum?.getCourses?.() || [];
const lessons = curriculum?.getAllLessons?.() || [];
const terms = vocabulary?.getTerms?.() || [];
const banks = quizApi?.getQuestionBanks?.() || {};

check(typeof curriculum?.openLesson === "function", "Curriculum public lesson-navigation API is missing.");
check(typeof curriculum?.openCourse === "function", "Curriculum public course-overview navigation API is missing.");
check(courses.length >= 14, "Expected at least 14 structured courses after the CorCon research expansion; found " + courses.length + ".");
check(lessons.length >= 103, "Expected at least 103 structured lessons after the CorCon research expansion; found " + lessons.length + ".");
check(terms.length >= 390, "Expected at least 390 academic vocabulary terms after the CorCon research expansion; found " + terms.length + ".");

const duplicates = values => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
check(duplicates(courses.map(course => course.id)).length === 0, "Duplicate course identifiers detected.");
check(duplicates(courses.flatMap(course => course.modules.map(module => module.id))).length === 0, "Duplicate module identifiers detected.");
check(duplicates(lessons.map(lesson => lesson.id)).length === 0, "Duplicate lesson identifiers detected.");
check(duplicates(terms.map(term => String(term.term || "").trim().toLowerCase())).length === 0, "Duplicate vocabulary terms detected.");

for (const term of terms) {
  check(Boolean(term.term && term.category && term.level && term.definition && term.example),
    "Incomplete vocabulary record: " + (term.term || "(unnamed)") + ".");
  check(Array.isArray(term.related) && term.related.length > 0,
    "Vocabulary record has no related concepts: " + (term.term || "(unnamed)") + ".");
}

const integrityCourse = courses.find(course => course.id === "research-integrity-open-science");
check(Boolean(integrityCourse), "Research Integrity and Open Science course is missing.");

const researchInstituteCourses = [
  ["advanced-research-methods", 8],
  ["quantitative-analysis-modeling", 10],
  ["prevention-science-program-evaluation", 9]
];
const instituteLessonIds = [
  "theory-driven-research-questions", "construct-operationalization-validity",
  "sampling-representativeness-selection", "reliability-measurement-error",
  "experimental-quasi-experimental-design", "causal-inference-confounding",
  "qualitative-methods-reflexivity", "mixed-methods-integration",
  "distribution-shape-robust-summary", "estimation-confidence-effect-size",
  "t-tests-anova-design-match", "multiple-testing-model-selection",
  "linear-regression-diagnostics", "logistic-regression-categorical-outcomes",
  "multilevel-clustered-data", "missing-data-sensitivity",
  "power-precision-sample-planning", "systematic-review-meta-analysis",
  "prevention-ecological-framework", "risk-protective-factors-development",
  "etiology-developmental-mechanisms", "prevention-theory-of-change",
  "evidence-informed-intervention-adaptation", "implementation-science-outcomes",
  "process-outcome-evaluation", "prevention-program-evaluation-design",
  "knowledge-translation-sustainability"
];
for (const [courseId, expectedLessons] of researchInstituteCourses) {
  const course = courses.find(item => item.id === courseId);
  check(Boolean(course), "Missing CorCon Institute research-level course: " + courseId + ".");
  if (course) {
    const courseLessons = course.modules.flatMap(module => module.lessons);
    check(course.level === "Research-level", "Course must be marked Research-level: " + courseId + ".");
    check(courseLessons.length === expectedLessons,
      "Unexpected lesson count for " + courseId + ": expected " + expectedLessons + ", found " + courseLessons.length + ".");
    for (const lesson of courseLessons) {
      const label = course.title + " / " + lesson.title;
      check(Array.isArray(lesson.objectives) && lesson.objectives.length >= 3, "Insufficient objectives: " + label);
      check(Array.isArray(lesson.vocabulary) && lesson.vocabulary.length >= 4, "Insufficient vocabulary: " + label);
      check(Boolean(lesson.content?.introduction), "Missing instructional introduction: " + label);
      check(Array.isArray(lesson.content?.sections) && lesson.content.sections.length >= 3, "Insufficient instructional sections: " + label);
      check(Boolean(lesson.content?.example), "Missing applied example: " + label);
      check(Array.isArray(lesson.content?.keyTakeaways) && lesson.content.keyTakeaways.length >= 3, "Insufficient takeaways: " + label);
      check(Boolean(lesson.content?.question?.prompt && lesson.content.question.explanation), "Missing knowledge check or explanation: " + label);
      check(Boolean(lesson.content?.corconLenses?.cortex && lesson.content?.corconLenses?.context),
        "Missing CorCon Cortex/Context lens prompts: " + label);
      check(Array.isArray(lesson.content?.furtherReading) && lesson.content.furtherReading.length >= 3,
        "Missing curated scholarly further reading: " + label);

      check(Array.isArray(lesson.content?.question?.options) && lesson.content.question.options.length === 4,
        "Research-level knowledge check must have four options: " + label);
      check(Number.isInteger(lesson.content?.question?.answer) &&
        lesson.content.question.answer >= 0 &&
        lesson.content.question.answer < (lesson.content.question.options || []).length,
        "Invalid research-level knowledge-check answer: " + label);
    }
  }
}
for (const id of instituteLessonIds) {
  check(lessons.some(lesson => lesson.id === id), "Missing CorCon Institute lesson: " + id + ".");
}
check(instituteLessonIds.length === 27, "CorCon Institute lesson audit list must contain 27 lessons.");
const researchAssessmentApi = windowStub.CorConResearchAssessments;
check(researchAssessmentApi?.lessonCount === 27,
  "All 27 research-level lessons must register dedicated assessment banks.");
check(researchAssessmentApi?.questionCount === 162,
  "Research-level assessment banks must contain six questions per lesson.");
for (const id of instituteLessonIds) {
  check(Array.isArray(banks[id]) && banks[id].length === 6,
    "Research-level lesson must have six dedicated practice questions: " + id + ".");
}

check(quantitativeSource.includes("Welch independent-samples t-test") &&
  quantitativeSource.includes("One-way ANOVA") &&
  quantitativeSource.includes("Chi-square test of independence") &&
  quantitativeSource.includes("Simple linear regression") &&
  quantitativeSource.includes("Simple logistic regression") &&
  quantitativeSource.includes("Two-group sample-size planning"),
  "CorCon Quantitative Methods Lab must include all six analysis tools.");
check(quantitativeSource.includes("window.CorConQuantitativeMath") && quantitativeSource.includes("regularizedBeta") && quantitativeSource.includes("regularizedGammaQ"),
  "Quantitative Methods Lab must expose its tested probability-distribution functions.");
check(dashboardSource.includes("pnra_suite_planner_tasks") &&
  dashboardSource.includes("corcon:tasks-updated") &&
  departmentSource.includes("mergePlannerTaskStores") &&
  departmentSource.includes("persistPlannerTaskStores") &&
  departmentSource.includes("pnra_dashboard_data"),
  "Dashboard My Study Tasks and Study Planner must use the same account-synced task records.");
check(vocabularyExplorerSource.includes("searchTerm") &&
  instituteSource.includes("buildSearchIndex") &&
  instituteSource.includes("CORCON INDEX") &&
  instituteSource.includes("Control+K Meta+K"),
  "CorCon Index and direct vocabulary search integration are incomplete.");
check(academicRefinementStyles.includes(".corcon-reference-preview em") &&
  academicRefinementStyles.includes(".corcon-assignment-form textarea[name=\"rubric\"]"),
  "Academic citation and teacher rubric styling is missing.");
check(departmentSource.includes("readingMode") &&
  departmentSource.includes("readingWidth") &&
  departmentSource.includes("highContrast") &&
  departmentSource.includes("pnra-reading-mode") &&
  departmentSource.includes("pnra-high-contrast"),
  "Comfortable reading, width, or high-contrast accessibility preferences are incomplete.");
check(instituteSource.includes("pnra_suite_") &&
  instituteSource.includes("legacySourceId") &&
  instituteSource.includes("original Research Laboratory records remain unchanged"),
  "Research Laboratory copy-import bridge is missing or does not preserve the source records.");
check(instituteSource.includes("pnra_corcon_institute_v1") &&
  instituteSource.includes("THE CORCON SIGNATURE METHOD") &&
  instituteSource.includes("CorCon Journal Club") &&
  instituteSource.includes("Synthetic Data Laboratory") &&
  instituteSource.includes("Methods Compass") &&
  instituteSource.includes("buildSearchIndex"),
  "CorCon Institute signature research features or private workspace persistence are incomplete.");
check(rolePortalEnhancementsSource.includes("buildLearnerNavigation") &&
  rolePortalEnhancementsSource.includes("learnerDashboard") &&
  rolePortalEnhancementsSource.includes("isIndividualLearner"),
  "Independent learners must receive their own self-directed navigation and dashboard.");
check(roleExperienceSource.includes("teacherDashboard") &&
  roleExperienceSource.includes("Your teaching workspace.") &&
  roleExperienceSource.includes("rebuildTeacherNavigation"),
  "Teachers must receive a teaching-first dashboard and classroom operations navigation.");
check(roleExperienceSource.includes("setupStudent") &&
  roleExperienceSource.includes("corcon-student-experience") &&
  roleExperienceSource.includes('link.getAttribute("href") !== "#dashboard"'),
  "Classroom students must remain in the restricted classroom portal.");
check(roleExperienceSource.includes("developerLanding") &&
  roleExperienceSource.includes("Administration, not coursework") &&
  roleExperienceSource.includes("rebuildDeveloperNavigation"),
  "Developers must receive a platform-operations workspace rather than a learner dashboard.");
check(["academia-dark","botanical-dark","oxblood-dark","slate-dark","violet-dark"].every(theme =>
  rolePortalStyles.includes('body[data-theme="' + theme + '"] .sidebar')) &&
  rolePortalStyles.includes('body[data-theme$="-dark"] .corcon-role-hero'),
  "All dark themes must preserve readable role navigation, dashboard surfaces, and text.");
check(navigationStyles.includes('body[data-theme$="-dark"]{') &&
  navigationStyles.includes('background:var(--color-background)!important;') &&
  navigationStyles.includes('.curriculum-course-card{') &&
  navigationStyles.includes('background:var(--color-surface)!important;') &&
  navigationStyles.includes('.curriculum-course-card h3') &&
  navigationStyles.includes('color:var(--color-heading)!important;') &&
  navigationStyles.includes('.curriculum-meta') &&
  navigationStyles.includes('color:var(--color-text-secondary)!important;'),
  "Course catalogue must use solid theme-aware surfaces and readable text in dark mode.");
check(pageHtml.includes('id="corcon-institute-app"') &&
  pageHtml.includes('href="#corcon-institute"') &&
  pageHtml.includes("corcon-institute.css") &&
  pageHtml.includes("corcon-quantitative-lab.css") &&
  pageHtml.includes("corcon-academic-refinements.css"),
  "CorCon Institute is not connected to the authenticated academy interface.");
check(loaderSource.includes('"corcon-quantitative-lab.js?v=corcon-quant-lab-20261228"'),
  "CorCon Quantitative Methods Lab is missing from the authenticated loader or its cache version is stale.");
check(loaderSource.includes('"corcon-institute.js?v=connected-research-projects-v2-20270101"'),
  "CorCon Institute is missing from the authenticated loader or its cache version is stale.");
check(departmentSource.includes("pnra_corcon_institute_v1") &&
  departmentSource.includes("data.corcon_institute"),
  "Academy workspace backup/restore does not include CorCon Institute project records.");

const newLessonIds = [
  "preregistration-registered-reports",
  "reproducible-workflows-open-materials",
  "measurement-invariance-fair-assessment",
  "missing-data-mechanisms-responsible-analysis",
  "bayesian-evidence-updating",
  "publication-bias-evidence-synthesis"
];

const researchVideoResourceUrls = [
  "https://www.mixedmethods.org/videos.html",
  "https://guides.ucf.edu/c.php?g=78295&p=512254",
  "https://edge.sagepub.com/remler3e/student-resources-0/chapter-15/author-videos",
  "https://online.umich.edu/courses/fitting-statistical-models-to-data-with-python/",
  "https://dag.compbio.dundee.ac.uk/training_statistics_lectures.html",
  "https://www.stata.com/links/video-tutorials/",
  "https://plp.psu.edu/resource/what-is-prevention-science/",
  "https://epibiostat.ucsf.edu/implementation-science-mini-introductory-course",
  "https://plp.psu.edu/resource/the-process-of-prevention/",
  "https://preventioncentre.org.au/resources/developing-a-prevention-systems-change-framework/"
];
for (const url of researchVideoResourceUrls) {
  check(curriculumSource.includes(url),
    "Research-level lesson resource shelf is missing a curated university or prevention-science video collection: " + url);
}
check(loaderSource.includes("curriculum.js?v=corcon-research-video-resource-shelf-20261229"),
  "Research-level video resource shelf cache version is stale.");

if (integrityCourse) {
  const integrityLessons = integrityCourse.modules.flatMap(module => module.lessons);
  check(integrityLessons.length === 6, "Research Integrity course should contain six lessons.");
  for (const lesson of integrityLessons) {
    const label = integrityCourse.title + " / " + lesson.title;
    check(Array.isArray(lesson.objectives) && lesson.objectives.length >= 3, "Insufficient objectives: " + label);
    check(Array.isArray(lesson.vocabulary) && lesson.vocabulary.length >= 4, "Insufficient lesson vocabulary: " + label);
    check(Boolean(lesson.content?.introduction), "Missing introduction: " + label);
    check(Array.isArray(lesson.content?.sections) && lesson.content.sections.length >= 3, "Insufficient instructional sections: " + label);
    check(Boolean(lesson.content?.example), "Missing applied example: " + label);
    check(Array.isArray(lesson.content?.keyTakeaways) && lesson.content.keyTakeaways.length >= 3, "Insufficient takeaways: " + label);
    check(Boolean(lesson.content?.question?.prompt && lesson.content.question.explanation), "Missing knowledge check or explanation: " + label);
    check(Number.isInteger(lesson.content?.question?.answer) &&
      lesson.content.question.answer >= 0 &&
      lesson.content.question.answer < (lesson.content.question.options || []).length,
      "Invalid lesson knowledge-check answer: " + label);
  }
}

for (const id of newLessonIds) {
  check(lessons.some(lesson => lesson.id === id), "Missing curriculum lesson: " + id + ".");
  check(Array.isArray(banks[id]) && banks[id].length >= 4, "Missing dedicated assessment bank for " + id + ".");
  check(quizSource.includes('"' + id + '": ['), "Assessment bank is not explicitly authored for " + id + ".");
}

let questionCount = 0;
for (const [lessonId, questions] of Object.entries(banks)) {
  for (const question of Array.isArray(questions) ? questions : []) {
    questionCount++;
    const label = lessonId + " / " + (question.question || "(unnamed question)");
    check(Boolean(question.question), "Question prompt is missing: " + label + ".");
    check(Array.isArray(question.answers) && question.answers.length === 4, "Question must have four answer options: " + label + ".");
    check(new Set(question.answers || []).size === 4, "Question has duplicate answer options: " + label + ".");
    check(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < (question.answers || []).length,
      "Question has an invalid correct-answer index: " + label + ".");
    check(Boolean(question.explanation), "Question has no explanation: " + label + ".");
  }
}
check(questionCount >= 323, "Expected at least 323 accessible assessment questions; found " + questionCount + ".");

check(lessonExperienceSource.includes("function addLessonJourney") &&
  lessonExperienceSource.includes("Course lesson navigation") &&
  lessonExperienceSource.includes("Previous lesson") &&
  lessonExperienceSource.includes("Next lesson") &&
  lessonExperienceSource.includes("curriculum.openCourse(current.courseId)"),
  "Course-sequence lesson navigation is incomplete.");

for (const key of [
  "research_projects", "research_designs", "research_evidence", "research_journal",
  "research_milestones", "research_data_analyses", "scholarly_resources",
  "research_symposium_submissions"
]) {
  check(departmentSource.includes('load("' + key + '"'),
    "Research workspace backup omits the " + key + " collection.");
}
check(departmentSource.includes("corcon-research-workspace-backup.json"),
  "Research Studio JSON backup action is missing.");
check(departmentSource.includes("Export portfolio as Markdown") &&
  departmentSource.includes("corcon-academic-portfolio.md"),
  "Academic Portfolio Markdown export is missing.");
check(departmentSource.includes("Export portfolio data as JSON") &&
  departmentSource.includes("corcon-academic-portfolio-data.json"),
  "Academic Portfolio JSON export is missing.");

check(teacherSource.includes("corcon-export-gradebook") &&
  teacherSource.includes("corcon-gradebook-export-status") &&
  teacherSource.includes("text/csv;charset=utf-8"),
  "Teacher gradebook CSV export is missing.");
const csvHandlerStart = teacherSource.indexOf('exportGradebook.addEventListener("click"');
const csvHandlerEnd = teacherSource.indexOf('gradebookTarget.querySelectorAll("[data-grade-form]")', csvHandlerStart);
const csvHandler = csvHandlerStart >= 0 && csvHandlerEnd > csvHandlerStart
  ? teacherSource.slice(csvHandlerStart, csvHandlerEnd)
  : "";
check(Boolean(csvHandler) && !csvHandler.includes("response_text"),
  "Gradebook CSV export must not include private written-response text.");
check(csvHandler.includes("spreadsheet-formula-injection") &&
  csvHandler.includes(String.raw`[=+\-@]`) &&
  csvHandler.includes(`?"'"+text:text`),
  "Gradebook CSV export must neutralize spreadsheet formula-like cells.");


for (const template of [
  "critical-reading", "research-proposal", "data-analysis",
  "case-synthesis", "literature-review", "seminar"
]) {
  check(teacherSource.includes('"' + template + '"'),
    "Teacher assignment template is missing: " + template + ".");
}
check(teacherSource.includes("EVALUATION RUBRIC") &&
  teacherSource.includes("combinedInstructions") &&
  teacherSource.includes("10,000 characters"),
  "Teacher assignment rubrics must be included in the published instructions within the existing field limit.");
for (const sourceType of [
  "Journal article", "Book", "Chapter in an edited book", "Webpage",
  "Report", "Research dataset", "Conference paper or presentation"
]) {
  check(departmentSource.includes(sourceType),
    "APA 7 reference builder is missing source type: " + sourceType + ".");
}
check(departmentSource.includes("ClipboardItem") &&
  departmentSource.includes("text/html") &&
  departmentSource.includes("text/plain") &&
  departmentSource.includes("Formatted reference preview"),
  "APA 7 citation preview and rich-text/plain-text copying are incomplete.");

for (const [filename, marker] of [
  ["curriculum.js", "corcon-research-video-resource-shelf-20261229"],
  ["lesson-experience.js", "course-overview-navigation-20261228"],
  ["lesson-quizzes.js", "research-integrity-assessments-20261227"],
  ["vocabulary-expanded.js", "corcon-research-glossary-20261228"],
  ["academy-departments.js", "vertical-wordmark-20261229"],
  ["dashboard.js", "learning-overview-course-cards-20261229"],
  ["teacher-classrooms.js", "corcon-rubric-assignment-templates-20261228"],
  ["vocabulary-explorer.js", "corcon-index-search-20261228"],
  ["teacher-classrooms.js", "corcon-rubric-assignment-templates-20261228"],
  ["classroom-assessments.js", "academy-answer-value-match2-20261228"],
  ["corcon-institute.js", "corcon-institute-export-backup-20261228"],
  ["corcon-research-assessments.js", "research-applied-question-banks-20261229"],
  ["corcon-quantitative-lab.js", "corcon-quant-lab-20261228"]
]) {
  check(loaderSource.includes(marker), "Authenticated loader cache version is stale for " + filename + ".");
}

if (errors.length) {
  errors.forEach(error => console.error("[academic-experience] FAIL: " + error));
  process.exitCode = 1;
} else {
  console.log("[academic-experience] " + courses.length + " courses, " +
    courses.reduce((sum, course) => sum + course.modules.length, 0) + " modules, " +
    lessons.length + " lessons validated.");
  console.log("[academic-experience] " + terms.length + " unique vocabulary terms across " +
    (vocabulary?.getCategories?.().length || 0) + " categories validated.");
  console.log("[academic-experience] " + questionCount + " question records and all six new dedicated lesson banks validated.");
  console.log("[academic-experience] Research workspaces, practice banks, APA tools, teacher templates, accessibility options, portfolio formats, data backup, and cache versions validated.");
  console.log("[academic-experience] All academic experience checks passed.");
}
