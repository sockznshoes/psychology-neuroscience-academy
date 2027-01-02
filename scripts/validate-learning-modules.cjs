"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = process.cwd();
const errors = [];
const warnings = [];
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const exists = file => fs.existsSync(path.join(root, file));
const check = (condition, message) => { if (!condition) errors.push(message); };

const html = read("index.html");
const loader = read("supabase-auth.js");
const curriculumSource = read("curriculum.js");
const videoCatalog = read("lesson-video-catalog.js");
const videoCheckpointSource = read("lesson-video-checkpoints.js");
const videoExpandedCheckpointSource = read("lesson-video-checkpoints-expanded.js");
const videoEngineSource = read("lesson-videos.js");
const quizSource = read("lesson-quizzes.js");
const flashcardSource = read("lesson-flashcards.js");
const experienceSource = read("lesson-experience.js");
const assessmentSource = read("classroom-assessments.js");
const progressSyncSource = read("learner-progress-sync.js");
const departmentsSource = read("academy-departments.js");
const teacherClassroomsSource = read("teacher-classrooms.js");
const dashboardSource = read("dashboard.js");
const learningIntelligenceSource = read("corcon-learning-intelligence.js");
const rolePortalSource = read("role-portal-enhancements.js");
const navigationSource = read("corcon-navigation-experience.js");
const applicationSource = read("script.js");
const classroomSource = read("classroom-learning.js");
const librarySource = read("learning-library.js");
const examSource = read("examination-center.js");

