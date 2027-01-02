"use strict";

const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const read = file => fs.readFileSync(file, "utf8");
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const moduleSource = read("corcon-learning-intelligence.js");
const quizSource = read("lesson-quizzes.js");
const examSource = read("examination-center.js");
const dashboardSource = read("dashboard.js");
const rolePortalSource = read("role-portal-enhancements.js");
const authSource = read("supabase-auth.js");
const htmlSource = read("index.html");
const routeSource = read("script.js");
const cssSource = read("corcon-learning-intelligence.css");
const edgeSource = read("supabase/functions/corcon-learning-intelligence/index.ts");
const configSource = read("supabase/config.toml");

check(moduleSource.includes("function buildSnapshot()"), "The learning coach is missing its assessment aggregation engine.");
check(moduleSource.includes("corcon:exam-completed") && moduleSource.includes("corcon:lesson-quiz-completed"), "The coach is not refreshing after both examination and lesson-quiz completion.");
check(moduleSource.includes('functions.invoke("corcon-learning-intelligence"'), "The coach is not connected to its secure generative-AI endpoint.");
check(moduleSource.includes("missedConcepts") && moduleSource.includes("recentAccuracy"), "The learning analysis is missing concept and recent-performance signals.");
check(moduleSource.includes("does not receive your name, written notes, or selected answers"), "The AI data-use explanation is missing.");
check(moduleSource.includes("not a measure of intelligence, diagnosis, predicted grades"), "The learning coach must avoid fixed ability or diagnostic claims.");
check(quizSource.includes("questionResults") && quizSource.includes("corcon:lesson-quiz-completed"), "Lesson quizzes are not saving the question-level evidence or completion event.");
check(examSource.includes("Build my study plan with The Secretary"), "The Examination Center does not link completed exams to the coach.");
check(quizSource.includes("Open The Secretary"), "Lesson quiz results do not link to the coach.");
check(rolePortalSource.includes('["learning-intelligence", "The Secretary", "✦"]') && htmlSource.includes('id="learning-intelligence-app"') && htmlSource.includes('href="#learning-intelligence"'), "The dedicated AI Learning Coach tab and application mount are missing.");
check(dashboardSource.includes('corcon:lesson-quiz-completed'), "The Learning Overview does not refresh after a lesson quiz.");

check(authSource.includes("corcon-learning-intelligence.js?v=the-secretary-20270102"), "The learning coach module is not loaded with the academy.");
check(htmlSource.includes('id="learning-intelligence-app"') && htmlSource.includes('href="#learning-intelligence"'), "The coach's primary navigation or application mount is missing.");
check(routeSource.includes('"learning-intelligence"'), "The coach's route is missing from the central route registry.");
check(cssSource.includes(".corcon-li-hero") && cssSource.includes("@media(max-width:800px)"), "The Secretary's responsive academic design is missing.");
check(authSource.includes("Re-apply the independent learner portal after its dynamic dashboard has been built") && authSource.includes('activeRole === "student" && activePortal === "individual"'), "The Independent Learner dashboard enhancement must run after dashboard construction.");

const aiSummaryStart = moduleSource.indexOf("  function aiSummary(data)");
const aiRequestStart = moduleSource.indexOf("  async function generateAiPlan()", aiSummaryStart);
const aiSummarySource = aiSummaryStart >= 0 && aiRequestStart > aiSummaryStart
  ? moduleSource.slice(aiSummaryStart, aiRequestStart)
  : "";
check(Boolean(aiSummarySource) &&
  !/\b(user_id|email|display_name|selectedAnswer|correctAnswer|question:|notes:)\b/.test(aiSummarySource),
  "The AI payload must not include account identity, free-text notes, raw questions, or selected answers.");

check(edgeSource.includes("await userClient.auth.getUser()"), "The AI endpoint must independently verify the signed-in session.");
check(edgeSource.includes('.from("user_roles")') && edgeSource.includes('.from("user_learning_profiles")'), "The AI endpoint must verify the Student role and Independent Learner mode.");
check(edgeSource.includes('CORCON_LEARNING_AI_ENABLED') && edgeSource.includes('CORCON_LEARNING_AI_GUARDIAN_PERMISSION_CONFIRMED') && edgeSource.includes('CORCON_LEARNING_AI_DATA_RETENTION_REVIEWED'), "The AI endpoint must remain disabled until adult operator, guardian-permission, and data-retention gates are set.");
check(edgeSource.includes('store: false'), "The AI request must disable provider response storage.");
check(edgeSource.includes("allowedIds.has(String(item.lesson_id))"), "AI recommendations must be restricted to lesson IDs from the learner's actual results.");
check(!/SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SECRET_KEYS/.test(edgeSource), "The AI endpoint must not use a service-role key.");
check(configSource.includes("[functions.corcon-learning-intelligence]") && configSource.includes("verify_jwt = false"), "The AI Edge Function gateway configuration is missing.");

