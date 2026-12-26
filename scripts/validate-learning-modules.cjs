"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const errors = [];
const fail = message => errors.push(message);

const window = {};
const document = {
  readyState: "loading",
  addEventListener() {},
  getElementById() { return null; },
  createElement() { return { style: {}, appendChild() {} }; },
  head: { appendChild() {} }
};
const sandbox = {
  window, document,
  console: { info() {}, warn() {}, error() {} }
};

try {
  vm.runInNewContext(read("lesson-video-catalog.js"), sandbox, {
    filename: "lesson-video-catalog.js", timeout: 5000
  });
  vm.runInNewContext(read("lesson-quizzes.js"), sandbox, {
    filename: "lesson-quizzes.js", timeout: 5000
  });
} catch (error) {
  console.error("[learning-modules-audit] Module loading failed:", error);
  process.exit(1);
}

const library = window.PNRA_UNIQUE_VIDEO_LIBRARY || {};
const videoCount = Object.values(library).reduce((sum, items) => sum + items.length, 0);
if (videoCount < 200) fail("Expected at least 200 distinct videos; found " + videoCount + ".");
if (Object.keys(library).length < 35) fail("Expected at least 35 lesson collections.");

const ids = Object.values(library).flat().map(item => item.videoId);
if (new Set(ids).size !== ids.length) fail("Learning Library source contains duplicate video IDs.");

const banks = window.AcademyLessonQuizzes?.getQuestionBanks?.() || {};
const questionCount = Object.values(banks).reduce((sum, bank) => sum + bank.length, 0);
if (questionCount < 100) fail("Expected at least 100 lesson quiz questions; found " + questionCount + ".");

for (const [lessonId, bank] of Object.entries(banks)) {
  if (!Array.isArray(bank) || !bank.length) fail("Empty question bank: " + lessonId);
  for (const [index, item] of bank.entries()) {
    if (!item.question || !Array.isArray(item.answers) || item.answers.length < 2 ||
        !Number.isInteger(item.correct) || item.correct < 0 || item.correct >= item.answers.length ||
        !item.explanation) {
      fail("Malformed exam question: " + lessonId + " #" + index);
    }
  }
}

const html = read("index.html");
for (const [script, mount] of [
  ["learning-library.js", "learning-library-app"],
  ["examination-center.js", "examination-center-app"]
]) {
  if (!html.includes('src="' + script + '"')) fail("index.html does not load " + script);
  if (!html.includes('id="' + mount + '"')) fail("index.html is missing mount " + mount);
  if (!read(script).includes("window.Academy")) fail(script + " does not expose a public module API.");
}

console.log("[learning-modules-audit] Videos:", videoCount);
console.log("[learning-modules-audit] Lesson quiz questions:", questionCount);
console.log("[learning-modules-audit] Lesson video collections:", Object.keys(library).length);

if (errors.length) {
  errors.forEach(message => console.error("[learning-modules-audit] ERROR:", message));
  process.exit(1);
}
console.log("[learning-modules-audit] All checks passed.");