function localAssetPath(raw) {
  const value = raw.split(/[?#]/, 1)[0].trim();
  if (!value || /^(?:https?:)?\/\//i.test(value) || value.startsWith("data:") || value.startsWith("#")) return null;
  return value.replace(/^\.\//, "");
}

const htmlScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
const loaderScripts = [...loader.matchAll(/^\s*"([^"]+\.js(?:\?[^"]*)?)",?\s*$/gm)].map(match => match[1]);
const htmlStyles = [...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["']/gi)].map(match => match[1]);
const localScripts = [...new Set([...htmlScripts, ...loaderScripts].map(localAssetPath).filter(Boolean))];
const localStyles = [...new Set(htmlStyles.map(localAssetPath).filter(Boolean))];

for (const file of localScripts) check(exists(file), "Referenced JavaScript file is missing: " + file);
for (const file of localStyles) check(exists(file), "Referenced stylesheet is missing: " + file);

const curriculumRef = loader.match(/curriculum\.js\?v=([^"]+)/);
check(Boolean(curriculumRef), "Curriculum loader must use a versioned cache-busting reference.");
check(loader.includes('"classroom-assessments.js'), "Shared classroom assessment engine is not loaded.");
check(loader.includes('"classroom-learning.js'), "Classroom learning engine is not loaded.");
check(loader.includes('"learner-progress-sync.js'), "Account-linked learner progress sync is not loaded.");
check(loader.includes('"academy-departments.js'), "Academic department suite is not loaded.");
check(loader.includes('"examination-center.js'), "Independent learner Examination Center is not loaded.");
check(loader.includes('"learning-library.js'), "Academic Learning Library is not loaded.");
check(classroomSource.includes("CorConAssessmentUI"), "Classroom learning is not integrated with the shared assessment UI.");
check(assessmentSource.includes("async function renderStudent"), "Student assessment experience is missing.");
check(assessmentSource.includes("correct_answer"), "Assessment review does not expose the teacher answer-key workflow.");
check(loader.includes('.eq("student_id",activeUser.id)') && loader.includes("submissionError") && loader.includes("Your existing work has not been changed"), "Student assignment lookup must explicitly scope submissions to the signed-in student and handle lookup failures safely.");
check(classroomSource.includes('.eq("student_id",account().getUser().id)'), "Student assignment history query must explicitly filter to the signed-in student.");
check(classroomSource.includes("Published lessons could not be loaded.") && classroomSource.includes("lr.error.message"), "Student lesson loading must report database errors instead of presenting an empty classroom.");
check(librarySource.includes("window.AcademyLearningLibrary"), "Learning Library public API is missing.");
check(examSource.includes("window.AcademyExaminationCenter"), "Examination Center public API is missing.");
check(examSource.includes("getQuestionInsights") && examSource.includes("Practice missed topics") && examSource.includes("questionResults"), "Adaptive practice and question-level learning insights are incomplete.");
check(examSource.includes("pnra-exam-course") && examSource.includes("pnra-exam-difficulty"), "Examination Center course and academic-level filters are missing.");
check(dashboardSource.includes("renderLearningOverview") && dashboardSource.includes("getProgress") && dashboardSource.includes("getCourseProgress") && dashboardSource.includes("corcon:exam-completed") && dashboardSource.includes("corcon:lesson-quiz-completed"), "Learner dashboard is missing live course progress and assessment refresh events.");
check(learningIntelligenceSource.includes("function makeLocalPlan") && learningIntelligenceSource.includes("questionResults") && learningIntelligenceSource.includes("recommendations") && learningIntelligenceSource.includes("function generateAiPlan") && html.includes('id="learning-intelligence-app"') && rolePortalSource.includes('["learning-intelligence", "AI Learning Coach", "AI"]'), "Assessment-driven Learning Coach must have a dedicated independent-learner destination and its own recommendation engine.");
check(html.includes('<a href="#statistics">Statistics Laboratory</a>') && html.includes('<section id="statistics"') && html.includes('id="statistics-app"') && !navigationSource.includes('"statistics":"research"') && !applicationSource.includes('"statistics":"research"') && !navigationSource.includes('root:"statistics-app"') && navigationSource.includes('research:["corcon-institute","academic-library","statistics"]'), "Statistics Laboratory must open its own route and remain connected from Research Laboratory.");
check(quizSource.includes("getQuestionBanks: getAllQuestionBanks"), "Lesson question-bank API is missing.");
check(flashcardSource.includes("buildSupplementalCards"), "Curriculum-linked vocabulary flashcard generation is missing.");
check(experienceSource.includes("AcademyLessonApplications.render(lessonId)"), "Lesson application activities are not connected to the lesson experience.");

check(["forensic-foundations-law","eyewitness-memory-identification","investigative-interviewing-confessions","forensic-assessment-expert-evidence","risk-assessment-rehabilitation","victimology-prevention-ethics"].every(id => videoEngineSource.includes('"' + id + '"')),
  "The Forensic Psychology external resource collection is incomplete.");
check(["attribution-and-social-judgment","biological-and-environmental-personality","anxiety-and-mood-science","trauma-and-psychosis-research","clinical-interview-ethics","evidence-based-treatment-prevention"].every(id => videoEngineSource.includes('"' + id + '"')),
  "One or more additional academic resource collections are missing.");
check(["HzevRHUEnVI","VIqUPJ_LCrs","Vko17una2Zw","pCceO_D4AlY","qYvXk_bqlBk","fgrudMmqVwQ"].every(id => videoCatalog.includes('"' + id + '"') && videoExpandedCheckpointSource.includes('"' + id + '"')),
  "New curated social, personality, or clinical videos are missing their catalogue or checkpoint entries.");
check(videoEngineSource.includes('type: "External course resource"') && videoEngineSource.includes('video.type === "External course resource"'),
  "External forensic resources are not clearly identified in the lesson video library.");


for (const file of localScripts) {
  if (!file.endsWith(".js") || !exists(file)) continue;
  try { new vm.Script(read(file), { filename: file }); }
  catch (error) { errors.push("JavaScript syntax error in " + file + ": " + error.message); }
}

const curriculumWindow = {};
try {
  vm.runInNewContext(curriculumSource, {
    window: curriculumWindow,
    document: { addEventListener() {} },
    console
  }, { filename: "curriculum.js", timeout: 5000 });
} catch (error) {
  errors.push("Curriculum module could not initialize: " + error.message);
}

const api = curriculumWindow.CurriculumModule;
check(curriculumSource.includes("getProgressSnapshot") && curriculumSource.includes("importProgress"), "Curriculum progress sync API is missing.");
check(progressSyncSource.includes("corcon_learner_progress") && progressSyncSource.includes("corcon_learner_notes"), "Account progress sync does not separate teacher-visible progress from private notes.");
check(progressSyncSource.includes("isIndividualLearner") && progressSyncSource.includes("corcon:progress-changed"), "Account progress sync is not scoped to independent learners and progress events.");
check(departmentsSource.includes("function renderPortfolio()") && departmentsSource.includes("portfolio_entries"), "Academic Portfolio Studio is incomplete.");
check(departmentsSource.includes("function renderStatistics()") && departmentsSource.includes("95% confidence interval for the mean") && departmentsSource.includes("Pearson correlation") && departmentsSource.includes("Cohen's d"), "Statistics Laboratory must include descriptive statistics, a sample-mean confidence interval, correlation, and effect-size tools.");
check(["Research Data Lab","Scholarly Resource Shelf","Research Symposium"].every(label => departmentsSource.includes(label)), "Research Studio is missing its data lab, scholarly resource shelf, or symposium workspace.");
check(["research_data_analyses","scholarly_resources","research_symposium_submissions"].every(key => departmentsSource.includes(key)), "New Research Studio records are not included in workspace persistence and backup workflows.");
check(teacherClassroomsSource.includes("profileMap.get(member.student_id)") && teacherClassroomsSource.includes("renderFollowUpOpportunities(members,lessons,lessonProgress,published,submissions,profileMap)"), "Teacher follow-up analytics should use authorized student display names rather than truncated account IDs.");
check(departmentsSource.includes("corcon:progress-cleared") && loader.includes("user_app_data"), "Workspace clearing is not coordinated with account synchronization.");
check(teacherClassroomsSource.includes("corcon_learner_progress") && teacherClassroomsSource.includes("Independent curriculum"), "Teacher student analytics do not include synced curriculum completion.");
check(html.includes('href="#portfolio"') && html.includes('id="portfolio-app"'), "Academic Portfolio navigation or page mount is missing.");
check(Boolean(api && typeof api.getCourses === "function" && typeof api.getAllLessons === "function"),
  "Curriculum public API is incomplete.");

if (api && typeof api.getCourses === "function") {
  const courses = api.getCourses();
  const lessons = api.getAllLessons();
  const courseIds = courses.map(course => course.id);
  const lessonIds = lessons.map(lesson => lesson.id);
  const moduleIds = courses.flatMap(course => course.modules.map(module => module.id));
  const duplicates = values => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];

  check(courses.length >= 8, "Expected at least eight structured courses; found " + courses.length + ".");
  check(lessons.length >= 58, "Expected at least 58 structured lessons; found " + lessons.length + ".");
  check(duplicates(courseIds).length === 0, "Duplicate course IDs: " + duplicates(courseIds).join(", "));
  check(duplicates(moduleIds).length === 0, "Duplicate module IDs: " + duplicates(moduleIds).join(", "));
  check(duplicates(lessonIds).length === 0, "Duplicate lesson IDs: " + duplicates(lessonIds).join(", "));

  for (const course of courses) {
    check(course.status === "Available", "Course is not fully structured: " + course.title);
    check(course.modules.length > 0, "Course has no modules: " + course.title);
    for (const module of course.modules) {
      check(module.lessons.length > 0, "Module has no lessons: " + module.title);
      for (const lesson of module.lessons) {
        const label = course.title + " / " + module.title + " / " + lesson.title;
        check(Array.isArray(lesson.objectives) && lesson.objectives.length >= 2, "Insufficient learning objectives: " + label);
        check(Array.isArray(lesson.vocabulary) && lesson.vocabulary.length >= 2, "Insufficient vocabulary: " + label);
        check(Boolean(lesson.content && lesson.content.introduction), "Missing lesson introduction: " + label);
        check(Array.isArray(lesson.content?.sections) && lesson.content.sections.length >= 2, "Insufficient instructional sections: " + label);
        check(Boolean(lesson.content?.example), "Missing applied example: " + label);
        check(Array.isArray(lesson.content?.keyTakeaways) && lesson.content.keyTakeaways.length >= 2, "Missing key takeaways: " + label);
        const question = lesson.content?.question;
        check(Boolean(question && question.prompt && Array.isArray(question.options) && question.options.length >= 2),
          "Missing structured knowledge check: " + label);
        if (question && Array.isArray(question.options)) {
          check(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length,
            "Invalid knowledge-check answer index: " + label);
          check(Boolean(question.explanation), "Missing knowledge-check explanation: " + label);
        }
      }
    }
  }

  console.log("[corcon-quality] " + courses.length + " structured courses.");
  console.log("[corcon-quality] " + courses.reduce((sum, course) => sum + course.modules.length, 0) + " modules.");
  console.log("[corcon-quality] " + lessons.length + " lessons passed structural checks.");
}

const videoIds = [...videoCatalog.matchAll(/"videoId"\s*:\s*"([^"]+)"/g)].map(match => match[1]);
check(videoIds.length >= 200, "Expected at least 200 video records; found " + videoIds.length + ".");
check(new Set(videoIds).size === videoIds.length, "Duplicate video IDs detected in the video catalogue.");

check(["h6HLDV0T5Q8","UGxGDdQnC1Y","sUrV6oZ3zsk","wuhJ-GkRRQc","7P0iP2Zm6a4","mUELAiHbCxc"].every(id => videoCatalog.includes('"videoId":"' + id + '"')),
  "The curated Social Psychology, Personality Psychology, and Clinical Psychology video expansion is incomplete.");
check(["social-schemas-impression-formation","groups-and-social-identity","personality-measurement-assessment","clinical-foundations","stereotypes-prejudice-intergroup-relations","major-personality-theories"].every(id => videoCatalog.includes('"' + id + '"')),
  "A new curated video is not assigned to its intended curriculum lesson.");
check(["h6HLDV0T5Q8","UGxGDdQnC1Y","sUrV6oZ3zsk","wuhJ-GkRRQc","7P0iP2Zm6a4","mUELAiHbCxc"].every(id => videoCheckpointSource.includes('"' + id + '"')),
  "A newly curated video is missing its checkpoint bank.");
check(["social-thinking-04","social-influence-04","personality-measure-04","clinical-foundations-04","social-prejudice-02","personality-theory-04"].every(id => videoCheckpointSource.includes('"' + id + '"')),
  "A new video checkpoint bank is missing its written-response checkpoint.");

check(!experienceSource.includes("lesson-tab-placeholder"), "Temporary lesson tab placeholder remains.");
check(!experienceSource.includes("Applied learning activities",) || experienceSource.includes("AcademyLessonApplications.render(lessonId)"),
  "Lesson Apply tab appears to contain an unconnected placeholder.");

const migrationFiles = fs.existsSync(path.join(root, "supabase/migrations"))
  ? fs.readdirSync(path.join(root, "supabase/migrations")).filter(file => file.endsWith(".sql")).sort()
  : [];
check(migrationFiles.length >= 8, "Expected the eight foundational Supabase migrations; found " + migrationFiles.length + ".");
check(migrationFiles.some(file => file.includes("shared_assessment_system")), "Shared assessment database migration is missing.");
check(migrationFiles.some(file => file.includes("learner_progress_sync")), "Account-linked learner progress migration is missing.");
check(migrationFiles.some(file => file.includes("202612270014_corcon_assessment_answer_release_guard")), "Assessment answer-release security migration 014 is missing.");
check(migrationFiles.some(file => file.includes("202612270015_corcon_nonempty_assignment_submission")), "Assignment submission validation migration 015 is missing.");
check(migrationFiles.some(file => file.includes("202612270016_corcon_assessment_attempt_concurrency_and_expiry")), "Assessment attempt concurrency and expiry migration 016 is missing.");

const migrationSource = file => {
  const fullPath = path.join(root, "supabase/migrations", file);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
};
const migration009 = migrationSource("202612260009_corcon_learner_progress_sync.sql");
const migration010 = migrationSource("202612270010_corcon_student_lesson_progress.sql");
const migration011 = migrationSource("202612270011_corcon_structured_classroom_lessons.sql");
const migration012 = migrationSource("202612270012_corcon_student_assessment_review.sql");
const migration013 = migrationSource("202612270013_corcon_teacher_lesson_analytics.sql");
const migration014 = migrationSource("202612270014_corcon_assessment_answer_release_guard.sql");
const migration015 = migrationSource("202612270015_corcon_nonempty_assignment_submission.sql");
const migration016 = migrationSource("202612270016_corcon_assessment_attempt_concurrency_and_expiry.sql");

check(migration009.includes("corcon_learner_notes") && migration009.includes("user_id = auth.uid()"),
  "Migration 009 must preserve owner-only private learner notes.");
check(migration010.includes("student_id=auth.uid()") && migration010.includes("corcon_student_lesson_progress"),
  "Migration 010 must scope student lesson progress to its owner.");
check(migration011.includes("corcon_student_lesson_responses") && migration011.includes("student_id=auth.uid()"),
  "Migration 011 must keep written comprehension responses private to the student.");
check(migration012.includes("t.student_id=auth.uid()") && migration012.includes("t.status in ('submitted','graded')"),
  "Migration 012 must restrict review to the student's own submitted or graded attempt.");
check(migration013.includes("corcon_rls_teacher_can_view_student") && migration013.includes("classroom_id"),
  "Migration 013 must scope teacher lesson analytics to enrolled students and their classroom.");
check(migration014.includes("case when reveal_answers then q.correct_answer else null end") &&
  migration014.includes("case when reveal_answers then q.explanation else '' end"),
  "Migration 014 must gate both answer keys and explanations on the teacher's release setting.");
check(migration015.includes("btrim(coalesce(p_response_text, ''))") &&
  migration015.includes("Write a response before submitting your assignment."),
  "Migration 015 must reject whitespace-only assignment submissions at the RPC boundary.");
check(migration016.includes("pg_advisory_xact_lock") &&
  migration016.includes("manual_grading_pending=exists") &&
  migration016.includes("q.question_type in ('short_response','essay')"),
  "Migration 016 must serialize attempt starts and preserve pending manual grading for expired attempts.");


if (errors.length) {
  errors.forEach(message => console.error("[corcon-quality] FAIL: " + message));
  process.exitCode = 1;
} else {
  console.log("[corcon-quality] " + localScripts.length + " local JavaScript references checked.");
  console.log("[corcon-quality] " + localStyles.length + " local stylesheet references checked.");
  console.log("[corcon-quality] " + videoIds.length + " video records checked.");
  console.log("[corcon-quality] " + migrationFiles.length + " Supabase migrations found.");
  console.log("[corcon-quality] All automated structural checks passed.");
}