function fakeNode() {
  return {
    children: [],
    dataset: {},
    append(...children) { this.children.push(...children); },
    appendChild(child) { this.children.push(child); return child; },
    replaceChildren(...children) { this.children = children; },
    addEventListener() {},
    setAttribute() {},
    className: "",
    textContent: "",
    disabled: false
  };
}
const root = fakeNode();
const handlers = {};
const lesson = {
  id: "sampling-methods",
  title: "Sampling Methods",
  vocabulary: ["sampling frame", "probability sampling", "representativeness"],
  level: "Research-level"
};
const testWindow = {
  location: { hash: "#learning-intelligence" },
  setTimeout() {},
  addEventListener() {},
  CorConAccount: {
    isIndividualLearner: () => true,
    getSupabase: () => null
  },
  CurriculumModule: {
    getAllLessons: () => [lesson],
    getLesson: () => ({
      lesson,
      course: { title: "Advanced Research Design", department: "Research Methods", level: "Research-level" }
    }),
    getProgress: () => ({ totalLessons: 103, percent: 12 }),
    getCompletedLessons: () => ["sampling-methods"]
  },
  AcademyLessonQuizzes: {
    getHistory: () => ({
      "sampling-methods": [{
        date: "2027-01-01T12:00:00Z",
        score: 1,
        total: 2,
        percentage: 50,
        questionResults: [
          { question: "What is a sampling frame?", correct: false },
          { question: "What is probability sampling?", correct: true }
        ]
      }]
    })
  },
  AcademyExaminationCenter: {
    getHistory: () => [{
      date: "2027-01-02T12:00:00Z",
      questionResults: [
        { lessonId: "sampling-methods", question: "How does a sampling frame define the target population?", correct: false },
        { lessonId: "sampling-methods", question: "Which design uses known selection probabilities?", correct: false }
      ]
    }]
  }
};
const testDocument = {
  addEventListener(name, callback) { handlers[name] = callback; },
  getElementById(id) { return id === "learning-intelligence-app" ? root : null; },
  createElement() { return fakeNode(); }
};
try {
  vm.runInNewContext(moduleSource, {
    window: testWindow,
    document: testDocument,
    console: { info() {}, warn() {}, error() {} },
    Map, Set, Date, Math, Number, String, Array, Object
  }, { filename: "corcon-learning-intelligence.js", timeout: 5000 });
  assert.equal(typeof handlers["corcon:academy-ready"], "function");
  handlers["corcon:academy-ready"]();
  const snapshot = testWindow.CorConLearningIntelligence.getSnapshot();
  const sampling = snapshot.lessons.find(item => item.id === "sampling-methods");
  assert.ok(sampling, "The sampling lesson was not found in the generated snapshot.");
  assert.equal(snapshot.totalResponses, 4);
  assert.equal(sampling.responses, 4);
  assert.equal(sampling.accuracy, 25);
  assert.equal(sampling.status, "priority");
  assert.ok(sampling.missedConcepts.includes("sampling frame"));
  const plan = testWindow.CorConLearningIntelligence.getLocalPlan();
  assert.ok(plan.recommendations.length > 0);
  assert.equal(plan.recommendations[0].lessonId, "sampling-methods");
  console.log("[learning-intelligence] Quiz and exam histories combined into four assessment responses.");
  console.log("[learning-intelligence] Repeated weak concept identified and priority recommendation generated.");
} catch (error) {
  errors.push("Learning Intelligence runtime smoke test failed: " + error.message);
}

if (errors.length) {
  errors.forEach(message => console.error("[learning-intelligence] ERROR: " + message));
  process.exit(1);
}
console.log("[learning-intelligence] Privacy boundaries, secure AI gates, integrations, and adaptive analysis passed.");
