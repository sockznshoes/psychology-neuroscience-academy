"use strict";

/*
 * CorCon Research Curriculum Assessment Banks
 * Four lesson-aligned multiple-choice questions per research-level lesson:
 * one authored knowledge check and three section-to-summary retrieval items.
 * The question bank uses actual lesson section headings and instructional text.
 */
(() => {
  const LESSON_IDS = [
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

  const compact = (value, max = 260) => String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
  const hash = value => String(value).split("").reduce((total, character) =>
    (total * 31 + character.charCodeAt(0)) >>> 0, 17);

  function initialize() {
    const curriculum = window.CurriculumModule;
    const quizzes = window.AcademyLessonQuizzes;
    if (!curriculum?.getAllLessons || !quizzes?.registerQuestionBanks) {
      console.warn("[CorCon assessments] Curriculum or quiz extension API is unavailable.");
      return;
    }

    const lessons = curriculum.getAllLessons();
    const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));
    const sectionIndex = [];
    lessons.forEach(lesson => {
      (lesson.content?.sections || []).forEach(section => {
        if (section.title) sectionIndex.push({ title: compact(section.title, 120), lessonId: lesson.id });
      });
    });

    const banks = {};
    for (const lessonId of LESSON_IDS) {
      const lesson = lessonById.get(lessonId);
      if (!lesson) {
        console.warn("[CorCon assessments] Research lesson is missing:", lessonId);
        continue;
      }
      const content = lesson.content || {};
      const sections = Array.isArray(content.sections) ? content.sections : [];
      const bank = [];
      if (content.question?.prompt && Array.isArray(content.question.options) &&
          content.question.options.length === 4) {
        bank.push({
          question: content.question.prompt,
          answers: content.question.options.slice(),
          correct: content.question.answer,
          explanation: content.question.explanation
        });
      }

      sections.slice(0, 3).forEach((section, sectionIndex) => {
        const summary = compact((section.paragraphs || []).join(" "), 245);
        if (!section.title || summary.length < 45) return;
        const candidateTitles = sectionIndex
          ? sectionIndexPool(lessonId, section.title, sectionIndex)
          : sectionIndexPool(lessonId, section.title, sectionIndex);
        if (candidateTitles.length < 3) return;
        bank.push({
          question: "Which lesson-section heading best matches this passage? " + summary,
          answers: [compact(section.title, 120), ...candidateTitles.slice(0, 3)],
          correct: 0,
          explanation: "The passage is drawn from the lesson section titled “" +
            compact(section.title, 120) + "”. The heading identifies the topic being explained."
        });
      });

      if (bank.length === 4) banks[lessonId] = bank;
      else console.warn("[CorCon assessments] Expected four lesson-aligned questions:", lessonId, bank.length);
    }

    function sectionIndexPool(lessonId, correctTitle, offset) {
      const candidates = sectionIndex.filter(item =>
        item.lessonId !== lessonId && item.title.toLowerCase() !== correctTitle.toLowerCase()
      );
      const seed = hash(lessonId + ":" + offset);
      const selected = [];
      for (let i = 0; i < candidates.length && selected.length < 3; i++) {
        const candidate = candidates[(seed + i * 7) % candidates.length];
        if (!selected.some(title => title.toLowerCase() === candidate.title.toLowerCase())) {
          selected.push(candidate.title);
        }
      }
      return selected;
    }

    const registered = quizzes.registerQuestionBanks(banks);
    const totalQuestions = Object.values(banks).reduce((sum, bank) => sum + bank.length, 0);
    window.CorConResearchAssessments = {
      lessonCount: registered,
      questionCount: totalQuestions,
      getQuestionBanks: () => banks
    };
    console.info("[CorCon assessments] Registered " + registered +
      " research lesson banks and " + totalQuestions + " questions.");
  }

  if (window.AcademyLessonQuizzes && window.CurriculumModule) initialize();
  else document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
