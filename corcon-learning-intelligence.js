"use strict";

/*
 * CorCon Learning Intelligence
 * Converts quiz and examination history into explainable study recommendations.
 * The adaptive analysis works locally; model-generated coaching is optional and
 * is only reached through a secure, authenticated Supabase Edge Function.
 */
(() => {
  const ROOT_ID = "learning-intelligence-app";
  let root = null;
  let account = null;
  let snapshot = null;
  let aiPlan = null;
  let aiBusy = false;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };
  const num = value => Number.isFinite(Number(value)) ? Number(value) : 0;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function routeTo(hash) {
    window.location.hash = hash;
  }

  function openLesson(lessonId) {
    window.location.hash = "curriculum";
    window.setTimeout(() => window.CurriculumModule?.openLesson?.(lessonId), 150);
  }

  function lessonMetadata() {
    const lookup = new Map();
    (window.CurriculumModule?.getAllLessons?.() || []).forEach(item => {
      const record = window.CurriculumModule?.getLesson?.(item.id);
      const lesson = record?.lesson || item;
      const course = record?.course || {};
      lookup.set(item.id, {
        id: item.id,
        title: lesson.title || item.title || item.id,
        courseTitle: course.title || "CorCon curriculum",
        subject: course.department || "Psychology",
        level: lesson.level || course.level || "Intermediate",
        vocabulary: Array.isArray(lesson.vocabulary) ? lesson.vocabulary.map(String).slice(0, 18) : []
      });
    });
    return lookup;
  }

  function buildSnapshot() {
    const metadata = lessonMetadata();
    const items = new Map();
    const quizzes = window.AcademyLessonQuizzes?.getHistory?.() || {};
    const exams = window.AcademyExaminationCenter?.getHistory?.() || [];

    function recordFor(id) {
      if (!id) return null;
      if (!items.has(id)) {
        const meta = metadata.get(id) || {
          id,
          title: String(id).replace(/-/g, " "),
          courseTitle: "CorCon curriculum",
          subject: "Psychology",
          level: "Intermediate",
          vocabulary: []
        };
        items.set(id, {
          ...meta, responses: 0, correct: 0, incorrect: 0,
          attempts: [], missedTerms: new Map(), sources: new Set()
        });
      }
      return items.get(id);
    }

    function addQuestion(id, result, source) {
      const item = recordFor(id);
      if (!item || !result) return;
      item.responses += 1;
      item.sources.add(source);
      if (result.correct === true) {
        item.correct += 1;
      } else {
        item.incorrect += 1;
        const question = String(result.question || "").toLowerCase();
        item.vocabulary.forEach(term => {
          const normalized = String(term).toLowerCase().trim();
          if (normalized.length >= 3 && question.includes(normalized)) {
            item.missedTerms.set(term, (item.missedTerms.get(term) || 0) + 1);
          }
        });
      }
    }

    Object.entries(quizzes).forEach(([lessonId, attempts]) => {
      if (!Array.isArray(attempts)) return;
      attempts.forEach(attempt => {
        const item = recordFor(lessonId);
        if (!item) return;
        const total = Math.max(0, num(attempt.total));
        const score = clamp(num(attempt.score), 0, total);
        item.attempts.push({
          percent: clamp(num(attempt.percentage ?? (total ? score / total * 100 : 0)), 0, 100),
          date: String(attempt.date || "")
        });
        item.sources.add("lesson quiz");
        if (Array.isArray(attempt.questionResults) && attempt.questionResults.length) {
          attempt.questionResults.forEach(result => addQuestion(lessonId, result, "lesson quiz"));
        } else {
          item.responses += total;
          item.correct += score;
          item.incorrect += total - score;
        }
      });
    });

    exams.forEach(attempt => {
      const byLesson = new Map();
      (attempt.questionResults || []).forEach(result => {
        if (!result.lessonId) return;
        addQuestion(result.lessonId, result, "practice exam");
        if (!byLesson.has(result.lessonId)) byLesson.set(result.lessonId, []);
        byLesson.get(result.lessonId).push(result);
      });
      byLesson.forEach((results, lessonId) => {
        const item = recordFor(lessonId);
        const score = results.filter(result => result.correct === true).length;
        item.attempts.push({
          percent: results.length ? Math.round(score / results.length * 100) : 0,
          date: String(attempt.date || "")
        });
      });
    });

    const lessons = [...items.values()].map(item => {
      const attempts = item.attempts.slice().sort((a, b) => a.date.localeCompare(b.date));
      const recent = attempts.slice(-3);
      const earlier = attempts.slice(-6, -3);
      const recentAccuracy = recent.length
        ? Math.round(recent.reduce((sum, attempt) => sum + attempt.percent, 0) / recent.length)
        : null;
      const earlierAccuracy = earlier.length
        ? Math.round(earlier.reduce((sum, attempt) => sum + attempt.percent, 0) / earlier.length)
        : null;
      const trend = recentAccuracy !== null && earlierAccuracy !== null
        ? recentAccuracy - earlierAccuracy : null;
      const accuracy = item.responses
        ? Math.round(item.correct / item.responses * 100)
        : (recentAccuracy || 0);
      let status = "early-signal";
      if (item.responses >= 4 && accuracy < 60) status = "priority";
      else if (item.responses >= 3 && accuracy < 78) status = "strengthen";
      else if (item.responses >= 4 && accuracy >= 85) status = "steady";
      else if (item.responses >= 2 && trend !== null && trend >= 12) status = "improving";
      return {
        id: item.id,
        title: item.title,
        courseTitle: item.courseTitle,
        subject: item.subject,
        level: item.level,
        responses: item.responses,
        attempts: item.attempts.length,
        accuracy,
        recentAccuracy,
        trend,
        status,
        missedConcepts: [...item.missedTerms.entries()]
          .sort((a, b) => b[1] - a[1]).slice(0, 4).map(entry => entry[0]),
        sources: [...item.sources]
      };
    }).sort((a, b) => {
      const order = { priority: 0, strengthen: 1, "early-signal": 2, improving: 3, steady: 4 };
      return order[a.status] - order[b.status] || a.accuracy - b.accuracy;
    });

    const progress = window.CurriculumModule?.getProgress?.() || {};
    const completed = window.CurriculumModule?.getCompletedLessons?.() || [];
    return {
      lessons,
      quizAttempts: Object.values(quizzes).reduce((sum, rows) => sum + (Array.isArray(rows) ? rows.length : 0), 0),
      examAttempts: exams.length,
      totalResponses: lessons.reduce((sum, lesson) => sum + lesson.responses, 0),
      completedLessons: completed.length,
      totalLessons: num(progress.totalLessons),
      progressPercent: num(progress.percent)
    };
  }

  function makeLocalPlan(data) {
    const priority = data.lessons.filter(item => item.status === "priority" || item.status === "strengthen");
    const early = data.lessons.filter(item => item.status === "early-signal");
    const steady = data.lessons.filter(item => item.status === "steady");
    const recommendations = [];

    priority.slice(0, 2).forEach(item => recommendations.push({
      lessonId: item.id, title: item.title, action: "lesson_review", minutes: 15,
      reason: item.status === "priority"
        ? item.accuracy + "% accuracy across " + item.responses + " responses suggests this topic needs a focused revisit."
        : item.accuracy + "% accuracy shows progress, with some concepts worth strengthening.",
      steps: item.missedConcepts.length
        ? "Revisit the lesson and explain " + item.missedConcepts.slice(0, 2).join(" and ") + " in your own words."
        : "Review the lesson objectives and examples, then write a short explanation of the central idea."
    }));
    if (early.length && recommendations.length < 3) {
      const item = early[0];
      recommendations.push({
        lessonId: item.id, title: item.title, action: "evidence_building", minutes: 10,
        reason: "There are only " + item.responses + " recorded responses so far. A short practice set will make this signal more reliable.",
        steps: "Complete a short practice set and review each explanation. CorCon will update the recommendation as more evidence builds."
      });
    }
    if (steady.length && recommendations.length < 3) {
      const item = steady[0];
      recommendations.push({
        lessonId: item.id, title: item.title, action: "spaced_review", minutes: 8,
        reason: item.accuracy + "% accuracy across " + item.responses + " responses is a strength worth maintaining.",
        steps: "Return to this topic after an interval and use active recall to check that the knowledge remains accessible."
      });
    }
    if (!recommendations.length && data.totalResponses && data.lessons[0]) {
      const item = data.lessons[0];
      recommendations.push({
        lessonId: item.id, title: item.title, action: "consolidation", minutes: 10,
        reason: "Your current results do not show a clear weak area. Spaced review can check retention over time.",
        steps: "Revisit a recently studied lesson and answer a few questions before looking at the notes."
      });
    }
    return {
      overview: data.totalResponses
        ? data.totalResponses + " recorded answers across " + data.lessons.length + " lessons give CorCon an initial picture of what is sticking and what needs another pass."
        : "Complete a lesson Practice quiz or practice examination to build a personalized study plan.",
      strengths: steady.slice(0, 3).map(item => item.title + ": " + item.accuracy + "% across " + item.responses + " responses."),
      recommendations
    };
  }

  function aiSummary(data) {
    return {
      schemaVersion: 1,
      assessmentCounts: {
        lessonQuizzes: data.quizAttempts,
        practiceExams: data.examAttempts,
        lessonsWithEvidence: data.lessons.length,
        totalResponses: data.totalResponses
      },
      lessons: data.lessons.slice(0, 20).map(item => ({
        lessonId: item.id,
        title: item.title,
        course: item.courseTitle,
        subject: item.subject,
        level: item.level,
        attempts: item.attempts,
        responses: item.responses,
        accuracy: item.accuracy,
        recentAccuracy: item.recentAccuracy,
        trend: item.trend,
        status: item.status,
        missedConcepts: item.missedConcepts.slice(0, 4)
      }))
    };
  }

  async function generateAiPlan() {
    if (aiBusy || !snapshot) return;
    if (!account?.isIndividualLearner?.()) return;
    const client = account.getSupabase?.();
    if (!client?.functions?.invoke) {
      setAiMessage("The secure AI service is not available. Your adaptive recommendations still work.");
      return;
    }
    aiBusy = true;
    const trigger = document.querySelector(".corcon-li-ai-generate");
    if (trigger) { trigger.disabled = true; trigger.textContent = "Building your plan…"; }
    setAiMessage("Reviewing your assessment pattern…");
    try {
      const result = await client.functions.invoke("corcon-learning-intelligence", {
        body: { snapshot: aiSummary(snapshot) }
      });
      if (result.error) {
        let message = result.error.message || "The AI service is not active yet.";
        try {
          const details = await result.error.context.json();
          if (details?.error) message = details.error;
        } catch (_) {}
        throw new Error(message);
      }
      const plan = result.data?.plan;
      if (!plan || typeof plan.overview !== "string" || !Array.isArray(plan.recommendations)) {
        throw new Error("The AI service returned an incomplete study plan.");
      }
      const validIds = new Set(snapshot.lessons.map(item => item.id));
      const titles = new Map(snapshot.lessons.map(item => [item.id, item.title]));
      const recommendations = plan.recommendations.slice(0, 4).filter(item =>
        validIds.has(item.lesson_id) &&
        ["lesson_review", "vocabulary_practice", "focused_exam", "video_review", "spaced_review"].includes(item.action)
      ).map(item => ({
        lessonId: item.lesson_id,
        title: titles.get(item.lesson_id),
        action: item.action,
        minutes: clamp(Math.round(num(item.minutes) || 10), 5, 30),
        reason: String(item.reason || "").slice(0, 360),
        steps: String(item.steps || "").slice(0, 500)
      }));
      if (!recommendations.length) throw new Error("The AI plan did not include usable lesson recommendations. Your adaptive plan is still available.");
      aiPlan = {
        overview: String(plan.overview).slice(0, 700),
        strengths: Array.isArray(plan.strengths) ? plan.strengths.slice(0, 3).map(value => String(value).slice(0, 240)) : [],
        recommendations
      };
      render();
    } catch (error) {
      setAiMessage(error.message || "The AI service is temporarily unavailable. Your adaptive plan is still available.");
      const button = document.querySelector(".corcon-li-ai-generate");
      if (button) { button.disabled = false; button.textContent = "Try AI study plan again"; }
    } finally {
      aiBusy = false;
    }
  }

  function setAiMessage(message) {
    const node = document.getElementById("corcon-li-ai-message");
    if (node) node.textContent = message;
  }

  function makeButton(label, className, action) {
    const node = el("button", className, label);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  function recommendationCard(item) {
    const card = el("article", "corcon-li-recommendation");
    const meta = el("div", "corcon-li-recommendation-meta");
    meta.append(el("span", "corcon-li-action-type", item.action.replace(/_/g, " ")),
      el("span", "corcon-li-minutes", item.minutes + " min"));
    card.append(meta, el("h3", "", item.title), el("p", "corcon-li-reason", item.reason),
      el("p", "corcon-li-steps", item.steps));
    const actions = el("div", "corcon-li-card-actions");
    actions.appendChild(makeButton("Open lesson", "corcon-li-button corcon-li-primary", () => openLesson(item.lessonId)));
    if (item.action === "vocabulary_practice") {
      actions.appendChild(makeButton("Flashcard Studio", "corcon-li-button corcon-li-secondary", () => routeTo("flashcards")));
    }
    if (item.action === "focused_exam" || item.action === "spaced_review") {
      actions.appendChild(makeButton("Examination Center", "corcon-li-button corcon-li-secondary", () => routeTo("examinations")));
    }
    card.appendChild(actions);
    return card;
  }

  function renderMetrics(data) {
    const grid = el("div", "corcon-li-metrics");
    [
      [data.quizAttempts, "Lesson quizzes"],
      [data.examAttempts, "Practice exams"],
      [data.lessons.length, "Lessons with evidence"],
      [data.totalResponses, "Recorded answers"]
    ].forEach(pair => {
      const item = el("div", "corcon-li-metric");
      item.append(el("strong", "", pair[0]), el("span", "", pair[1]));
      grid.appendChild(item);
    });
    return grid;
  }

  function renderSignals(data) {
    const section = el("section", "corcon-li-section");
    section.append(el("p", "corcon-li-kicker", "WHAT YOUR RESULTS SUGGEST"),
      el("h2", "", "Learning signals"),
      el("p", "corcon-li-muted", "Patterns are estimates from your recorded practice, not fixed labels or grades."));
    const grid = el("div", "corcon-li-signals");
    data.lessons.slice(0, 6).forEach(item => {
      const card = el("article", "corcon-li-signal corcon-li-signal-" + item.status);
      const top = el("div", "corcon-li-signal-top");
      top.append(el("span", "corcon-li-course", item.courseTitle),
        el("span", "corcon-li-status", item.status.replace(/-/g, " ")));
      card.append(top, el("h3", "", item.title),
        el("p", "corcon-li-stat-line", item.accuracy + "% accuracy · " + item.responses + " responses · " + item.attempts + " practice sets"));
      if (item.trend !== null) {
        card.appendChild(el("p", "corcon-li-muted", item.trend > 0
          ? "Recent results are up " + item.trend + " points."
          : item.trend < 0 ? "Recent results are down " + Math.abs(item.trend) + " points." : "Recent results are holding steady."));
      } else if (item.responses < 4) {
        card.appendChild(el("p", "corcon-li-muted", "Early signal: more practice will make this estimate more reliable."));
      }
      if (item.missedConcepts.length) {
        card.appendChild(el("p", "corcon-li-concepts", "Terms to revisit: " + item.missedConcepts.join(", ")));
      }
      grid.appendChild(card);
    });
    section.appendChild(grid);
    return section;
  }

  function renderPlan(title, plan, mode) {
    const section = el("section", "corcon-li-section");
    const heading = el("div", "corcon-li-plan-heading");
    heading.append(el("p", "corcon-li-kicker", mode === "ai" ? "GENERATED BY CORCON AI" : "ADAPTIVE STUDY GUIDANCE"),
      el("h2", "", title),
      el("p", "", plan.overview));
    section.appendChild(heading);
    if (plan.strengths?.length) {
      const strengths = el("div", "corcon-li-strengths");
      strengths.appendChild(el("strong", "", "Strengths to keep building"));
      const list = el("ul");
      plan.strengths.forEach(value => list.appendChild(el("li", "", value)));
      strengths.appendChild(list);
      section.appendChild(strengths);
    }
    const grid = el("div", "corcon-li-recommendations");
    plan.recommendations.forEach(item => grid.appendChild(recommendationCard(item)));
    section.appendChild(grid);
    return section;
  }

  function renderAiPanel() {
    const panel = el("section", "corcon-li-ai-panel");
    panel.append(el("p", "corcon-li-kicker", "OPTIONAL GENERATIVE AI"),
      el("h2", "", "Turn the pattern into a tailored study sequence."),
      el("p", "", "When the secure model service is enabled, it can interpret a limited summary of your results and shape a more tailored plan. It does not receive your name, written notes, or selected answers."));
    panel.appendChild(makeButton(aiBusy ? "Building your plan…" : (aiPlan ? "Refresh AI study plan" : "Generate AI study plan"),
      "corcon-li-button corcon-li-primary corcon-li-ai-generate", generateAiPlan));
    const note = el("p", "corcon-li-ai-message",
      "Generative AI requires secure adult-operator setup and required parent/guardian permission. Your adaptive recommendations work without it.");
    note.id = "corcon-li-ai-message";
    panel.appendChild(note);
    return panel;
  }

  function renderEmpty() {
    const section = el("section", "corcon-li-empty");
    section.append(el("p", "corcon-li-kicker", "YOUR LEARNING PROFILE IS TAKING SHAPE"),
      el("h2", "", "The Secretary needs a little evidence first."),
      el("p", "", "Complete a lesson Practice quiz or a practice examination. CorCon will look across your results, notice recurring gaps, and suggest what to study next. It will not judge your ability from one score."));
    section.appendChild(makeButton("Open Examination Center", "corcon-li-button corcon-li-primary", () => routeTo("examinations")));
    section.appendChild(makeButton("Explore the Curriculum", "corcon-li-button corcon-li-secondary", () => routeTo("curriculum")));
    return section;
  }

  function render() {
    if (!root) return;
    snapshot = buildSnapshot();
    const localPlan = makeLocalPlan(snapshot);
    root.replaceChildren();
    const hero = el("section", "corcon-li-hero");
    hero.append(el("p", "corcon-li-kicker", "THE SECRETARY · CORCON ACADEMIC GUIDANCE"),
      el("h2", "", "Your academic work, thoughtfully organized."),
      el("p", "", "The Secretary looks beyond a single score. It combines lesson quizzes and practice exams, notices repeated patterns, and points you toward useful next steps across your courses."));
    root.appendChild(hero);
    if (!snapshot.totalResponses) {
      root.appendChild(renderEmpty());
      return;
    }
    root.appendChild(renderMetrics(snapshot));
    const overview = el("section", "corcon-li-overview");
    overview.append(el("p", "corcon-li-kicker", "YOUR CURRENT STUDY PICTURE"),
      el("p", "", localPlan.overview));
    if (snapshot.progressPercent > 0) {
      overview.appendChild(el("p", "corcon-li-muted", snapshot.completedLessons + " of " + snapshot.totalLessons + " lessons marked complete · " + snapshot.progressPercent + "% curriculum progress"));
    }
    root.append(overview, renderSignals(snapshot));
    root.appendChild(renderPlan("Recommended study actions", localPlan, "adaptive"));
    if (aiPlan) root.appendChild(renderPlan("Your AI study plan", aiPlan, "ai"));
    root.appendChild(renderAiPanel());
    root.appendChild(el("p", "corcon-li-disclaimer",
      "Learning signals describe performance on CorCon practice items only. They are not a measure of intelligence, diagnosis, predicted grades, or a judgment about your potential."));
  }

  function refresh() {
    if (!root || !account?.isIndividualLearner?.()) return;
    aiPlan = null;
    render();
  }

  function initialize() {
    root = document.getElementById(ROOT_ID);
    account = window.CorConAccount || null;
    if (!root || !account?.isIndividualLearner?.()) return;
    window.CorConLearningIntelligence = Object.freeze({
      refresh,
      getSnapshot: buildSnapshot,
      getLocalPlan: () => makeLocalPlan(buildSnapshot())
    });
    render();
    window.addEventListener("corcon:exam-completed", refresh);
    window.addEventListener("corcon:lesson-quiz-completed", refresh);
    window.addEventListener("corcon:progress-changed", refresh);
    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#learning-intelligence") refresh();
    });
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
