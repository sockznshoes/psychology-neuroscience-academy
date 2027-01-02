"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Examination Center
 * Version: 1.0.0
 *
 * Builds practice examinations from the existing lesson-specific
 * question banks. Attempts and scores persist in this browser.
 */

(() => {
  const ROOT_ID = "examination-center-app";
  const STORAGE_KEY = "pnra_examination_center_history_v1";
  let questions = [];
  let exam = null;

  const $ = (selector, root = document) => root.querySelector(selector);

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = String(value);
    return node;
  }

  function readHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }

  function saveHistory(history) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-100))); }
    catch (error) { console.error("Exam history could not be saved:", error); }
  }

  function collectQuestions() {
    const banks = window.AcademyLessonQuizzes?.getQuestionBanks?.() || {};
    const curriculum = window.CurriculumModule;
    const result = [];
    Object.entries(banks).forEach(([lessonId, bank]) => {
      const record = curriculum?.getLesson?.(lessonId);
      const lesson = record?.lesson;
      const course = record?.course;
      (Array.isArray(bank) ? bank : []).forEach((item, index) => {
        if (!item.question || !Array.isArray(item.answers) ||
            !Number.isInteger(item.correct) || !item.explanation) return;
        result.push({
          id: lessonId + "-" + index,
          lessonId,
          lessonTitle: lesson?.title || lessonId.replace(/-/g, " "),
          courseTitle: course?.title || "General psychology",
          subject: course?.department || "Psychology",
          difficulty: lesson?.difficulty || course?.level || "Intermediate",
          question: item.question,
          answers: item.answers.slice(),
          correct: item.correct,
          explanation: item.explanation
        });
      });
    });
    return result;
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function addStyles() {
    if ($("#pnra-exam-center-styles")) return;
    const style = document.createElement("style");
    style.id = "pnra-exam-center-styles";
    style.textContent = `
      .pnra-exam-intro{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:24px 0}
      .pnra-exam-stat,.pnra-exam-setup,.pnra-exam-question,.pnra-exam-result{padding:18px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface)}
      .pnra-exam-stat strong{display:block;font:600 27px var(--font-heading);color:var(--color-heading)}
      .pnra-exam-stat span{font:11px Arial,sans-serif;color:var(--color-text-secondary)}
      .pnra-exam-setup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:18px 0}
      .pnra-exam-field{display:grid;gap:6px;font:700 11px Arial,sans-serif;color:var(--color-text-secondary)}
      .pnra-exam-field select{min-height:42px;padding:9px;border:1px solid var(--color-border-dark);border-radius:5px;background:#fffdf8;color:var(--color-text)}
      .pnra-exam-primary,.pnra-exam-secondary{padding:10px 16px;border:1px solid var(--color-primary);border-radius:5px;background:var(--color-primary);color:white;font:12px Arial,sans-serif}
      .pnra-exam-secondary{background:transparent;color:var(--color-primary)}
      .pnra-exam-start-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
      .pnra-exam-muted{color:var(--color-text-secondary);font-size:12px}
      .pnra-exam-topline{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:18px 0}
      .pnra-exam-track{height:8px;border-radius:20px;background:var(--color-surface-secondary);overflow:hidden}
      .pnra-exam-track span{display:block;height:100%;background:var(--color-primary);transition:width .2s}
      .pnra-exam-question{margin:18px 0}
      .pnra-exam-question h2{font-size:21px;line-height:1.5}
      .pnra-exam-option{display:flex;align-items:flex-start;gap:10px;margin:9px 0;padding:12px;border:1px solid var(--color-border);border-radius:6px;background:#fffdf8;cursor:pointer}
      .pnra-exam-option:has(input:checked){border-color:var(--color-primary);background:#f4ece5}
      .pnra-exam-option input{margin-top:4px;accent-color:var(--color-primary)}
      .pnra-exam-nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:16px 0}
      .pnra-exam-numbers{display:flex;flex-wrap:wrap;gap:7px;margin:16px 0}
      .pnra-exam-number{width:36px;height:36px;border:1px solid var(--color-border-dark);border-radius:5px;background:var(--color-surface);color:var(--color-text);font:12px Arial,sans-serif}
      .pnra-exam-number.answered{background:#e8eee5;border-color:#82947b}
      .pnra-exam-number.current{outline:2px solid var(--color-primary);outline-offset:2px}
      .pnra-exam-review-item{padding:14px 0;border-bottom:1px solid var(--color-border)}
      .pnra-exam-review-item strong{display:block;margin-bottom:6px}
      .pnra-exam-correct{color:#416b43}.pnra-exam-incorrect{color:#963f36}
      .pnra-exam-history{margin-top:24px}
      .pnra-exam-history-row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--color-border);font-size:12px}
      @media(max-width:700px){.pnra-exam-intro{grid-template-columns:1fr}.pnra-exam-setup{grid-template-columns:1fr}}
    `;
    document.head.appendChild(style);
  }

  function getQuestionInsights() {
    const insights = new Map();
    readHistory().forEach(attempt => {
      (attempt.questionResults || []).forEach(result => {
        if (!result.lessonId) return;
        if (!insights.has(result.lessonId)) {
          insights.set(result.lessonId, {
            lessonId: result.lessonId,
            lessonTitle: result.lessonTitle || result.lessonId,
            courseTitle: result.courseTitle || "Academy",
            attempts: 0,
            correct: 0,
            incorrect: 0,
            lastAttempt: null
          });
        }
        const item = insights.get(result.lessonId);
        item.attempts += 1;
        if (result.correct) item.correct += 1;
        else item.incorrect += 1;
        if (!item.lastAttempt || attempt.date > item.lastAttempt) item.lastAttempt = attempt.date;
      });
    });
    return [...insights.values()]
      .map(item => ({ ...item, accuracy: item.attempts ? Math.round(item.correct / item.attempts * 100) : 0 }))
      .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);
  }

  function renderHome() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    root.replaceChildren();
    const history = readHistory();
    const best = history.length ? Math.max(...history.map(item => item.percent)) : null;
    const stats = el("div", "pnra-exam-intro");
    [
      [questions.length, "Available lesson questions"],
      [history.length, "Completed practice exams"],
      [best === null ? "—" : best + "%", "Best exam score"]
    ].forEach(([value, label]) => {
      const card = el("div", "pnra-exam-stat");
      card.append(el("strong", "", value), el("span", "", label));
      stats.appendChild(card);
    });

    const reviewPanel = el("section", "pnra-exam-history");
    reviewPanel.append(el("h2", "", "Learning insights"));
    const insights = getQuestionInsights().filter(item => item.incorrect > 0);
    if (!insights.length) {
      reviewPanel.append(el("p", "pnra-exam-muted", "Complete a practice exam to build question-level learning insights and personalized review recommendations."));
    } else {
      reviewPanel.append(el("p", "pnra-exam-muted", "These are topics to revisit based on your previous examination answers. They are practice signals, not fixed ability labels."));
      insights.slice(0, 4).forEach(item => {
        const row = el("div", "pnra-exam-history-row");
        row.append(
          el("span", "", item.courseTitle + " · " + item.lessonTitle),
          el("strong", "", item.accuracy + "% · " + item.incorrect + " to review")
        );
        reviewPanel.appendChild(row);
      });
    }

    const setup = el("div", "pnra-exam-setup");
    const subjectLabel = el("label", "pnra-exam-field");
    subjectLabel.appendChild(el("span", "", "Subject"));
    const subject = document.createElement("select");
    subject.id = "pnra-exam-subject";
    const subjects = [...new Set(questions.map(item => item.subject))].sort();
    [["all", "All subjects"], ...subjects.map(item => [item, item])].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      subject.appendChild(option);
    });
    subjectLabel.appendChild(subject);

    const courseLabel = el("label", "pnra-exam-field");
    courseLabel.appendChild(el("span", "", "Course"));
    const courseSelect = document.createElement("select");
    courseSelect.id = "pnra-exam-course";
    const courseNames = [...new Set(questions.map(item => item.courseTitle))].sort();
    [["all", "All courses"], ...courseNames.map(item => [item, item])].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      courseSelect.appendChild(option);
    });
    courseLabel.appendChild(courseSelect);

    const difficultyLabel = el("label", "pnra-exam-field");
    difficultyLabel.appendChild(el("span", "", "Academic level"));
    const difficultySelect = document.createElement("select");
    difficultySelect.id = "pnra-exam-difficulty";
    const levels = ["Foundational", "Intermediate", "Advanced", "Research-level"];
    [["all", "All levels"], ...levels.map(item => [item, item])].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      difficultySelect.appendChild(option);
    });
    difficultyLabel.appendChild(difficultySelect);

    const lengthLabel = el("label", "pnra-exam-field");
    lengthLabel.appendChild(el("span", "", "Exam length"));
    const length = document.createElement("select");
    length.id = "pnra-exam-length";
    [10, 20, 40].forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value + " questions";
      length.appendChild(option);
    });
    lengthLabel.appendChild(length);
    setup.append(subjectLabel, courseLabel, difficultyLabel, lengthLabel);

    const startRow = el("div", "pnra-exam-start-row");
    const start = el("button", "pnra-exam-primary", "Start practice exam");
    start.type = "button";
    start.addEventListener("click", () => startExam("standard"));
    const adaptive = el("button", "pnra-exam-secondary", "Practice missed topics");
    adaptive.type = "button";
    adaptive.addEventListener("click", () => startExam("adaptive"));
    const note = el("span", "pnra-exam-muted",
      "Standard exams are randomized. Focus practice uses your previous question-level results to select lessons worth revisiting.");
    startRow.append(start, adaptive, note);

    const historySection = el("div", "pnra-exam-history");
    historySection.append(el("h2", "", "Recent attempts"));
    if (!history.length) {
      historySection.append(el("p", "pnra-exam-muted", "Your completed exams and scores will appear here."));
    } else {
      history.slice(-8).reverse().forEach(item => {
        const row = el("div", "pnra-exam-history-row");
        row.append(
          el("span", "", new Date(item.date).toLocaleString()),
          el("strong", "", item.percent + "% · " + item.score + "/" + item.total)
        );
        historySection.appendChild(row);
      });
    }
    root.append(stats, reviewPanel, el("h2", "", "Create an examination"), setup, startRow, historySection);
  }

  function startExam(mode = "standard") {
    const subject = $("#pnra-exam-subject")?.value || "all";
    const course = $("#pnra-exam-course")?.value || "all";
    const difficulty = $("#pnra-exam-difficulty")?.value || "all";
    const length = Number($("#pnra-exam-length")?.value || 10);
    const subjectPool = questions.filter(item =>
      (subject === "all" || item.subject === subject) &&
      (course === "all" || item.courseTitle === course) &&
      (difficulty === "all" || item.difficulty === difficulty)
    );
    const insights = getQuestionInsights();
    const missedLessons = new Set(insights.filter(item => item.incorrect > 0).slice(0, 8).map(item => item.lessonId));
    const adaptivePool = subjectPool.filter(item => missedLessons.has(item.lessonId));
    const pool = mode === "adaptive" && adaptivePool.length ? adaptivePool : subjectPool;
    if (!pool.length) return;
    const selected = shuffle(pool).slice(0, Math.min(length, pool.length));
    exam = {
      mode: mode === "adaptive" && adaptivePool.length ? "adaptive" : "standard",
      requestedMode: mode,
      subject,
      course,
      difficulty,
      questions: selected.map(item => ({
        ...item,
        answers: shuffle(item.answers.map((answer, index) => ({ answer, correct: index === item.correct })))
      })).map(item => ({
        ...item,
        correct: item.answers.findIndex(answer => answer.correct),
        answers: item.answers.map(answer => answer.answer)
      })),
      answers: {},
      current: 0,
      review: new Set()
    };
    renderQuestion();
  }

  function renderQuestion() {
    const root = document.getElementById(ROOT_ID);
    if (!root || !exam) return;
    root.replaceChildren();
    const item = exam.questions[exam.current];
    const answered = Object.prototype.hasOwnProperty.call(exam.answers, exam.current);
    const top = el("div", "pnra-exam-topline");
    top.append(
      el("strong", "", "Question " + (exam.current + 1) + " of " + exam.questions.length),
      el("span", "pnra-exam-muted", item.courseTitle + " · " + item.lessonTitle)
    );
    const track = el("div", "pnra-exam-track");
    const fill = document.createElement("span");
    fill.style.width = ((exam.current + 1) / exam.questions.length * 100) + "%";
    track.appendChild(fill);

    const numbers = el("div", "pnra-exam-numbers");
    exam.questions.forEach((question, index) => {
      const button = el("button", "pnra-exam-number", index + 1);
      button.type = "button";
      if (Object.prototype.hasOwnProperty.call(exam.answers, index)) button.classList.add("answered");
      if (index === exam.current) button.classList.add("current");
      button.setAttribute("aria-label", "Go to question " + (index + 1));
      button.addEventListener("click", () => { exam.current = index; renderQuestion(); });
      numbers.appendChild(button);
    });

    const card = el("section", "pnra-exam-question");
    card.append(el("p", "eyebrow", item.subject), el("h2", "", item.question));
    item.answers.forEach((answer, index) => {
      const label = el("label", "pnra-exam-option");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "pnra-exam-answer";
      input.value = index;
      input.checked = exam.answers[exam.current] === index;
      input.addEventListener("change", () => { exam.answers[exam.current] = index; renderQuestion(); });
      label.append(input, el("span", "", answer));
      card.appendChild(label);
    });

    const nav = el("div", "pnra-exam-nav");
    const back = el("button", "pnra-exam-secondary", "Previous");
    back.type = "button";
    back.disabled = exam.current === 0;
    back.addEventListener("click", () => { exam.current--; renderQuestion(); });
    const mark = el("button", "pnra-exam-secondary",
      exam.review.has(exam.current) ? "Remove review flag" : "Flag for review");
    mark.type = "button";
    mark.addEventListener("click", () => {
      if (exam.review.has(exam.current)) exam.review.delete(exam.current);
      else exam.review.add(exam.current);
      renderQuestion();
    });
    const next = el("button", "pnra-exam-primary",
      exam.current === exam.questions.length - 1 ? "Submit examination" : "Next");
    next.type = "button";
    next.addEventListener("click", () => {
      if (exam.current === exam.questions.length - 1) {
        if (Object.keys(exam.answers).length !== exam.questions.length) {
          if (!window.confirm("Some questions are unanswered. Submit this examination anyway?")) return;
        }
        finishExam();
      } else {
        exam.current++;
        renderQuestion();
      }
    });
    nav.append(back, mark, next);
    root.append(top, track, numbers, card, nav,
      el("p", "pnra-exam-muted", Object.keys(exam.answers).length + " of " + exam.questions.length + " questions answered" +
        (exam.review.size ? " · " + exam.review.size + " flagged for review" : "")));
  }

  function finishExam() {
    const total = exam.questions.length;
    let score = 0;
    exam.questions.forEach((item, index) => {
      if (exam.answers[index] === item.correct) score++;
    });
    const percent = Math.round(score / total * 100);
    const history = readHistory();
    const questionResults = exam.questions.map((item, index) => ({
      questionId: item.id,
      lessonId: item.lessonId,
      lessonTitle: item.lessonTitle,
      courseTitle: item.courseTitle,
      question: item.question,
      selectedAnswer: exam.answers[index] === undefined ? null : item.answers[exam.answers[index]],
      correctAnswer: item.answers[item.correct],
      correct: exam.answers[index] === item.correct,
      explanation: item.explanation
    }));
    history.push({
      date: new Date().toISOString(),
      score,
      total,
      percent,
      mode: exam.mode,
      subject: exam.subject,
      course: exam.course,
      difficulty: exam.difficulty,
      questionResults
    });
    saveHistory(history);
    window.dispatchEvent(new CustomEvent("corcon:exam-completed", { detail: { score, total, percent, mode: exam.mode } }));
    renderResults(score, total, percent);
  }

  function renderResults(score, total, percent) {
    const root = document.getElementById(ROOT_ID);
    root.replaceChildren();
    const result = el("section", "pnra-exam-result");
    result.append(
      el("p", "eyebrow", "EXAMINATION COMPLETE"),
      el("h2", "", "Your result"),
      el("strong", "", score + " / " + total + " · " + percent + "%"),
      el("p", "pnra-exam-muted", percent >= 85
        ? "Strong performance. Review the explanations to consolidate your understanding."
        : percent >= 65
          ? "Good progress. Use the answer review to identify concepts worth revisiting."
          : "Use the explanations as a study guide, then try another practice exam.")
    );
    if (exam.mode === "adaptive") {
      result.append(el("p", "pnra-exam-muted", "This practice set focused on lessons from your previous missed questions."));
    } else if (exam.requestedMode === "adaptive") {
      result.append(el("p", "pnra-exam-muted", "No missed-topic history was available yet, so this attempt used a standard randomized set."));
    }
    const review = el("div", "");
    review.appendChild(el("h2", "", "Answer review"));
    exam.questions.forEach((item, index) => {
      const correct = exam.answers[index] === item.correct;
      const block = el("div", "pnra-exam-review-item");
      block.append(
        el("strong", "", (index + 1) + ". " + item.question),
        el("p", correct ? "pnra-exam-correct" : "pnra-exam-incorrect",
          correct ? "Correct: " + item.answers[item.correct] :
            "Your answer: " + (exam.answers[index] === undefined ? "Unanswered" : item.answers[exam.answers[index]]) +
            " · Correct answer: " + item.answers[item.correct]),
        el("p", "pnra-exam-muted", item.explanation)
      );
      review.appendChild(block);
    });
    const coach = el("button", "pnra-exam-secondary", "Build my study plan in the AI Learning Coach");
    coach.type = "button";
    coach.addEventListener("click", () => {
      window.location.hash = "learning-intelligence";
      window.setTimeout(() => window.CorConLearningIntelligence?.refresh?.(), 160);
    });
    const again = el("button", "pnra-exam-primary", "Create another exam");
    again.type = "button";
    again.addEventListener("click", () => { exam = null; renderHome(); });
    root.append(result, coach, again, review);
  }

  function initialize() {
    addStyles();
    questions = collectQuestions();
    window.AcademyExaminationCenter = {
      getQuestionCount: () => questions.length,
      getHistory: readHistory,
      getQuestionInsights,
      refresh: () => { questions = collectQuestions(); renderHome(); }
    };
    renderHome();
    console.info("[Examination Center]", questions.length, "lesson questions available.");
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
