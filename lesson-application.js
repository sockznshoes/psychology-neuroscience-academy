"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Application Studio
 *
 * Builds lesson-specific case applications, research tasks, and transfer
 * exercises from the authoritative curriculum content. Student work is
 * stored locally in this browser.
 */
(() => {
  const STORAGE_KEY = "pnra_lesson_applications_v1";
  const MODULE_ID = "pnra-lesson-application-studio";

  if (window.AcademyLessonApplications) return;

  function readStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      console.warn("Lesson application data could not be read.", error);
      return {};
    }
  }

  function writeStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (error) {
      console.warn("Lesson application data could not be saved.", error);
      return false;
    }
  }

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function inferDiscipline(lesson) {
    const text = [
      lesson.title,
      lesson.description,
      ...(lesson.objectives || []),
      lesson.content?.introduction || ""
    ].join(" ").toLowerCase();

    if (/ethic|consent|deception|replication|integrity|privacy|participant/.test(text)) return "ethics";
    if (/neuron|synap|neurotrans|brain|cerebr|nervous system|action potential|physiolog|hormone|endocrine/.test(text)) return "neuroscience";
    if (/experiment|hypothesis|variable|method|correlat|survey|sampling|measurement|research design|operational/.test(text)) return "research";
    if (/development|attachment|childhood|adolescen|lifespan|aging|developmental/.test(text)) return "development";
    if (/learning|conditioning|reinforcement|punishment|behaviorism|behavioral/.test(text)) return "learning";
    if (/memory|attention|perception|sensation|language|thinking|cognitive|problem.solving/.test(text)) return "cognition";
    if (/social|group|culture|attitude|prejudice|conform|persuasion|interpersonal/.test(text)) return "social";
    if (/personality|trait|temperament|psychoanalytic|humanistic|psychodynamic/.test(text)) return "personality";
    if (/history|historical|structuralism|functionalism|gestalt|perspective|school of thought|philosoph/.test(text)) return "history";
    return "general";
  }

  const scenarios = {
    ethics: {
      title: "Research ethics review",
      context: "A research team proposes a study related to this lesson. The team has a promising question, but its plan may create risks for participants or affect the quality of consent.",
      task: "Act as an independent ethics reviewer. Identify the relevant ethical principles, explain what information participants would need, consider possible risks and benefits, and recommend changes before the study could proceed.",
      deliverable: "A concise ethics-review memo with a recommendation and reasons."
    },
    neuroscience: {
      title: "From neural mechanism to behavior",
      context: "A student observes a change in behavior or performance and wants to explain it using the biological concepts from this lesson. Several levels of explanation may be relevant, from cells and signaling to larger neural systems and behavior.",
      task: "Construct a careful explanation that connects the lesson's biological concepts to the observed outcome. Distinguish what is directly supported from what would require additional evidence. Avoid treating one brain region or chemical as a complete explanation of a complex behavior.",
      deliverable: "A mechanism map or short explanatory report."
    },
    research: {
      title: "Design a study",
      context: "A school or community research team wants to investigate a question connected to this lesson. The team needs a study that can answer the question without claiming more than its design can establish.",
      task: "Write a focused research question and a testable hypothesis. Identify the key variables or concepts, explain how they could be measured, select a suitable design, and describe one limitation that should be acknowledged.",
      deliverable: "A one-page mini research proposal."
    },
    development: {
      title: "Development across context",
      context: "Two people of different ages or with different life experiences encounter a similar developmental challenge. Their experiences may be shaped by multiple interacting biological, cognitive, social, and environmental influences.",
      task: "Use the lesson's concepts to explain how development could unfold in each context. Identify at least two influences, avoid assuming that everyone follows an identical pathway, and explain what additional information would be needed before drawing conclusions.",
      deliverable: "A comparative developmental case analysis."
    },
    learning: {
      title: "Analyze a learning situation",
      context: "A learner changes a behavior after repeated experiences in a particular environment. The pattern may involve associations, consequences, modeling, or other learning processes discussed in this lesson.",
      task: "Identify the learning process that best explains the pattern. Map the relevant events in order, explain how the environment may influence future behavior, and propose a fair way to evaluate whether your explanation fits the evidence.",
      deliverable: "A behavior-and-learning analysis."
    },
    cognition: {
      title: "Investigate a cognitive process",
      context: "A person completes a task involving attention, memory, perception, language, or decision-making. Their performance changes when the task conditions or available information change.",
      task: "Use the lesson's concepts to explain the person's performance. Identify the cognitive process involved, describe a plausible mechanism, and propose a simple way to distinguish your explanation from at least one alternative.",
      deliverable: "A cognitive-process case explanation."
    },
    social: {
      title: "Interpret behavior in social context",
      context: "A person behaves differently across two social settings. The settings differ in group expectations, roles, relationships, cultural context, or available information.",
      task: "Analyze how the social context could contribute to the behavior. Apply at least two concepts from the lesson, consider an alternative explanation, and explain why one observation would not justify a broad conclusion about an individual or group.",
      deliverable: "A context-sensitive social analysis."
    },
    personality: {
      title: "Compare explanations of individual differences",
      context: "Two people respond differently to a similar situation. Their patterns may reflect enduring tendencies, learning histories, goals, interpretations, and situational influences.",
      task: "Use the lesson's framework to explain the differences without reducing either person to a label. Identify what the framework explains well, what it leaves uncertain, and what further information would improve the interpretation.",
      deliverable: "A structured comparison of two explanatory accounts."
    },
    history: {
      title: "Evaluate a historical perspective",
      context: "A contemporary psychology question is examined through an earlier school of thought from this lesson. Historical perspectives often made important contributions while also reflecting the methods and assumptions of their time.",
      task: "Explain how the historical perspective would approach the question. Identify its central assumptions, one lasting contribution, and one limitation. Then compare it with a contemporary evidence-based approach.",
      deliverable: "A short historical and theoretical comparison."
    },
    general: {
      title: "Apply the lesson to a real-world question",
      context: "A school, workplace, research team, or community group encounters a question that could be examined using the concepts in this lesson. The first explanation offered is plausible, but it has not yet been evaluated.",
      task: "Apply the lesson's concepts to the situation. Explain the reasoning step by step, identify what evidence would support or challenge the explanation, and state one limitation or alternative interpretation.",
      deliverable: "A concise applied-concept analysis."
    }
  };

  function lessonContent(lesson) {
    const content = lesson.content || {};
    const sections = Array.isArray(content.sections) ? content.sections : [];
    const objectives = Array.isArray(lesson.objectives) ? lesson.objectives : [];
    const takeaways = Array.isArray(content.keyTakeaways) ? content.keyTakeaways : [];
    return {
      example: String(content.example || lesson.description || ""),
      introduction: String(content.introduction || ""),
      sections,
      objectives,
      takeaways
    };
  }

  function createActivity(lesson, index, state, save) {
    const content = lessonContent(lesson);
    const discipline = inferDiscipline(lesson);
    const scenario = scenarios[discipline];
    const card = make("article", "lesson-application-card");
    const header = make("div", "lesson-application-card-header");
    const number = make("span", "lesson-application-number", String(index + 1).padStart(2, "0"));
    const title = make("h4", "", [
      scenario.title,
      "Build an evidence-based explanation",
      "Transfer, critique, and reflect"
    ][index]);
    header.append(number, title);

    const task = make("p", "lesson-application-task", [
      scenario.task,
      "Use the lesson's learning objectives and instructional content to support your response. Explain key terms in context rather than simply listing definitions.",
      "Apply the central ideas to a different situation. Identify an alternative explanation, the evidence that would help distinguish the explanations, and a limitation of your conclusion."
    ][index]);

    const context = make("div", "lesson-application-context");
    if (index === 0) {
      context.append(make("strong", "", "Case context"));
      context.append(make("p", "", scenario.context));
      if (content.example) {
        context.append(make("strong", "", "Lesson connection"));
        context.append(make("p", "", content.example));
      }
    } else if (index === 1) {
      context.append(make("strong", "", "Use these lesson objectives"));
      const list = make("ul");
      content.objectives.slice(0, 4).forEach(objective => list.append(make("li", "", objective)));
      context.append(list);
      const section = content.sections[0];
      if (section?.paragraphs?.length) {
        context.append(make("strong", "", "Relevant instructional content"));
        context.append(make("p", "", section.paragraphs.join(" ")));
      }
    } else {
      context.append(make("strong", "", "Use these key takeaways as a starting point"));
      const list = make("ul");
      content.takeaways.slice(0, 4).forEach(item => list.append(make("li", "", item)));
      context.append(list);
      context.append(make("p", "", "Your new example must be meaningfully different from the lesson's original example."));
    }

    const deliverable = make("p", "lesson-application-deliverable",
      "Your deliverable: " + (index === 0 ? scenario.deliverable : index === 1 ? "A structured explanation with a question, evidence, reasoning, and limitation." : "A transfer analysis with an alternative explanation and a justified conclusion.")
    );

    const label = make("label", "lesson-application-response-label", "Your response");
    const textarea = make("textarea", "lesson-application-response");
    textarea.rows = index === 1 ? 9 : 7;
    textarea.placeholder = [
      "Develop your analysis here. Use specific concepts from this lesson and explain how they apply.",
      "State your question or claim, connect it to evidence from the lesson, explain your reasoning, and identify a limitation.",
      "Choose a new context, apply the concepts, consider an alternative explanation, and explain what evidence would help."
    ][index];
    textarea.value = state.responses?.[index] || "";
    textarea.setAttribute("aria-label", "Activity " + (index + 1) + " response for " + lesson.title);
    label.append(textarea);

    const status = make("p", "lesson-application-save-status", state.responses?.[index] ? "Saved in this browser." : "Your work saves in this browser.");
    const saveButton = make("button", "curriculum-button secondary", "Save response");
    saveButton.type = "button";
    saveButton.addEventListener("click", () => {
      save(index, textarea.value);
      status.textContent = "Response saved in this browser.";
    });
    textarea.addEventListener("input", () => {
      save(index, textarea.value);
      status.textContent = "Saving your work…";
    });

    card.append(header, context, task, deliverable, label, saveButton, status);
    return card;
  }

  function render(lessonId) {
    const curriculum = window.CurriculumModule;
    const lesson = curriculum?.getAllLessons?.().find(item => item.id === lessonId);
    const section = make("section", "lesson-application-studio");
    if (!lesson) {
      section.append(make("h3", "", "Lesson application activities"));
      section.append(make("p", "", "The lesson content is not available yet. Return to the curriculum and reopen this lesson."));
      return section;
    }

    const store = readStore();
    const state = store[lessonId] || { responses: {}, rubric: {} };
    if (!state.responses) state.responses = {};
    if (!state.rubric) state.rubric = {};

    const save = (index, value) => {
      const latest = readStore();
      const entry = latest[lessonId] || { responses: {}, rubric: {} };
      entry.responses = entry.responses || {};
      entry.responses[index] = value;
      entry.updatedAt = new Date().toISOString();
      latest[lessonId] = entry;
      writeStore(latest);
      updateProgress(entry);
    };

    const heading = make("div", "lesson-application-intro");
    heading.append(
      make("p", "curriculum-meta", "APPLIED LEARNING · CASE ANALYSIS · RESEARCH THINKING"),
      make("h3", "", "Apply what you have learned"),
      make("p", "", "These activities are generated from this lesson's actual description, learning objectives, instructional example, and key takeaways. Write in your own words and support your reasoning with specific concepts.")
    );

    const objectives = make("section", "lesson-application-objectives");
    objectives.append(make("h4", "", "Learning objectives to demonstrate"));
    const objectiveList = make("ul");
    lesson.objectives.forEach(item => objectiveList.append(make("li", "", item)));
    objectives.append(objectiveList);

    const activityGrid = make("div", "lesson-application-grid");
    for (let index = 0; index < 3; index++) {
      activityGrid.append(createActivity(lesson, index, state, save));
    }

    const rubric = make("section", "lesson-application-rubric");
    rubric.append(make("h4", "", "Self-assessment rubric"));
    rubric.append(make("p", "", "Before marking the activities complete, review the quality of your work."));
    const criteria = [
      "I used the lesson's concepts accurately and in context.",
      "I explained my reasoning rather than only stating a conclusion.",
      "I connected my response to relevant lesson objectives or evidence.",
      "I acknowledged a limitation, uncertainty, or alternative explanation."
    ];
    const rubricList = make("div", "lesson-application-rubric-list");
    criteria.forEach((criterion, index) => {
      const label = make("label", "lesson-application-rubric-item");
      const checkbox = make("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(state.rubric[index]);
      checkbox.addEventListener("change", () => {
        const latest = readStore();
        const entry = latest[lessonId] || { responses: {}, rubric: {} };
        entry.rubric = entry.rubric || {};
        entry.rubric[index] = checkbox.checked;
        entry.updatedAt = new Date().toISOString();
        latest[lessonId] = entry;
        writeStore(latest);
        updateProgress(latest[lessonId]);
      });
      label.append(checkbox, make("span", "", criterion));
      rubricList.append(label);
    });
    rubric.append(rubricList);

    const progress = make("p", "lesson-application-progress");
    const updateProgress = current => {
      const responseCount = [0,1,2].filter(index => String(current.responses?.[index] || "").trim().length >= 40).length;
      const checkedCount = criteria.filter((_, index) => current.rubric?.[index]).length;
      progress.textContent = "Activity progress: " + responseCount + " of 3 substantial responses · Self-review: " + checkedCount + " of 4 criteria";
    };
    updateProgress(state);

    const note = make("p", "lesson-application-note", "Work is saved only in this browser on this device. It is not submitted to an instructor or uploaded to the Academy.");
    section.append(heading, objectives, activityGrid, rubric, progress, note);
    return section;
  }

  function getProgress() {
    const store = readStore();
    const entries = Object.values(store);
    return {
      lessonsWithWork: entries.filter(entry => Object.values(entry.responses || {}).some(value => String(value).trim().length >= 40)).length,
      savedResponses: entries.reduce((total, entry) => total + Object.values(entry.responses || {}).filter(value => String(value).trim().length > 0).length, 0)
    };
  }

  window.AcademyLessonApplications = {
    render,
    getProgress,
    storageKey: STORAGE_KEY,
    moduleId: MODULE_ID
  };

  console.info("Lesson Application Studio initialized.");
})();
