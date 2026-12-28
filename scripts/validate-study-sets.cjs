"use strict";

const fs = require("node:fs");
const vm = require("node:vm");

const read = file => fs.readFileSync(file, "utf8");
const flashcardSource = read("lesson-flashcards.js");
const loaderSource = read("supabase-auth.js");
const errors = [];
let readyHandlers = [];

const curriculumRoot = {
  querySelectorAll: () => [],
  appendChild: () => {},
  addEventListener: () => {}
};

const document = {
  readyState: "loading",
  addEventListener(type, callback) {
    if (type === "DOMContentLoaded" || type === "corcon:academy-ready") {
      readyHandlers.push(callback);
    }
  },
  getElementById(id) {
    if (id === "curriculum") return curriculumRoot;
    return null;
  },
  createElement(tagName) {
    return {
      tagName,
      children: [],
      style: {},
      classList: { add() {}, remove() {}, toggle() {} },
      appendChild(child) { this.children.push(child); },
      append(...children) { this.children.push(...children); },
      addEventListener() {},
      setAttribute() {},
      querySelectorAll: () => [],
      replaceChildren(...children) { this.children = children; }
    };
  },
  querySelectorAll: () => [],
  head: { appendChild() {} },
  body: { querySelectorAll: () => [] }
};

const sandbox = {
  console: {
    info() {},
    warn() {},
    error() {},
    log() {}
  },
  document,
  localStorage: {
    getItem() { return null; },
    setItem() {},
    removeItem() {}
  },
  MutationObserver: class {
    observe() {}
    disconnect() {}
  },
  requestAnimationFrame(callback) { callback(); }
};
sandbox.window = sandbox;
vm.createContext(sandbox);

function loadModule(path, runReady = false) {
  readyHandlers = [];
  vm.runInContext(read(path), sandbox, { filename: path });
  if (runReady) readyHandlers.forEach(callback => callback());
}

loadModule("curriculum.js");
loadModule("vocabulary.js");
loadModule("vocabulary-expanded.js");
loadModule("lesson-flashcards.js", true);
loadModule("lesson-quizzes.js", true);

const lessons = sandbox.CurriculumModule?.getAllLessons?.() || [];
const terms = sandbox.AcademyVocabulary?.getTerms?.() || [];
const flashcards = sandbox.AcademyLessonFlashcards;
const quizzes = sandbox.AcademyLessonQuizzes;

const courses = sandbox.CurriculumModule?.getCourses?.() || [];
if (courses.some(course => !Array.isArray(course.modules) || course.modules.length === 0)) {
  errors.push("A course in the active catalogue has no structured modules.");
}
if (lessons.length < 40) {
  errors.push("Expected at least 40 lessons; found " + lessons.length + ".");
}
if (terms.length < 200) {
  errors.push("Expected at least 200 vocabulary terms; found " + terms.length + ".");
}
if (!flashcards || !quizzes) {
  errors.push("Flashcard or quiz module did not initialize in the test environment.");
}

if (!flashcardSource.includes('card.setAttribute("aria-pressed", String(flipped))')) {
  errors.push("Lesson flashcard must expose its flipped state through aria-pressed.");
}
if (!flashcardSource.includes('event.key === "Enter" || event.key === " "')) {
  errors.push("Lesson flashcards must support keyboard activation with Enter and Space.");
}
if (!flashcardSource.includes(".lesson-flashcard:focus-visible") ||
    !flashcardSource.includes("outline: 3px solid #a9824c")) {
  errors.push("Lesson flashcards must have a visible keyboard-focus indicator.");
}
if (!flashcardSource.includes('hint.setAttribute("aria-live", "polite")')) {
  errors.push("Lesson flashcard state guidance must be announced politely to assistive technology.");
}
if (!loaderSource.includes("lesson-flashcards.js?v=accessible-toggle-state-20261228")) {
  errors.push("Lesson flashcard loader cache version is stale.");
}

const flashcardCounts = [];
const quizCounts = [];

for (const lesson of lessons) {
  const cards = flashcards?.getCards?.(lesson.id) || [];
  const questions = quizzes?.getQuestionBank?.(lesson.id) || [];

  flashcardCounts.push({ id: lesson.id, count: cards.length });
  quizCounts.push({ id: lesson.id, count: questions.length });

  if (cards.length < 5) {
    errors.push(lesson.id + " has only " + cards.length + " flashcards; expected at least 5.");
  }
  if (questions.length < 3) {
    errors.push(lesson.id + " has only " + questions.length + " expanded quiz questions; expected at least 3.");
  }

  cards.forEach((card, index) => {
    if (!String(card.front || "").trim() || !String(card.back || "").trim()) {
      errors.push(lesson.id + " flashcard " + index + " is missing a front or back.");
    }
  });

  questions.forEach((question, index) => {
    if (!question.question || !Array.isArray(question.answers) ||
        question.answers.length !== 4 ||
        !Number.isInteger(question.correct) ||
        question.correct < 0 || question.correct > 3 ||
        !question.explanation) {
      errors.push(lesson.id + " quiz question " + index + " has an invalid structure.");
    }
  });
}

if (errors.length) {
  errors.forEach(error => console.error("[study-set-audit]", error));
  process.exit(1);
}

const minFlashcards = Math.min(...flashcardCounts.map(item => item.count));
const minQuizQuestions = Math.min(...quizCounts.map(item => item.count));
console.log("[study-set-audit] " + lessons.length + " lessons checked.");
console.log("[study-set-audit] " + terms.length + " vocabulary terms loaded.");
console.log("[study-set-audit] Every lesson has at least 5 flashcards (minimum " + minFlashcards + ").");
console.log("[study-set-audit] Every lesson has at least 3 expanded quiz questions (minimum " + minQuizQuestions + ").");
