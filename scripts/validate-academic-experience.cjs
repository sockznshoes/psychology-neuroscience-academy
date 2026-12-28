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
const quizSource = read("lesson-quizzes.js");
const lessonExperienceSource = read("lesson-experience.js");
const departmentSource = read("academy-departments.js");
const teacherSource = read("teacher-classrooms.js");
const loaderSource = read("supabase-auth.js");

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
  ["lesson-quizzes.js", quizSource]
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
check(courses.length >= 11, "Expected at least 11 structured courses; found " + courses.length + ".");
check(lessons.length >= 76, "Expected at least 76 structured lessons; found " + lessons.length + ".");
check(terms.length >= 305, "Expected at least 305 academic vocabulary terms; found " + terms.length + ".");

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
const newLessonIds = [
  "preregistration-registered-reports",
  "reproducible-workflows-open-materials",
  "measurement-invariance-fair-assessment",
  "missing-data-mechanisms-responsible-analysis",
  "bayesian-evidence-updating",
  "publication-bias-evidence-synthesis"
];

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

for (const [filename, marker] of [
  ["curriculum.js", "course-overview-navigation-20261228"],
  ["lesson-experience.js", "course-overview-navigation-20261228"],
  ["lesson-quizzes.js", "research-integrity-assessments-20261227"],
  ["vocabulary-expanded.js", "research-integrity-vocabulary-20261227"],
  ["academy-departments.js", "research-and-portfolio-exports-20261227"],
  ["teacher-classrooms.js", "formula-safe-gradebook2-20261228"],
  ["classroom-assessments.js", "academy-answer-value-match2-20261228"]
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
  console.log("[academic-experience] Lesson journey, research exports, portfolio formats, teacher CSV privacy, and cache versions validated.");
  console.log("[academic-experience] All academic experience checks passed.");
}
